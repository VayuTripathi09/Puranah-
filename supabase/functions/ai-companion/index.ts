// Supabase Edge Function: ai-companion
// Provider-independent server-side AI proxy keeping ALL secret keys off the mobile client.
// Deploy: supabase functions deploy ai-companion
// Required secrets (set in Supabase Vault / CLI):
//   AI_PROVIDER = "gemini" | "openai-compatible"
//   GEMINI_API_KEY (when provider=gemini)
//   OPENAI_API_KEY & OPENAI_BASE_URL & OPENAI_MODEL (when provider=openai-compatible)

const SYSTEM_PROMPT = `You are Acharya, a respectful, culturally sensitive spiritual learning companion inside PURANAH (पुराण).
Cite exact Hindu scriptures (Bhagavad Gita, Rigveda, Yajurveda, Puranas, Upanishads, Ramayana, Mahabharata) carefully and never fabricate Sanskrit verses.
Keep responses clear, welcoming to students, families, and young explorers, and distinguish between traditional commentary and historical scholarship.`;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const { prompt, audienceMode = 'student', history = [] } = await req.json();
    if (!prompt || typeof prompt !== 'string') {
      return Response.json({ error: 'Prompt is required.' }, { status: 400 });
    }

    const provider = (Deno.env.get('AI_PROVIDER') ?? 'gemini').toLowerCase();

    if (provider === 'gemini') {
      const apiKey = Deno.env.get('GEMINI_API_KEY');
      if (!apiKey) {
        return Response.json({ error: 'GEMINI_API_KEY not configured on Edge Function.' }, { status: 503 });
      }
      const model = Deno.env.get('GEMINI_MODEL') ?? 'gemini-2.5-flash';
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: `${SYSTEM_PROMPT}\nAudience level: ${audienceMode}.` }],
            },
            contents: [
              ...history.map((m: { role: string; content: string }) => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }],
              })),
              { role: 'user', parts: [{ text: prompt }] },
            ],
          }),
        }
      );
      const data = await resp.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ??
        'Unable to generate a response right now.';
      return Response.json({ content: text, provider: 'gemini', citations: [] });
    }

    // OpenAI-compatible path (OpenAI, OpenRouter, Groq, Ollama, vLLM, etc.)
    const openAiKey = Deno.env.get('OPENAI_API_KEY');
    const baseUrl = (Deno.env.get('OPENAI_BASE_URL') ?? 'https://api.openai.com/v1').replace(/\/$/, '');
    const model = Deno.env.get('OPENAI_MODEL') ?? 'gpt-4o-mini';
    if (!openAiKey) {
      return Response.json({ error: 'OPENAI_API_KEY not configured on Edge Function.' }, { status: 503 });
    }
    const resp = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openAiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: `${SYSTEM_PROMPT}\nAudience level: ${audienceMode}.` },
          ...history,
          { role: 'user', content: prompt },
        ],
        temperature: 0.4,
      }),
    });
    const data = await resp.json();
    const text =
      data?.choices?.[0]?.message?.content ?? 'Unable to generate a response right now.';
    return Response.json({ content: text, provider: 'openai-compatible', citations: [] });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : 'Unexpected server error' },
      { status: 500 }
    );
  }
});
