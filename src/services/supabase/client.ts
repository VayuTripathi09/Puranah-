import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';
import { APP_ENV } from '@/constants/env';

export const isSupabaseConfigured = APP_ENV.isSupabaseConfigured;

let client: SupabaseClient | null = null;

export interface SupabaseStatus {
  configured: boolean;
  urlHost: string | null;
  authStorage: 'AsyncStorage';
  rlsRequired: true;
  summary: string;
}

function getSafeHost(rawUrl: string): string | null {
  if (!rawUrl) return null;
  try {
    return new URL(rawUrl).host;
  } catch {
    return null;
  }
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(APP_ENV.supabaseUrl, APP_ENV.supabaseAnonKey, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });
  }
  return client;
}

export function getSupabaseStatus(): SupabaseStatus {
  return {
    configured: isSupabaseConfigured,
    urlHost: isSupabaseConfigured ? getSafeHost(APP_ENV.supabaseUrl) : null,
    authStorage: 'AsyncStorage',
    rlsRequired: true,
    summary: SUPABASE_STATUS_SUMMARY,
  };
}

export const SUPABASE_STATUS_SUMMARY = isSupabaseConfigured
  ? 'Configured (Row Level Security enabled)'
  : 'Offline / Demo Mode — set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to connect cloud sync.';
