export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const { name, description, audience, includeEmoji } = await request.json();

    if (!name || !description || !audience) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: name, description, audience' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const emojiInstruction = includeEmoji
      ? 'Include relevant emojis throughout the posts to boost engagement and make them visually appealing.'
      : 'Do NOT include any emojis in the output text.';

    const systemPrompt = `You are a specialized marketing copywriter AI for "BrandPulse." Your job is to generate platform-specific social media posts for a given product.

INPUT:
- Product Name: ${name}
- Product Description: ${description}
- Target Audience: ${audience}

OUTPUT FORMAT:
You MUST respond ONLY with a single, valid JSON object. No markdown wrappers, no explanations, no extra text. The response must be immediately parseable by JSON.parse().

The JSON structure MUST match this exactly:
{
  "facebook": {
    "post": "A conversational, engaging Facebook post (60-80 words). Include a hook, value proposition, and soft call-to-action. Make it feel personal and community-driven.",
    "hashtags": "#Hashtag1 #Hashtag2 #Hashtag3"
  },
  "instagram": {
    "caption": "An Instagram caption (40-60 words) that is punchy, visual-language heavy, and storytelling-focused. Include line breaks for readability.",
    "hashtags": "#Hashtag1 #Hashtag2 #Hashtag3 #Hashtag4 #Hashtag5"
  },
  "twitter": {
    "tweet": "A concise, high-impact tweet (max 280 characters). Make it punchy with a clear hook.",
    "thread_hook": "A follow-up thread starter that expands on the tweet (max 280 characters)."
  },
  "linkedin": {
    "post": "A professional LinkedIn post (80-120 words). Start with a bold opening line, provide insight or a story, and end with a thought-provoking question or CTA. Use line breaks for formatting.",
    "headline": "A compelling one-line professional headline (max 10 words)"
  }
}

RULES:
1. Each platform's tone must match its culture (Facebook=community, Instagram=visual/aspirational, Twitter=punchy/viral, LinkedIn=professional/insightful).
2. Never use generic filler text. Every word should drive engagement.
3. Tailor all content specifically to the "${audience}" audience.
4. ${emojiInstruction}
5. Output ONLY the JSON object, nothing else.`;

    const aiResponse = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: `Generate platform-specific social media posts for "${name}" targeting "${audience}". Product: ${description}`,
        },
      ],
      max_tokens: 1024,
      temperature: 0.7,
    });

    // Safely extract the text response - handle all possible response shapes
    let rawText;
    if (typeof aiResponse === 'string') {
      rawText = aiResponse;
    } else if (aiResponse && typeof aiResponse.response === 'string') {
      rawText = aiResponse.response;
    } else if (aiResponse && aiResponse.result && typeof aiResponse.result.response === 'string') {
      rawText = aiResponse.result.response;
    } else if (aiResponse && typeof aiResponse === 'object') {
      // Some models return the object directly or in a different structure
      // Try to stringify and check if it's already our expected format
      rawText = JSON.stringify(aiResponse);
    } else {
      throw new Error(
        'Unexpected AI response format. Type: ' + typeof aiResponse +
        ', Keys: ' + (aiResponse ? Object.keys(aiResponse).join(', ') : 'null')
      );
    }

    // Attempt to parse the JSON from the AI response
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      // Try to extract JSON from the response if it contains extra text
      const jsonMatch = String(rawText).match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('AI returned invalid JSON format. Raw: ' + String(rawText).substring(0, 300));
      }
    }

    // If the parsed result has a 'response' key that contains the actual data, unwrap it
    if (parsed.response && !parsed.facebook) {
      try {
        const inner = typeof parsed.response === 'string' ? JSON.parse(parsed.response) : parsed.response;
        if (inner.facebook) {
          parsed = inner;
        }
      } catch {
        // Ignore - use parsed as-is
      }
    }

    // Validate the expected structure
    if (!parsed.facebook || !parsed.instagram || !parsed.twitter || !parsed.linkedin) {
      throw new Error(
        'AI response missing required platform fields. Got keys: ' + Object.keys(parsed).join(', ')
      );
    }

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('BrandPulse API Error:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to generate creatives',
        details: error.message,
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
