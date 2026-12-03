import { useState, type CSSProperties, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Flower2, Heart, Lock, Sparkles } from "lucide-react"
import { useAuth } from "../lib/auth"
import { MONTHS } from "../lib/calendar2027"

const cover = MONTHS[1]
const vars = {
  "--m-soft": cover.theme.soft,
  "--m-mid": cover.theme.mid,
  "--m-strong": cover.theme.strong,
  "--m-ink": cover.theme.ink,
} as CSSProperties

export default function ResetPassword() {
  const { user, loading, updatePassword } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    if (password.length < 6) return setError("Password needs at least 6 characters.")
    if (password !== confirm) return setError("The two passwords don't match.")
    setBusy(true)
    const res = await updatePassword(password)
    setBusy(false)
    if (res.error) setError(res.error)
    else {
      setDone(true)
      window.setTimeout(() => navigate("/", { replace: true }), 1500)
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-background p-ds-md" style={vars} data-oid="a1dc9ae459" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="*">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,var(--m-mid),transparent_45%),radial-gradient(circle_at_0%_100%,var(--m-soft),transparent_50%)] opacity-70" data-oid="d5f1a682b2" />
      <section className="relative w-full max-w-[460px] rounded-xl border border-border bg-card/95 p-ds-xl shadow-lg backdrop-blur" data-oid="619e3508db" data-oid-text-editable="false">
        <Flower2 aria-hidden="true" className="pointer-events-none absolute -right-ds-md -top-ds-md h-14 w-14 rotate-12 fill-primary/50 text-[var(--m-strong)]" data-oid="b8d6da75ea" />
        <div className="flex items-center gap-ds-sm" data-oid="8997d02e9b">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--m-strong)] text-primary-foreground shadow-md" data-oid="ba90c37dff">
            <Heart className="h-5 w-5 fill-current" data-oid="de16fb8644" />
          </span>
          <p className="type-heading text-foreground" data-oid="8d954ddf9c">Sweet 2027</p>
        </div>
        <h1 className="type-heading mt-ds-lg text-[32px] text-card-foreground" data-oid="b0f5523e69">Choose a new password</h1>

        {loading ? (
          <p className="type-caption mt-ds-md text-muted-foreground" data-oid="0dda7b9652">Checking your reset link…</p>
        ) : !user ? (
          <>
            <p className="type-caption mt-ds-md rounded-lg bg-warning p-ds-sm text-warning-foreground" data-oid="9a34b174b0">
              This reset link has expired or was already used. Please request a new one.
            </p>
            <Link to="/auth" className="ds-button ds-button-primary mt-ds-lg inline-flex w-full items-center justify-center" data-oid="9385d48553">
              Back to log in
            </Link>
          </>
        ) : done ? (
          <p role="status" className="type-caption mt-ds-md rounded-lg bg-accent p-ds-sm text-accent-foreground" data-oid="2bda750ff1">
            Password updated! Opening your planner…
          </p>
        ) : (
          <form onSubmit={submit} className="mt-ds-lg flex flex-col gap-ds-md" data-oid="fa1f701535" data-oid-text-editable="false" data-oid-text-source="element:div|element:div|expression:a3bda347d4f1|element:button">
            <div className="ds-field" data-oid="11a3fa585f">
              <label htmlFor="rp-password" className="ds-field-label" data-oid="74bf88f995">New password</label>
              <div className="relative" data-oid="80e98f07ce">
                <Lock className="pointer-events-none absolute left-ds-sm top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" data-oid="6ced9d0fca" />
                <input id="rp-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" autoComplete="new-password" className="ds-input w-full pl-ds-xl" data-oid="7752b4233a" />
              </div>
            </div>
            <div className="ds-field" data-oid="60d85fa965">
              <label htmlFor="rp-confirm" className="ds-field-label" data-oid="e0a63369ab">Confirm new password</label>
              <div className="relative" data-oid="a0d6ef2ddd">
                <Lock className="pointer-events-none absolute left-ds-sm top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" data-oid="7c52ae041a" />
                <input id="rp-confirm" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Type it again" autoComplete="new-password" className="ds-input w-full pl-ds-xl" data-oid="e7b1aa6bc6" />
              </div>
            </div>
            {error && <p role="alert" className="type-caption rounded-lg bg-destructive/10 p-ds-sm text-destructive" data-oid="8a5491ea5c">{error}</p>}
            <button type="submit" disabled={busy} className="ds-button ds-button-primary inline-flex items-center justify-center gap-ds-xs disabled:opacity-50" data-oid="34519eb07b" data-oid-text-editable="false">
              <Sparkles className="h-4 w-4" data-oid="49b789abfa" />
              {busy ? "Saving…" : "Save new password"}
            </button>
          </form>
        )}
      </section>
    </main>
  )
}
