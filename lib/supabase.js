import "server-only";
import { createClient } from "@supabase/supabase-js";

// Public (anon) client: read-only in practice. Row Level Security lets it read
// reviews, and it must NOT be able to insert (see SETUP_GUIDE.md).
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

// Server-only client with the service role key. It bypasses RLS, so only the
// API routes use it, for inserts. Never expose this key (no NEXT_PUBLIC_).
export function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
