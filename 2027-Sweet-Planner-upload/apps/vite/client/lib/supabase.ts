import { createClient, type SupabaseClient } from "@supabase/supabase-js"

// Paste your Supabase PUBLIC values here (Project Settings → API).
// Only the Project URL and the "anon" / publishable key belong in this file.
// Never paste the service_role (secret) key.
const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL ?? ""
const SUPABASE_ANON_KEY: string = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || ""

export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null
