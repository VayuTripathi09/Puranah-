/**
 * Centralized public client environment configuration for PURANAH.
 *
 * SECURITY RULE:
 * Only EXPO_PUBLIC_* values are readable in the mobile/web client bundle.
 * Never store private LLM API keys, Supabase service_role keys, or payment
 * webhook secrets in client environment variables.
 */

import type { AIProviderType, AppEnvironment } from '@/types/models';

const ALLOWED_CLIENT_AI_MODES: readonly AIProviderType[] = [
  'demo',
  'supabase-edge',
  'fastapi-proxy',
];

function parseAppEnv(raw: string | undefined): AppEnvironment {
  const normalized = raw?.trim().toLowerCase();
  if (normalized === 'production' || normalized === 'staging') {
    return normalized;
  }
  return 'development';
}

function parseAIProvider(raw: string | undefined): AIProviderType {
  const normalized = raw?.trim().toLowerCase() as AIProviderType | undefined;
  if (normalized && ALLOWED_CLIENT_AI_MODES.includes(normalized)) {
    return normalized;
  }
  return 'demo';
}

function parseBooleanFlag(raw: string | undefined, fallback = false): boolean {
  if (!raw) return fallback;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'true' || normalized === '1') return true;
  if (normalized === 'false' || normalized === '0') return false;
  return fallback;
}

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';
const aiProxyUrl = process.env.EXPO_PUBLIC_AI_PROXY_URL?.trim() ?? '';

const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    (supabaseUrl.startsWith('https://') || supabaseUrl.startsWith('http://')) &&
    !supabaseUrl.includes('your-project')
);

const isAiProxyConfigured = Boolean(
  aiProxyUrl && (aiProxyUrl.startsWith('https://') || aiProxyUrl.startsWith('http://'))
);

export const APP_ENV = {
  appEnv: parseAppEnv(process.env.EXPO_PUBLIC_APP_ENV),
  supabaseUrl,
  supabaseAnonKey,
  isSupabaseConfigured,
  aiProvider: parseAIProvider(process.env.EXPO_PUBLIC_AI_PROVIDER),
  aiProxyUrl,
  isAiProxyConfigured,
  enableSubscriptions: parseBooleanFlag(process.env.EXPO_PUBLIC_ENABLE_SUBSCRIPTIONS, false),
} as const;

export interface MissingConfigItem {
  key: string;
  scope: 'client-public' | 'server-secret';
  purpose: string;
  fallbackBehavior: string;
}

export function getMissingEnvironmentItems(): MissingConfigItem[] {
  const missing: MissingConfigItem[] = [];

  if (!APP_ENV.isSupabaseConfigured) {
    missing.push({
      key: 'EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY',
      scope: 'client-public',
      purpose: 'Supabase Authentication, PostgreSQL catalog, Storage, and Cloud Sync',
      fallbackBehavior: 'Runs in Offline Guest Mode using local AsyncStorage persistence.',
    });
  }

  if (APP_ENV.aiProvider === 'fastapi-proxy' && !APP_ENV.isAiProxyConfigured) {
    missing.push({
      key: 'EXPO_PUBLIC_AI_PROXY_URL',
      scope: 'client-public',
      purpose: 'Routes Dharma AI requests to the optional server-side FastAPI proxy',
      fallbackBehavior: 'Falls back to local corpus-grounded Demo Mode.',
    });
  }

  if (APP_ENV.aiProvider === 'demo') {
    missing.push({
      key: 'GEMINI_API_KEY or OPENAI_API_KEY (server-side only)',
      scope: 'server-secret',
      purpose: 'Live LLM generation inside Supabase Edge Function or FastAPI proxy',
      fallbackBehavior: 'Answers locally from bundled scripture verses in grounded Demo Mode.',
    });
  }

  return missing;
}
