import { createClient, type SupabaseClient } from "@supabase/supabase-js"

// Public values only (Supabase → Project Settings → API).
// Set them as VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (in Vercel → Settings → Environment Variables).
// Never use the service_role (secret) key in this app.
const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL ?? ""
const SUPABASE_ANON_KEY: string = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ""

export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null
