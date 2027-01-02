export { AuthProvider, useAuth } from '@/context/AuthContext';
export {
  getSupabaseClient,
  getSupabaseStatus,
  isSupabaseConfigured,
  SUPABASE_STATUS_SUMMARY,
} from '@/services/supabase/client';
export type { SupabaseStatus } from '@/services/supabase/client';
