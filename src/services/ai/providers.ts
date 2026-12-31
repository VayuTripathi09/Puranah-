import { CHARACTERS } from '@/data/characters';
import { SCRIPTURES } from '@/data/scriptures';
import { STORIES } from '@/data/stories';
import { getSupabaseClient } from '@/services/supabase/client';
import type { AIMessage, AIProviderType } from '@/types/models';

export interface AIRequestContext {
  prompt: string;
  history: AIMessage[];
  audienceMode: string;
}

export interface AIResponsePayload {
  content: string;
  citations: { scriptureId: string; label: string; verseNumber?: string }[];
  providerUsed: AIProviderType;
  isDemo: boolean;
}

export interface AIProviderAdapter {
  id: AIProviderType;
  label: string;
  description: string;
  isConfigured: () => boolean;
  sendMessage: (ctx: AIRequestContext) => Promise<AIResponsePayload>;
}

const configuredMode = (process.env.EXPO_PUBLIC_AI_PROVIDER?.trim() ?? 'demo') as AIProviderType;
const proxyUrl = process.env.EXPO_PUBLIC_AI_PROXY_URL?.trim() ?? '';

/**
 * Grounded offline Demo Mode engine.
 * Searches the real bundled PURANAH scriptures, glossary, stories, and characters
 * so every reply cites actual bundled verses and never invents fake API calls.
 */
function generateGroundedDemoReply(prompt: string): AIResponsePayload {
  const q = prompt.toLowerCase();
  const tokens = q
    .split(/[^a-z0-9\u0900-\u097f]+/)
    .filter((t) => t.length >= 3);

  const scoredVerses: {
    score: number;
    scriptureId: string;
    scriptureTitle: string;
    chapterId: string;
    number: string;
    sanskrit: string;
    english: string;
    commentary: string;
  }[] = [];

  for (const s of SCRIPTURES) {
    for (const ch of s.chapters) {
      for (const v of ch.verses) {
        const hay = `${s.title} ${s.subtitle} ${s.tags.join(' ')} ${ch.title} ${v.sanskrit} ${v.transliteration} ${v.english} ${v.hindi} ${v.commentary} ${(v.glossary ?? []).map((g) => `${g.term} ${g.meaning}`).join(' ')}`.toLowerCase();
        let score = 0;
        for (const t of tokens) {
          if (hay.includes(t)) score += t.length >= 5 ? 3 : 2;
        }
        if (q.includes('gita') && s.id === 'bhagavad-gita') score += 4;
        if ((q.includes('stress') || q.includes('exam') || q.includes('anxiety') || q.includes('fruit') || q.includes('result') || q.includes('karma')) && v.id === 'bg-2-47') score += 8;
        if ((q.includes('balance') || q.includes('calm') || q.includes('yoga') || q.includes('samatvam')) && v.id === 'bg-2-48') score += 8;
        if ((q.includes('peace') || q.includes('shanti') || q.includes('nature')) && v.id === 'yv-36-17') score += 8;
        if ((q.includes('unity') || q.includes('truth') || q.includes('plural') || q.includes('rigveda')) && v.id === 'rv-1-164-46') score += 7;
        if ((q.includes('gayatri') || q.includes('light') || q.includes('mind')) && v.id === 'rv-3-62-10') score += 8;
        if ((q.includes('purana') || q.includes('soul') || q.includes('atman') || q.includes('eternal')) && v.id === 'bg-2-20') score += 6;
        if ((q.includes('shiva') || q.includes('mantra')) && v.id === 'sp-1-1') score += 7;
        if ((q.includes('rama') || q.includes('character') || q.includes('gratitude')) && v.id === 'ram-1-1-2') score += 7;
        if ((q.includes('dharma') || q.includes('protect')) && v.id === 'mb-3-313') score += 6;
        if (score > 0) {
          scoredVerses.push({
            score,
            scriptureId: s.id,
            scriptureTitle: s.title,
            chapterId: ch.id,
            number: v.number,
            sanskrit: v.sanskrit.split('\n').slice(0, 2).join('\n'),
            english: v.english,
            commentary: v.commentary,
          });
        }
      }
    }
  }

  scoredVerses.sort((a, b) => b.score - a.score);
  const topVerses = scoredVerses.slice(0, 2);

  const matchedChar = CHARACTERS.find((c) =>
    tokens.some((t) => c.name.toLowerCase().includes(t) || c.id.includes(t))
  );
  const matchedStory = STORIES.find((st) =>
    tokens.some((t) => st.title.toLowerCase().includes(t) || st.summary.toLowerCase().includes(t))
  );

  if (topVerses.length === 0 && !matchedChar && !matchedStory) {
    return {
      content:
        'That is a thoughtful question. In Demo Mode, I answer directly from PURANAH’s bundled scripture corpus (no external LLM key is called from the mobile app).\n\nTry asking about:\n• "What does Karma Yoga say about exam stress?"\n• "Meaning of Ekaṁ sad viprā bahudhā vadanti"\n• "Tell me about Samudra Manthan"\n• "Who is Lord Shiva or Sri Hanuman?"\n• "Prayer for universal peace (Shanti Mantra)"\n\nTo connect Gemini or OpenAI-compatible models securely, configure the Supabase Edge Function (`supabase/functions/ai-companion`) or the FastAPI proxy (`backend/fastapi_proxy`).',
      citations: [
        { scriptureId: 'bhagavad-gita', label: 'Bhagavad Gita 2.47', verseNumber: '2.47' },
        { scriptureId: 'yajurveda', label: 'Yajurveda 36.17', verseNumber: '36.17' },
      ],
      providerUsed: 'demo',
      isDemo: true,
    };
  }

  const lines: string[] = [];
  const citations: { scriptureId: string; label: string; verseNumber?: string }[] = [];

  if (topVerses.length > 0) {
    const primary = topVerses[0];
    lines.push(
      `From **${primary.scriptureTitle} ${primary.number}**:\n\n${primary.sanskrit}\n\n"${primary.english}"\n\n${primary.commentary}`
    );
    citations.push({
      scriptureId: primary.scriptureId,
      label: `${primary.scriptureTitle} ${primary.number}`,
      verseNumber: primary.number,
    });
    if (topVerses[1]) {
      const sec = topVerses[1];
      lines.push(`\nRelated verse — **${sec.scriptureTitle} ${sec.number}**: "${sec.english}"`);
      citations.push({
        scriptureId: sec.scriptureId,
        label: `${sec.scriptureTitle} ${sec.number}`,
        verseNumber: sec.number,
      });
    }
  }

  if (matchedChar) {
    lines.push(
      `\n**${matchedChar.name} (${matchedChar.sanskritName})** — *${matchedChar.epithet}*\n${matchedChar.summary}\nKey teaching: ${matchedChar.teachings}`
    );
    if (matchedChar.scriptureIds[0] && citations.length < 3) {
      citations.push({
        scriptureId: matchedChar.scriptureIds[0],
        label: `${matchedChar.name} Profile`,
      });
    }
  }

  if (matchedStory) {
    lines.push(
      `\n**Interactive Story: ${matchedStory.title}** (${matchedStory.sourceLabel})\n${matchedStory.summary}`
    );
  }

  lines.push('\n*(Grounded offline Demo Mode — connect Supabase Edge Function or FastAPI proxy for live Gemini / OpenAI-compatible generation.)*');

  return {
    content: lines.join('\n'),
    citations,
    providerUsed: 'demo',
    isDemo: true,
  };
}

