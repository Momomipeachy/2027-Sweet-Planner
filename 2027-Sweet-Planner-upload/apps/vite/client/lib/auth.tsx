import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import type { User } from "@supabase/supabase-js"
import { supabase, supabaseConfigured } from "./supabase"

type AuthContextValue = {
  user: User | null
  loading: boolean
  configured: boolean
  guest: boolean
  signInWithGoogle: () => Promise<{ error?: string }>
  signOut: () => Promise<void>
  continueAsGuest: () => void
}

const GUEST_KEY = "sweet-2027-guest"
const AuthContext = createContext<AuthContextValue | null>(null)

// Where Google/Supabase sends the user back to. Works on localhost, previews and
// https://2027-sweet-planner.vercel.app because it is built from the current origin.
const redirectUrl = () => `${window.location.origin}${import.meta.env.BASE_URL}`

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(supabaseConfigured)
  // Device-only mode exists only while Supabase isn't connected yet.
  const [guest, setGuest] = useState(() => !supabaseConfigured && localStorage.getItem(GUEST_KEY) === "1")

  useEffect(() => {
    if (!supabase) return
    let active = true
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setUser(data.session?.user ?? null)
      setLoading(false)
      // Clean the OAuth ?code= from the address bar after sign-in.
      const url = new URL(window.location.href)
      if (url.searchParams.has("code")) {
        url.searchParams.delete("code")
        window.history.replaceState(window.history.state, "", url.toString())
      }
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) return { error: "Google sign-in isn't connected yet." }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: redirectUrl(), queryParams: { prompt: "select_account" } },
    })
    return error ? { error: error.message } : {}
  }, [])

  const signOut = useCallback(async () => {
    localStorage.removeItem(GUEST_KEY)
    setGuest(false)
    if (supabase) await supabase.auth.signOut()
    setUser(null)
  }, [])

  const continueAsGuest = useCallback(() => {
    if (supabaseConfigured) return
    localStorage.setItem(GUEST_KEY, "1")
    setGuest(true)
  }, [])

  const value = useMemo(
    () => ({ user, loading, configured: supabaseConfigured, guest, signInWithGoogle, signOut, continueAsGuest }),
    [user, loading, guest, signInWithGoogle, signOut, continueAsGuest],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
  return ctx
}

type Meta = { full_name?: string; name?: string; display_name?: string; avatar_url?: string; picture?: string }

export function displayName(user: User | null) {
  if (!user) return "Guest"
  const meta = (user.user_metadata ?? {}) as Meta
  return meta.full_name || meta.name || meta.display_name || user.email?.split("@")[0] || "Planner"
}

export function avatarUrl(user: User | null) {
  if (!user) return null
  const meta = (user.user_metadata ?? {}) as Meta
  return meta.avatar_url || meta.picture || null
}
