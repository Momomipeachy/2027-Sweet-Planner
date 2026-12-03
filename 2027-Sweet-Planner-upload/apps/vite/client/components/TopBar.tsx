import { Cloud, CloudOff, Heart, LogOut, RefreshCw } from "lucide-react"
import { avatarUrl, displayName, useAuth } from "../lib/auth"
import { usePlanner } from "../lib/planner"
import { MONTHS } from "../lib/calendar2027"

type Props = { month: number; onSelect: (m: number) => void }

export function TopBar({ month, onSelect }: Props) {
  const { user, signOut } = useAuth()
  const { syncState } = usePlanner()
  const avatar = avatarUrl(user)
  return (
    <header className="flex flex-col gap-ds-md xl:flex-row xl:items-center xl:justify-between" data-oid="453034104a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex items-center gap-ds-sm" data-oid="efdf6a8714">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--m-strong)] text-primary-foreground shadow-md" data-oid="37f594e80e">
          <Heart className="h-5 w-5 fill-current" data-oid="55a3e6a12b" />
        </span>
        <div data-oid="211a13976b">
          <h1 className="type-heading text-[28px] text-foreground" data-oid="6a6118162b">Sweet 2027</h1>
          <p className="type-caption text-muted-foreground" data-oid="308ebb983a">Singapore journal · to-do · schedule planner</p>
        </div>
      </div>

      <nav aria-label="Months" className="-mx-ds-md overflow-x-auto px-ds-md" data-oid="8a97952cc6">
        <div role="tablist" className="flex w-max gap-ds-xs rounded-full bg-background/70 p-ds-xs shadow-sm backdrop-blur" data-oid="64aad9ebdd">
          {MONTHS.map((m, index) => (
            <button
              key={m.name}
              type="button"
              role="tab"
              aria-selected={month === index}
              onClick={() => onSelect(index)}
              className="type-label flex items-center gap-ds-xs rounded-full px-ds-sm py-ds-xs text-muted-foreground transition hover:bg-[var(--m-soft)] hover:text-foreground aria-selected:bg-[var(--m-strong)] aria-selected:text-primary-foreground" data-oid="0120224104" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:246c2c85d7fc"
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: m.theme.mid }} data-oid="f6f8f18452" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-style-dynamic="background" />
              {m.short}
            </button>
          ))}
        </div>
      </nav>

      <div className="flex items-center gap-ds-sm" data-oid="d3cd99cf46">
        <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-[var(--m-soft)] type-label text-[var(--m-ink)]" data-oid="8cc5abe151">
          {avatar ? <img src={avatar} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} data-oid="9c2cbf064f" /> : displayName(user).charAt(0).toUpperCase()}
        </span>
        <div className="flex flex-col" data-oid="0f4377a706">
          <span className="type-label text-card-foreground" data-oid="169b757af9">{displayName(user)}</span>
          <span data-state={syncState} className="type-caption inline-flex items-center gap-ds-xs text-muted-foreground data-[state=error]:text-destructive" data-oid="4bb5dbbc26" data-oid-text-editable="false" data-oid-text-source="expression:f11d470f5145|expression:99549a1512be">
            {syncState === "error" ? <CloudOff className="h-3.5 w-3.5" data-oid="ab7c552d40" /> : syncState === "saving" ? <RefreshCw className="h-3.5 w-3.5 animate-spin" data-oid="2076fc5a83" /> : <Cloud className="h-3.5 w-3.5" data-oid="2b4e61e256" />}
            {syncState === "local" ? "Saved on this device" : syncState === "saving" ? "Saving…" : syncState === "conflict" ? "Sync conflict — download backup" : syncState === "error" ? "Couldn't save — retrying" : "Saved to your account"}
          </span>
        </div>
        <button type="button" disabled={syncState === "saving" || syncState === "error" || syncState === "conflict"} onClick={() => void signOut()} className="ds-button ds-button-secondary inline-flex items-center gap-ds-xs" data-oid="9ec8570b06" data-oid-text-editable="false">
          <LogOut className="h-4 w-4" data-oid="d914e005cc" />
          {user ? "Sign out" : "Exit"}
        </button>
      </div>
    </header>
  )
}
