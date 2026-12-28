import { createClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const rawKey = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '').trim();

const isHttpsUrl = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(rawUrl);
const isSafePublicKey =
  rawKey.length > 0 &&
  !rawKey.startsWith('sb_secret_') &&
  !rawKey.includes('service_role');

if (rawKey && !isSafePublicKey) {
  console.error('Blocked unsafe Supabase key in browser client. Use only a publishable key.');
}

export const isSupabaseConfigured = isHttpsUrl && isSafePublicKey;

export const supabase = isSupabaseConfigured
  ? createClient(rawUrl, rawKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;