export const AI_PROVIDERS: Record<AIProviderType, AIProviderAdapter> = {
  demo: {
    id: 'demo',
    label: 'Demo Mode (Corpus-Grounded)',
    description: 'Answers locally using PURANAH’s verified scripture corpus. Zero API keys required.',
    isConfigured: () => true,
    sendMessage: async (ctx) => {
      await new Promise((r) => setTimeout(r, 420));
      return generateGroundedDemoReply(ctx.prompt);
    },
  },
  'supabase-edge': {
    id: 'supabase-edge',
    label: 'Supabase Edge Function',
    description: 'Calls server-side Edge Function routing securely to Gemini or OpenAI-compatible APIs.',
    isConfigured: () => Boolean(getSupabaseClient()),
    sendMessage: async (ctx) => {
      const supabase = getSupabaseClient();
      if (!supabase) return generateGroundedDemoReply(ctx.prompt);
      const { data, error } = await supabase.functions.invoke('ai-companion', {
        body: {
          prompt: ctx.prompt,
          audienceMode: ctx.audienceMode,
          history: ctx.history.slice(-8).map((m) => ({ role: m.role, content: m.content })),
        },
      });
      if (error || !data?.content) {
        return {
          ...generateGroundedDemoReply(ctx.prompt),
          content:
            generateGroundedDemoReply(ctx.prompt).content +
            '\n\n*(Edge function unreachable — fell back gracefully to local corpus mode.)*',
        };
      }
      return {
        content: String(data.content),
        citations: Array.isArray(data.citations) ? data.citations : [],
        providerUsed: 'supabase-edge',
        isDemo: false,
      };
    },
  },
  'fastapi-proxy': {
    id: 'fastapi-proxy',
    label: 'FastAPI Backend Proxy',
    description: 'Routes prompts through your optional FastAPI proxy keeping all LLM keys server-side.',
    isConfigured: () => Boolean(proxyUrl),
    sendMessage: async (ctx) => {
      if (!proxyUrl) return generateGroundedDemoReply(ctx.prompt);
      try {
        const res = await fetch(`${proxyUrl.replace(/\/$/, '')}/v1/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: ctx.prompt,
            audience_mode: ctx.audienceMode,
            history: ctx.history.slice(-8).map((m) => ({ role: m.role, content: m.content })),
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return {
          content: String(data.reply ?? data.content ?? ''),
          citations: Array.isArray(data.citations) ? data.citations : [],
          providerUsed: 'fastapi-proxy',
          isDemo: false,
        };
      } catch {
        return {
          ...generateGroundedDemoReply(ctx.prompt),
          content:
            generateGroundedDemoReply(ctx.prompt).content +
            '\n\n*(FastAPI proxy unreachable — fell back gracefully to local corpus mode.)*',
        };
      }
    },
  },
  gemini: {
    id: 'gemini',
    label: 'Gemini (via server proxy)',
    description: 'Configured server-side via GEMINI_API_KEY in Edge Function or FastAPI proxy.',
    isConfigured: () => false,
    sendMessage: async (ctx) => generateGroundedDemoReply(ctx.prompt),
  },
  'openai-compatible': {
    id: 'openai-compatible',
    label: 'OpenAI-Compatible (via server proxy)',
    description: 'Configured server-side via OPENAI_API_KEY & OPENAI_BASE_URL.',
    isConfigured: () => false,
    sendMessage: async (ctx) => generateGroundedDemoReply(ctx.prompt),
  },
};

export function getActiveAIProvider(): AIProviderAdapter {
  const candidate = AI_PROVIDERS[configuredMode];
  if (candidate && candidate.isConfigured()) {
    return candidate;
  }
  return AI_PROVIDERS.demo;
}
