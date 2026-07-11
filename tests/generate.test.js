import { describe, it, expect } from 'vitest'

/**
 * This test validates the response-parsing logic used in /functions/api/generate.js.
 * The actual edge function relies on env.AI, but the bug was in how we handle the
 * AI response shape. We replicate the parsing logic here and test against various
 * real-world response shapes from Cloudflare Workers AI.
 */

const VALID_RESULT = {
  facebook: {
    post: 'Test Facebook post content here.',
    hashtags: '#Test #Dev #Startup',
  },
  instagram: {
    caption: 'Test Instagram caption with visual language.',
    hashtags: '#Build #Ship #Create #Indie #Dev',
  },
  twitter: {
    tweet: 'This is a punchy test tweet.',
    thread_hook: 'Here is the follow-up thread.',
  },
  linkedin: {
    post: 'A professional LinkedIn post about testing software.',
    headline: 'Building Better Software Together',
  },
}

// Replicate the parsing logic from generate.js
function parseAIResponse(aiResponse) {
  let rawText
  if (typeof aiResponse === 'string') {
    rawText = aiResponse
  } else if (aiResponse && typeof aiResponse.response === 'string') {
    rawText = aiResponse.response
  } else if (aiResponse && aiResponse.result && typeof aiResponse.result.response === 'string') {
    rawText = aiResponse.result.response
  } else if (aiResponse && typeof aiResponse === 'object') {
    rawText = JSON.stringify(aiResponse)
  } else {
    throw new Error(
      'Unexpected AI response format. Type: ' + typeof aiResponse +
      ', Keys: ' + (aiResponse ? Object.keys(aiResponse).join(', ') : 'null')
    )
  }

  let parsed
  try {
    parsed = JSON.parse(rawText)
  } catch {
    const jsonMatch = String(rawText).match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      parsed = JSON.parse(jsonMatch[0])
    } else {
      throw new Error('AI returned invalid JSON format. Raw: ' + String(rawText).substring(0, 300))
    }
  }

  // If the parsed result has a 'response' key that contains the actual data, unwrap it
  if (parsed.response && !parsed.facebook) {
    try {
      const inner = typeof parsed.response === 'string' ? JSON.parse(parsed.response) : parsed.response
      if (inner.facebook) {
        parsed = inner
      }
    } catch {
      // Ignore
    }
  }

  if (!parsed.facebook || !parsed.instagram || !parsed.twitter || !parsed.linkedin) {
    throw new Error(
      'AI response missing required platform fields. Got keys: ' + Object.keys(parsed).join(', ')
    )
  }

  return parsed
}

describe('AI Response Parsing', () => {
  it('handles response as { response: "json string" } (common Workers AI format)', () => {
    const aiResponse = { response: JSON.stringify(VALID_RESULT) }
    const result = parseAIResponse(aiResponse)
    expect(result.facebook.post).toBe(VALID_RESULT.facebook.post)
    expect(result.twitter.tweet).toBe(VALID_RESULT.twitter.tweet)
    expect(result.linkedin.headline).toBe(VALID_RESULT.linkedin.headline)
  })

  it('handles response as { result: { response: "json string" } }', () => {
    const aiResponse = { result: { response: JSON.stringify(VALID_RESULT) } }
    const result = parseAIResponse(aiResponse)
    expect(result.instagram.caption).toBe(VALID_RESULT.instagram.caption)
  })

  it('handles response as a plain string', () => {
    const aiResponse = JSON.stringify(VALID_RESULT)
    const result = parseAIResponse(aiResponse)
    expect(result.facebook.hashtags).toBe(VALID_RESULT.facebook.hashtags)
  })

  it('handles response as direct object (model returns parsed JSON directly)', () => {
    // This is the case causing "rawText.match is not a function" 
    // when the AI returns an object instead of a string
    const aiResponse = VALID_RESULT
    const result = parseAIResponse(aiResponse)
    expect(result.facebook.post).toBe(VALID_RESULT.facebook.post)
    expect(result.linkedin.post).toBe(VALID_RESULT.linkedin.post)
  })

  it('handles response wrapped in { response: object } (non-string response field)', () => {
    // Another variant - response field is an object, not a string
    const aiResponse = { response: VALID_RESULT }
    const result = parseAIResponse(aiResponse)
    expect(result.twitter.thread_hook).toBe(VALID_RESULT.twitter.thread_hook)
  })

  it('handles JSON wrapped in markdown code block', () => {
    const aiResponse = {
      response: '```json\n' + JSON.stringify(VALID_RESULT) + '\n```',
    }
    const result = parseAIResponse(aiResponse)
    expect(result.facebook.post).toBe(VALID_RESULT.facebook.post)
  })

  it('handles JSON with extra preamble text before it', () => {
    const aiResponse = {
      response: 'Here is your marketing content:\n\n' + JSON.stringify(VALID_RESULT),
    }
    const result = parseAIResponse(aiResponse)
    expect(result.instagram.hashtags).toBe(VALID_RESULT.instagram.hashtags)
  })

  it('throws error for null response', () => {
    expect(() => parseAIResponse(null)).toThrow('Unexpected AI response format')
  })

  it('throws error for undefined response', () => {
    expect(() => parseAIResponse(undefined)).toThrow('Unexpected AI response format')
  })

  it('throws error for response with missing platform fields', () => {
    const aiResponse = { response: JSON.stringify({ facebook: { post: 'hi' } }) }
    expect(() => parseAIResponse(aiResponse)).toThrow('missing required platform fields')
  })

  it('throws error for empty string response', () => {
    const aiResponse = { response: '' }
    expect(() => parseAIResponse(aiResponse)).toThrow()
  })

  it('handles response where response field is number (edge case)', () => {
    // response is not a string - should fall through to object stringify
    const aiResponse = { response: 42, facebook: VALID_RESULT.facebook, instagram: VALID_RESULT.instagram, twitter: VALID_RESULT.twitter, linkedin: VALID_RESULT.linkedin }
    const result = parseAIResponse(aiResponse)
    expect(result.facebook.post).toBe(VALID_RESULT.facebook.post)
  })
})
