import { useState, type CSSProperties } from "react"
import { Navigate } from "react-router-dom"
import { CalendarHeart, Cherry, CheckSquare, Flower, Flower2, Heart, NotebookPen, Sparkles } from "lucide-react"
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
  const { user, guest, loading, configured, signInWithGoogle, continueAsGuest } = useAuth()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  if (!loading && (user || guest)) return <Navigate to="/" replace />

  const startGoogle = async () => {
    setError("")
    setBusy(true)
    const res = await signInWithGoogle()
    if (res.error) {
      setError(res.error)
      setBusy(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background" style={vars} data-oid="89a8662b17" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="*">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,var(--m-mid),transparent_45%),radial-gradient(circle_at_0%_100%,var(--m-soft),transparent_50%)] opacity-70" data-oid="d2c23ddf9a" />
      <div className="relative mx-auto flex min-h-screen max-w-[1100px] flex-col items-center justify-center gap-ds-xl p-ds-md text-center md:p-ds-xl" data-oid="f8c72e9c2d" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|element:p|element:ul|element:button|element:p|expression:2f99ec03db1e|expression:84b899da749c">
        <div className="flex items-center gap-ds-sm" data-oid="cc3e1fc15a">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--m-strong)] text-primary-foreground shadow-md" data-oid="9490e31cb3">
            <Heart className="h-5 w-5 fill-current" data-oid="a95312532f" />
          </span>
          <p className="type-heading text-[28px] text-foreground" data-oid="f7bfd96568">Sweet 2027</p>
        </div>

        <div className="relative px-ds-2xl py-ds-2xl" data-oid="70e44783c6">
          <Flower2 aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-16 w-16 rotate-[-18deg] fill-primary/50 text-[var(--m-strong)]" data-oid="77db1fa314" />
          <Flower aria-hidden="true" className="pointer-events-none absolute right-ds-lg top-ds-sm h-12 w-12 rotate-12 fill-secondary text-secondary-foreground/60" data-oid="124d829a1c" />
          <Sparkles aria-hidden="true" className="pointer-events-none absolute right-0 top-[45%] h-8 w-8 fill-warning text-warning-foreground/40" data-oid="e3a7d001dd" />
          <Cherry aria-hidden="true" className="pointer-events-none absolute bottom-ds-sm left-ds-2xl h-10 w-10 text-[var(--m-strong)]" data-oid="822de40667" />
          <Flower2 aria-hidden="true" className="pointer-events-none absolute bottom-0 right-[18%] h-14 w-14 rotate-[24deg] fill-accent text-accent-foreground/60" data-oid="042eeed1f8" />
          <Heart aria-hidden="true" className="pointer-events-none absolute left-[46%] top-ds-xs h-6 w-6 fill-primary text-primary" data-oid="aa6360a701" />
          <h1 className="type-display relative max-w-[860px] bg-gradient-to-br from-[var(--m-strong)] via-secondary-foreground/70 to-accent-foreground/70 bg-clip-text text-[88px] italic leading-[1.05] text-transparent drop-shadow-[0_6px_0_var(--m-soft)]" data-oid="231de340fe">Your whole year, kept just for you.</h1>
          <div aria-hidden="true" className="pointer-events-none mt-ds-md flex items-center justify-center gap-ds-sm text-[var(--m-strong)]" data-oid="96b1c8fbf1">
            <span className="h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent to-[var(--m-strong)]" data-oid="3211747be3" />
            <Flower className="h-5 w-5 fill-primary/60" data-oid="515e8e4522" />
            <Heart className="h-4 w-4 fill-current" data-oid="71b3bafd81" />
            <Flower className="h-5 w-5 fill-secondary" data-oid="24b04c4455" />
            <span className="h-[2px] w-24 rounded-full bg-gradient-to-l from-transparent to-[var(--m-strong)]" data-oid="bd8b6999ff" />
          </div>
        </div>

        <p className="type-body max-w-[560px] text-muted-foreground" data-oid="406723249e">
          Plan your schedule, tick off to-dos and write a little journal every day — with Singapore holidays and a sweet new character each month.
        </p>

        <ul className="flex flex-wrap justify-center gap-ds-sm" data-oid="bfc202ec0f">
          <li className="type-label inline-flex items-center gap-ds-xs rounded-full bg-primary/30 px-ds-md py-ds-sm text-card-foreground" data-oid="20f06823fe">
            <CalendarHeart className="h-4 w-4 text-[var(--m-strong)]" data-oid="d23225f517" />
            Schedule
          </li>
          <li className="type-label inline-flex items-center gap-ds-xs rounded-full bg-secondary px-ds-md py-ds-sm text-secondary-foreground" data-oid="4788d7b768">
            <CheckSquare className="h-4 w-4" data-oid="a8a8dc1c9e" />
            To-do list
          </li>
          <li className="type-label inline-flex items-center gap-ds-xs rounded-full bg-accent px-ds-md py-ds-sm text-accent-foreground" data-oid="5423089d99">
            <NotebookPen className="h-4 w-4" data-oid="41d88643b7" />
            Journal
          </li>
        </ul>

        <button type="button" onClick={() => void startGoogle()} disabled={busy || loading || !configured} className="ds-button inline-flex items-center gap-ds-sm border border-border bg-card px-ds-2xl py-ds-md text-[20px] text-card-foreground shadow-xl transition hover:scale-105 disabled:opacity-60 disabled:hover:scale-100" data-oid="43c920f2ac" data-oid-text-editable="false" data-oid-text-source="element:svg|expression:18df7316099e">
          <svg aria-hidden="true" viewBox="0 0 48 48" className="h-6 w-6" data-oid="52048cd468">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
            <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
          </svg>
          {busy ? "Opening Google…" : "Continue with Google"}
        </button>
        <p className="type-caption max-w-[460px] text-muted-foreground" data-oid="d95cf1ddfc">
          Your planner saves securely to your cloud account automatically, so it's there on every device you sign in with.
        </p>
        <a href="/privacy.html" className="type-caption underline text-muted-foreground">Privacy Policy</a>
        {error && <p role="alert" className="type-caption rounded-lg bg-destructive/10 px-ds-md py-ds-sm text-destructive" data-oid="a2ba2a447a">{error}</p>}
        {!configured && (
          <div className="flex flex-col items-center gap-ds-sm" data-oid="a2441a5405">
            <p className="type-caption rounded-lg bg-warning px-ds-md py-ds-sm text-warning-foreground" data-oid="bef43aa454">Google sign-in will switch on once Supabase is connected.</p>
            <button type="button" onClick={continueAsGuest} className="type-label text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" data-oid="259bc8e466">
              Preview the planner on this device
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
