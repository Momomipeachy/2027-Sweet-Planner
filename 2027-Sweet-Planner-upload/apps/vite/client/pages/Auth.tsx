import { useState, type CSSProperties, type FormEvent } from "react"
import { Navigate } from "react-router-dom"
import { Cherry, Flower, Flower2, Heart, Lock, Mail, Sparkles, UserRound } from "lucide-react"
import { useAuth } from "../lib/auth"
import { MONTHS } from "../lib/calendar2027"

const cover = MONTHS[1]
const vars = {
  "--m-soft": cover.theme.soft,
  "--m-mid": cover.theme.mid,
  "--m-strong": cover.theme.strong,
  "--m-ink": cover.theme.ink,
} as CSSProperties

export default function Auth() {
  const { user, guest, loading, configured, signUp, signIn, resetPassword, continueAsGuest } = useAuth()
  const [mode, setMode] = useState<"signup" | "login" | "forgot">("signup")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")

  if (!loading && (user || guest)) return <Navigate to="/" replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    setNotice("")
    if (mode === "forgot") {
      setBusy(true)
      const res = await resetPassword(email.trim())
      setBusy(false)
      if (res.error) setError(res.error)
      else setNotice("If that email has an account, a reset link is on its way. Open it to choose a new password.")
      return
    }
    if (password.length < 6) {
      setError("Password needs at least 6 characters.")
      return
    }
    setBusy(true)
    const result = mode === "signup" ? await signUp(email.trim(), password, name.trim()) : await signIn(email.trim(), password)
    setBusy(false)
    if (result.error) setError(result.error)
    else if (result.needsConfirmation) {
      setNotice("Almost there! Check your inbox and tap the confirmation link, then log in.")
      setMode("login")
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background" style={vars} data-oid="992a924bb3" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="*">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,var(--m-mid),transparent_45%),radial-gradient(circle_at_0%_100%,var(--m-soft),transparent_50%)] opacity-70" data-oid="3d10eb1db6" />
      <div className="relative mx-auto grid min-h-screen max-w-[1280px] items-center gap-ds-2xl p-ds-md md:p-ds-xl lg:grid-cols-[minmax(0,1fr)_460px]" data-oid="3fbf07d49f">
        <section className="hidden flex-col gap-ds-lg lg:flex" data-oid="d3008739f6">
          <div className="flex items-center gap-ds-sm" data-oid="d50e30f8f2">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--m-strong)] text-primary-foreground shadow-md" data-oid="8234f71e78">
              <Heart className="h-5 w-5 fill-current" data-oid="9123540b69" />
            </span>
            <p className="type-heading text-[28px] text-foreground" data-oid="d23225f517">Sweet 2027</p>
          </div>
          <div className="relative max-w-[640px] py-ds-2xl pl-ds-xl" data-oid="d34bf1fc22">
            <Flower2 aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-16 w-16 rotate-[-18deg] fill-primary/50 text-[var(--m-strong)]" data-oid="87f28fba67" />
            <Flower aria-hidden="true" className="pointer-events-none absolute right-ds-lg top-ds-sm h-12 w-12 rotate-12 fill-secondary text-secondary-foreground/60" data-oid="a8a8dc1c9e" />
            <Sparkles aria-hidden="true" className="pointer-events-none absolute right-0 top-[42%] h-8 w-8 fill-warning text-warning-foreground/40" data-oid="c4f6796cde" />
            <Cherry aria-hidden="true" className="pointer-events-none absolute bottom-ds-sm left-ds-2xl h-10 w-10 text-[var(--m-strong)]" data-oid="0f92e0263c" />
            <Flower2 aria-hidden="true" className="pointer-events-none absolute bottom-0 right-[18%] h-14 w-14 rotate-[24deg] fill-accent text-accent-foreground/60" data-oid="3a47351c96" />
            <Heart aria-hidden="true" className="pointer-events-none absolute left-[46%] top-ds-xs h-6 w-6 fill-primary text-primary" data-oid="41d88643b7" />
            <h1 className="type-display relative bg-gradient-to-br from-[var(--m-strong)] via-secondary-foreground/70 to-accent-foreground/70 bg-clip-text text-[84px] italic leading-[1.05] text-transparent drop-shadow-[0_6px_0_var(--m-soft)]" data-oid="685e190ce3">Your whole year, kept just for you.</h1>
            <div aria-hidden="true" className="pointer-events-none mt-ds-md flex items-center gap-ds-sm text-[var(--m-strong)]" data-oid="4ae4e250fc">
              <span className="h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent to-[var(--m-strong)]" data-oid="e51b610de0" />
              <Flower className="h-5 w-5 fill-primary/60" data-oid="6de6180408" />
              <Heart className="h-4 w-4 fill-current" data-oid="cced333f15" />
              <Flower className="h-5 w-5 fill-secondary" data-oid="177675d7ec" />
              <span className="h-[2px] w-24 rounded-full bg-gradient-to-l from-transparent to-[var(--m-strong)]" data-oid="f43773faea" />
            </div>
          </div>
          <p className="type-body max-w-[520px] text-muted-foreground" data-oid="4788d7b768">
            Create a free account so your schedules, to-dos and journal pages stay private to you and follow you to any device.
          </p>
        </section>

        <section className="rounded-xl border border-border bg-card/95 p-ds-xl shadow-lg backdrop-blur" data-oid="43c920f2ac" data-oid-text-editable="false" data-oid-text-source="element:div|element:h2|element:p|expression:e96dd4e1fb93|element:form|expression:fc9f30f03f9c|element:p">
          <div className="ds-tabs" data-oid="0d5f60cf38">
            <div role="tablist" className="ds-tab-list grid grid-cols-2" data-oid="e9b990aac3">
              <button type="button" role="tab" aria-selected={mode === "signup"} onClick={() => { setMode("signup"); setError("") }} className="ds-tab" data-oid="23f0839636">
                Sign up
              </button>
              <button type="button" role="tab" aria-selected={mode === "login"} onClick={() => { setMode("login"); setError("") }} className="ds-tab" data-oid="ac670e6384">
                Log in
              </button>
            </div>
          </div>

          <h2 className="type-heading mt-ds-lg text-[32px] text-card-foreground" data-oid="ddc88ee7e0">{mode === "signup" ? "Create your planner" : mode === "login" ? "Welcome back" : "Forgot your password?"}</h2>
          <p className="type-caption mt-ds-xs text-muted-foreground" data-oid="52048cd468">
            {mode === "signup" ? "Just an email and password — it takes a few seconds." : mode === "login" ? "Log in to open your 2027 planner." : "Enter your email and we'll send you a link to set a new password."}
          </p>

          {!configured && (
            <p className="type-caption mt-ds-md rounded-lg bg-warning p-ds-sm text-warning-foreground" data-oid="bae0b670ae">
              Accounts aren't connected yet. Once the Supabase project is linked, sign-up will work here. Until then you can use the planner on this device only.
            </p>
          )}

          <form onSubmit={submit} className="mt-ds-lg flex flex-col gap-ds-md" data-oid="76fb9ee387" data-oid-text-editable="false" data-oid-text-source="expression:e21ab3bdfd15|element:div|expression:11c390a9f854|expression:b09dae07c6cb|expression:7674e99161cb|element:button|expression:b5b9adcbcc6b">
            {mode === "signup" && (
              <div className="ds-field" data-oid="2b1d95f7af">
                <label htmlFor="auth-name" className="ds-field-label" data-oid="872f6f54ac">Your name</label>
                <div className="relative" data-oid="189e404253">
                  <UserRound className="pointer-events-none absolute left-ds-sm top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" data-oid="a0b7485d77" />
                  <input id="auth-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Hana" autoComplete="name" className="ds-input w-full pl-ds-xl" data-oid="5f8f93221b" />
                </div>
              </div>
            )}
            <div className="ds-field" data-oid="304b2e7330">
              <label htmlFor="auth-email" className="ds-field-label" data-oid="b92bcd2037">Email</label>
              <div className="relative" data-oid="6d0ff23c01">
                <Mail className="pointer-events-none absolute left-ds-sm top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" data-oid="09ed989c6b" />
                <input id="auth-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" className="ds-input w-full pl-ds-xl" data-oid="cbf151a8b6" />
              </div>
            </div>
            {mode !== "forgot" && (
            <div className="ds-field" data-oid="87d8acdcc0">
              <div className="flex items-center justify-between" data-oid="f6933f4aae" data-oid-text-editable="false" data-oid-text-source="element:label|expression:f9f93e0f8a79">
                <label htmlFor="auth-password" className="ds-field-label" data-oid="972bec40ab">Password</label>
                {mode === "login" && (
                  <button type="button" onClick={() => { setMode("forgot"); setError(""); setNotice("") }} className="type-caption text-[var(--m-strong)] underline-offset-4 hover:underline" data-oid="872030a735">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative" data-oid="8c21665e85">
                <Lock className="pointer-events-none absolute left-ds-sm top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" data-oid="ac0b7dc1b9" />
                <input id="auth-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" autoComplete={mode === "signup" ? "new-password" : "current-password"} className="ds-input w-full pl-ds-xl" data-oid="25a964d1e3" />
              </div>
            </div>
            )}

            {error && <p role="alert" className="type-caption rounded-lg bg-destructive/10 p-ds-sm text-destructive" data-oid="53a57a518f">{error}</p>}
            {notice && <p role="status" className="type-caption rounded-lg bg-accent p-ds-sm text-accent-foreground" data-oid="43edc9f568">{notice}</p>}

            <button type="submit" disabled={busy || !configured} className="ds-button ds-button-primary inline-flex items-center justify-center gap-ds-xs disabled:opacity-50" data-oid="785a801273" data-oid-text-editable="false">
              <Sparkles className="h-4 w-4" data-oid="a05fa70f56" />
              {busy ? "Please wait…" : mode === "signup" ? "Create account" : mode === "login" ? "Log in" : "Send reset link"}
            </button>
            {mode === "forgot" && (
              <button type="button" onClick={() => { setMode("login"); setError(""); setNotice("") }} className="type-label text-muted-foreground hover:text-foreground" data-oid="6ef6332ad8">
                Back to log in
              </button>
            )}
          </form>

          {!configured && (
            <button type="button" onClick={continueAsGuest} className="ds-button ds-button-secondary mt-ds-md w-full" data-oid="2b6dc23091">
              Use on this device without an account
            </button>
          )}

          <p className="type-caption mt-ds-lg text-center text-muted-foreground" data-oid="cae6905c86">
            Your entries are only visible after logging in to your own account.
          </p>
        </section>
      </div>
    </main>
  )
}
