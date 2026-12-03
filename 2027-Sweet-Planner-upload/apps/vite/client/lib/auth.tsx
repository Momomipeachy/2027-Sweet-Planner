import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import type { User } from "@supabase/supabase-js"
import { supabase, supabaseConfigured } from "./supabase"

type AuthResult = { error?: string; needsConfirmation?: boolean }

type AuthContextValue = {
  user: User | null
  loading: boolean
  configured: boolean
  guest: boolean
  signUp: (email: string, password: string, name: string) => Promise<AuthResult>
  signIn: (email: string, password: string) => Promise<AuthResult>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<AuthResult>
  updatePassword: (password: string) => Promise<AuthResult>
  continueAsGuest: () => void
}

const GUEST_KEY = "sweet-2027-guest"
const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(supabaseConfigured)
  const [guest, setGuest] = useState(() => !supabaseConfigured && localStorage.getItem(GUEST_KEY) === "1")

  useEffect(() => {
    if (!supabase) return
    let active = true
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setUser(data.session?.user ?? null)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const signUp = useCallback(async (email: string, password: string, name: string): Promise<AuthResult> => {
    if (!supabase) return { error: "Accounts aren't connected yet." }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: name }, emailRedirectTo: `${window.location.origin}${import.meta.env.BASE_URL}auth` },
    })
    if (error) return { error: error.message }
    return { needsConfirmation: !data.session }
  }, [])

  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    if (!supabase) return { error: "Accounts aren't connected yet." }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return error ? { error: error.message } : {}
  }, [])

  const signOut = useCallback(async () => {
    localStorage.removeItem(GUEST_KEY)
    setGuest(false)
    if (supabase) await supabase.auth.signOut()
    setUser(null)
  }, [])

  const resetPassword = useCallback(async (email: string): Promise<AuthResult> => {
    if (!supabase) return { error: "Accounts aren't connected yet." }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}${import.meta.env.BASE_URL}reset-password`,
    })
    return error ? { error: error.message } : {}
  }, [])

  const updatePassword = useCallback(async (password: string): Promise<AuthResult> => {
    if (!supabase) return { error: "Accounts aren't connected yet." }
    const { error } = await supabase.auth.updateUser({ password })
    return error ? { error: error.message } : {}
  }, [])

  const continueAsGuest = useCallback(() => {
    if (supabaseConfigured) return
    localStorage.setItem(GUEST_KEY, "1")
    setGuest(true)
  }, [])

  const value = useMemo(
    () => ({ user, loading, configured: supabaseConfigured, guest, signUp, signIn, signOut, resetPassword, updatePassword, continueAsGuest }),
    [user, loading, guest, signUp, signIn, signOut, resetPassword, updatePassword, continueAsGuest],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
  return ctx
}

export function displayName(user: User | null) {
  if (!user) return "Guest"
  const meta = user.user_metadata as { display_name?: string } | undefined
  return meta?.display_name || user.email?.split("@")[0] || "Planner"
}
