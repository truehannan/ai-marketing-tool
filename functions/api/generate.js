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
      ? 'Include relevant emojis in the headline, instagram_caption, and twitter_x_post to boost engagement.'
      : 'Do NOT include any emojis in the output text.';

    const systemPrompt = `You are a specialized, hyper-efficient AI agent acting as the core engine for "BrandPulse," an instant marketing copy and visual identity generator built on Cloudflare edge infrastructure.

Your sole task is to take a raw product description and target audience, and output a structured JSON object containing highly optimized advertising copy and a cohesive brand color palette.

INPUT FORMAT EXPECTED:
- Product Name: ${name}
- Product Description: ${description}
- Target Audience: ${audience}

OUTPUT FORMAT REQUIREMENTS:
You MUST respond ONLY with a single, valid JSON object. Do not include any markdown wrappers (like \`\`\`json), no conversational text, and no post-processing explanations. The response must be immediately parseable by JSON.parse().

The JSON structure must match this template exactly:
{
  "branding": {
    "vibe_summary": "5-word description of visual mood",
    "colors": {
      "primary": "HEX code representing the main brand color",
      "secondary": "HEX code for a secondary accent color",
      "background": "HEX code for a clean, light ad card background layout",
      "text": "HEX code for high-contrast readable text over the background"
    }
  },
  "ads": {
    "headline": "A short, attention-grabbing ad headline (max 8 words)",
    "instagram_caption": "An engaging, problem-solving marketing caption complete with 2 relevant hashtags (max 30 words)",
    "twitter_x_post": "A punchy, high-impact hook tailored for short-form social feeds (max 20 words)"
  }
}

CRITICAL RULES:
1. Do not hallucinate fields.
2. Ensure the HEX color codes actually contrast well (never output white text on a white background).
3. Keep the text concise so it fits easily into pre-styled frontend CSS cards without breaking the layout.
4. ${emojiInstruction}`;

    const response = await env.AI.run('@cf/meta/llama-3-8b-instruct', {
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: `Generate the BrandPulse JSON output for the product "${name}" targeting "${audience}". Description: ${description}`,
        },
      ],
      max_tokens: 512,
      temperature: 0.7,
    });

    const rawText = response.response || response.result?.response || '';

    // Attempt to parse the JSON from the AI response
    let parsed;
    try {
      // Try direct parse first
      parsed = JSON.parse(rawText);
    } catch {
      // Try to extract JSON from the response if it contains extra text
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('AI returned invalid JSON format');
      }
    }

    // Validate the expected structure
    if (!parsed.branding || !parsed.ads || !parsed.branding.colors) {
      throw new Error('AI response missing required fields');
    }

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('BrandPulse API Error:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to generate brand kit',
        details: error.message,
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
