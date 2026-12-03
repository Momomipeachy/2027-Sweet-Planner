import { Heart } from "lucide-react"
import { MONTHS } from "../lib/calendar2027"

type Props = { month: number; onSelect: (m: number) => void }

export function TopBar({ month, onSelect }: Props) {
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
    </header>
  )
}
