import { useNavigate } from "react-router-dom"
import { BookHeart, CalendarClock, CheckSquare } from "lucide-react"
import { dateKey, daysInMonth, firstWeekday, monthHighlights, tagsFor, type MonthInfo } from "../lib/calendar2027"
import type { DayEntry } from "../lib/planner"

type Props = {
  month: MonthInfo
  selected: string
  onSelect: (key: string) => void
  getEntry: (key: string) => DayEntry
}

const todayKey = (() => {
  const t = new Date()
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`
})()

export function MonthGrid({ month, selected, onSelect, getEntry }: Props) {
  const lead = firstWeekday(month.index)
  const total = daysInMonth(month.index)
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]
  while (cells.length % 7 !== 0) cells.push(null)
  const highlights = monthHighlights(month.index)
  const navigate = useNavigate()

  return (
    <section aria-label={`${month.name} calendar`} className="flex flex-col gap-ds-lg" data-oid="9b0d7f8698" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="rounded-xl border border-border bg-card/90 p-ds-md shadow-sm backdrop-blur md:p-ds-lg" data-oid="ef49bad387">
        <div className="flex flex-wrap items-end justify-between gap-ds-sm" data-oid="4f75aeb8d1">
          <h2 className="type-display text-[44px] text-foreground md:text-[56px]" data-oid="d275105b7b" data-oid-text-editable="false" data-oid-text-source="expression:dfae2402ba18|element:span">
            {month.name} <span className="text-[var(--m-strong)]" data-oid="8908ca86ce">2027</span>
          </h2>
          <ul className="flex flex-wrap gap-ds-sm" data-oid="e970694c26">
            <li className="type-caption flex items-center gap-ds-xs text-muted-foreground" data-oid="82fcb2da23">
              <span className="h-3 w-3 rounded-full bg-[var(--m-strong)]" data-oid="2165b3b59b" />
              Public holiday
            </li>
            <li className="type-caption flex items-center gap-ds-xs text-muted-foreground" data-oid="f2f65411ff">
              <span className="h-3 w-3 rounded-full bg-[var(--m-mid)]" data-oid="7196d7dfb0" />
              School holiday
            </li>
            <li className="type-caption flex items-center gap-ds-xs text-muted-foreground" data-oid="2f6e7f1c38">
              <span className="h-3 w-3 rounded-full border-2 border-[var(--m-strong)]" data-oid="59996d8b8c" />
              Festive & observance
            </li>
          </ul>
        </div>

        <div className="mt-ds-lg grid grid-cols-7 gap-ds-xs md:gap-ds-sm" data-oid="11f206cd6b" data-oid-text-editable="false" data-oid-text-source="element:span|element:span|element:span|element:span|element:span|element:span|element:span|expression:8bd6cfae7cab">
          <span className="type-label py-ds-xs text-center text-[var(--m-strong)]" data-oid="7a7278ceee">Sun</span>
          <span className="type-label py-ds-xs text-center text-muted-foreground" data-oid="47509bcdf2">Mon</span>
          <span className="type-label py-ds-xs text-center text-muted-foreground" data-oid="e159845be9">Tue</span>
          <span className="type-label py-ds-xs text-center text-muted-foreground" data-oid="979ebcf5eb">Wed</span>
          <span className="type-label py-ds-xs text-center text-muted-foreground" data-oid="a54f2c5375">Thu</span>
          <span className="type-label py-ds-xs text-center text-muted-foreground" data-oid="76ae4f6c49">Fri</span>
          <span className="type-label py-ds-xs text-center text-muted-foreground" data-oid="6035745120">Sat</span>

          {cells.map((day, index) => {
            if (day === null) return <div key={`blank-${index}`} aria-hidden="true" className="min-h-[64px] rounded-lg md:min-h-[104px]" data-oid="682ccd22e7" data-oid-shared="true" />
            const key = dateKey(month.index, day)
            const tags = tagsFor(key)
            const ph = tags.find((t) => t.kind === "ph")
            const fest = tags.find((t) => t.kind === "festive")
            const school = tags.some((t) => t.kind === "school")
            const entry = getEntry(key)
            const openTodos = entry.todos.filter((t) => !t.done).length
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  onSelect(key)
                  navigate(`/day/${key}`)
                }}
                data-selected={selected === key}
                data-ph={Boolean(ph)}
                data-sunday={index % 7 === 0}
                aria-current={todayKey === key ? "date" : undefined}
                aria-label={`${day} ${month.name}${tags.length ? `, ${tags.map((t) => t.label).join(", ")}` : ""}`}
                className="group relative flex min-h-[64px] flex-col items-start gap-ds-xs overflow-hidden rounded-lg border border-border bg-background p-ds-xs text-left transition hover:-translate-y-0.5 hover:border-[var(--m-mid)] hover:shadow-md data-[ph=true]:bg-[var(--m-soft)] data-[selected=true]:border-[var(--m-strong)] data-[selected=true]:shadow-lg data-[selected=true]:ring-2 data-[selected=true]:ring-[var(--m-mid)] md:min-h-[104px] md:p-ds-sm" data-oid="db0bb25296" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:912204815fbc|element:span|expression:648fd163e621|expression:866af33a4913|element:span"
              >
                {school && <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-[var(--m-mid)]" data-oid="00717a7bee" data-oid-shared="true" />}
                <span
                  data-ph={Boolean(ph)}
                  data-sunday={index % 7 === 0}
                  className="type-label grid h-7 w-7 place-items-center rounded-full text-foreground group-aria-[current=date]:ring-2 group-aria-[current=date]:ring-[var(--m-strong)] data-[ph=true]:bg-[var(--m-strong)] data-[ph=true]:text-primary-foreground data-[sunday=true]:text-[var(--m-strong)] data-[ph=true]:data-[sunday=true]:text-primary-foreground" data-oid="2fc7260475" data-oid-shared="true"
                >
                  {day}
                </span>
                {ph && <span className="type-caption hidden w-full truncate font-medium text-[var(--m-ink)] md:block" data-oid="d30425c1bc" data-oid-shared="true">{ph.label}</span>}
                {fest && (
                  <span className="type-caption hidden w-full truncate rounded-full border border-[var(--m-mid)] px-ds-xs text-muted-foreground md:block" data-oid="ef93b6def4" data-oid-shared="true">
                    {fest.label}
                  </span>
                )}
                <span className="mt-auto flex items-center gap-1 text-[var(--m-strong)]" data-oid="0601de47fd" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:018e12a3aa19|expression:0bda07160dfc|expression:e554fc21b46c">
                  {entry.schedule.length > 0 && <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" data-oid="88fa766779" data-oid-shared="true" />}
                  {openTodos > 0 && <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" data-oid="7d7898d67d" data-oid-shared="true" />}
                  {entry.journal.trim() && <BookHeart className="h-3.5 w-3.5" aria-hidden="true" data-oid="384ac1cba5" data-oid-shared="true" />}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card/90 p-ds-md shadow-sm backdrop-blur md:p-ds-lg" data-oid="69f669009a" data-oid-text-editable="false" data-oid-text-source="element:h3|element:p|expression:2f0236102459">
        <h3 className="type-heading text-foreground" data-oid="0620db2d46">Holidays & happenings</h3>
        <p className="type-caption mt-ds-xs text-muted-foreground" data-oid="7e3351019d">Singapore public holidays, festive dates and MOE school breaks this month.</p>
        {highlights.length === 0 ? (
          <p className="type-body mt-ds-md text-muted-foreground" data-oid="4006f2c294">A quiet month — perfect for your own plans.</p>
        ) : (
          <ul className="mt-ds-md grid gap-ds-sm md:grid-cols-2" data-oid="d08de8d875">
            {highlights.map((h, index) => (
              <li key={`${h.key}-${index}`} data-oid="d216ee204f" data-oid-shared="true" data-oid-instance-targetable="true">
                <button
                  type="button"
                  onClick={() => onSelect(h.key)}
                  className="flex w-full items-center gap-ds-sm rounded-lg bg-background p-ds-sm text-left transition hover:bg-[var(--m-soft)]" data-oid="514f971085" data-oid-shared="true" data-oid-instance-targetable="true"
                >
                  <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-md bg-[var(--m-soft)] text-[var(--m-ink)]" data-oid="9d6910b1cc" data-oid-shared="true" data-oid-instance-targetable="true">
                    <span className="type-label leading-none" data-oid="78cdc7fae1" data-oid-shared="true" data-oid-instance-targetable="true">{h.day}</span>
                    <span className="type-caption leading-none" data-oid="8c7ba59aa0" data-oid-shared="true" data-oid-instance-targetable="true">{h.weekday}</span>
                  </span>
                  <span className="flex min-w-0 flex-col" data-oid="1a8a24eaf1" data-oid-shared="true" data-oid-instance-targetable="true">
                    {h.tags.map((t, ti) => (
                      <span key={ti} className="type-label truncate text-foreground" data-oid="9f222970fc" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:d75e9a4a124f|element:span">
                        {t.label}
                        <span className="type-caption ml-ds-xs text-muted-foreground" data-oid="5974cee811" data-oid-shared="true" data-oid-instance-targetable="true">
                          {t.kind === "ph" ? "Public holiday" : t.kind === "school" ? "School" : "Festive"}
                        </span>
                      </span>
                    ))}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
