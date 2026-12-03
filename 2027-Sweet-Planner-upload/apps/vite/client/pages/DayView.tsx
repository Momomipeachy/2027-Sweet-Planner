import { useRef, useState, type CSSProperties } from "react"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, CalendarClock, CheckSquare, ChevronLeft, ChevronRight, Clock, NotebookPen, Plus, Trash2 } from "lucide-react"
import { MONTHS, YEAR, formatLong, pad, tagsFor } from "../lib/calendar2027"
import { uid, usePlanner, type ScheduleItem } from "../lib/planner"

const DEFAULT_START = 6
const DEFAULT_END = 23

const toLabel = (t: string) => {
  const [h, m] = t.split(":").map(Number)
  const suffix = h >= 12 ? "pm" : "am"
  const hr = h % 12 === 0 ? 12 : h % 12
  return `${hr}:${pad(m)} ${suffix}`
}

const hourLabel = (h: number) => `${h % 12 === 0 ? 12 : h % 12} ${h >= 12 ? "pm" : "am"}`

const shiftKey = (key: string, delta: number) => {
  const [y, m, d] = key.split("-").map(Number)
  const date = new Date(y, m - 1, d + delta)
  if (date.getFullYear() !== YEAR) return null
  return `${YEAR}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

const durationLabel = (s: ScheduleItem) => {
  if (!s.end) return null
  const [h1, m1] = s.time.split(":").map(Number)
  const [h2, m2] = s.end.split(":").map(Number)
  const mins = h2 * 60 + m2 - (h1 * 60 + m1)
  if (mins <= 0) return null
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h ? `${h}h` : ""}${h && m ? " " : ""}${m ? `${m}m` : ""}`
}

export default function DayView() {
  const { date = "" } = useParams()
  const navigate = useNavigate()
  const { get, update } = usePlanner()
  const [start, setStart] = useState("09:00")
  const [end, setEnd] = useState("10:00")
  const [title, setTitle] = useState("")
  const [note, setNote] = useState("")
  const titleRef = useRef<HTMLInputElement>(null)

  const match = /^2027-(\d{2})-(\d{2})$/.exec(date)
  const monthIndex = match ? Number(match[1]) - 1 : -1
  const valid = match && monthIndex >= 0 && monthIndex < 12 && Number(match[2]) >= 1 && Number(match[2]) <= new Date(YEAR, monthIndex + 1, 0).getDate()
  if (!valid) return <Navigate to="/" replace />

  const info = MONTHS[monthIndex]
  const vars = {
    "--m-soft": info.theme.soft,
    "--m-mid": info.theme.mid,
    "--m-strong": info.theme.strong,
    "--m-ink": info.theme.ink,
  } as CSSProperties

  const entry = get(date)
  const tags = tagsFor(date)
  const schedule = [...entry.schedule].sort((a, b) => a.time.localeCompare(b.time))
  const eventHours = schedule.map((s) => Number(s.time.split(":")[0]))
  const firstHour = Math.min(DEFAULT_START, ...eventHours)
  const lastHour = Math.max(DEFAULT_END, ...eventHours)
  const hours = Array.from({ length: lastHour - firstHour + 1 }, (_, i) => firstHour + i)
  const prev = shiftKey(date, -1)
  const next = shiftKey(date, 1)
  const openTodos = entry.todos.filter((t) => !t.done).length
  const nowKey = (() => {
    const t = new Date()
    return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`
  })()
  const nowHour = nowKey === date ? new Date().getHours() : -1

  const pickHour = (h: number) => {
    setStart(`${pad(h)}:00`)
    setEnd(`${pad(Math.min(h + 1, 23))}:${h + 1 > 23 ? "59" : "00"}`)
    titleRef.current?.focus()
  }

  const addEvent = () => {
    if (!title.trim()) return
    const item: ScheduleItem = { id: uid(), time: start, title: title.trim() }
    if (end && end > start) item.end = end
    if (note.trim()) item.note = note.trim()
    update(date, (e) => ({ ...e, schedule: [...e.schedule, item] }))
    setTitle("")
    setNote("")
  }

  const removeEvent = (id: string) => update(date, (e) => ({ ...e, schedule: e.schedule.filter((s) => s.id !== id) }))

  return (
    <main className="relative min-h-screen overflow-hidden bg-background" style={vars} data-oid="0f0e52d064" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="*">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,var(--m-mid),transparent_45%),radial-gradient(circle_at_0%_100%,var(--m-soft),transparent_50%)] opacity-70" data-oid="4bbeb8588f" />
      <div className="relative mx-auto flex max-w-[1500px] flex-col gap-ds-lg p-ds-md md:p-ds-xl" data-oid="c2a1c5d070">
        <header className="flex flex-wrap items-center justify-between gap-ds-md" data-oid="a19f648bb6">
          <Link to={`/?date=${date}`} className="ds-button ds-button-secondary inline-flex items-center gap-ds-xs" data-oid="d533a6336e" data-oid-text-editable="false">
            <ArrowLeft className="h-4 w-4" data-oid="e4e5855679" />
            Back to {info.name}
          </Link>
          <div className="flex items-center gap-ds-sm" data-oid="c38db99557">
            <button type="button" disabled={!prev} onClick={() => prev && navigate(`/day/${prev}`)} className="ds-button ds-button-secondary inline-flex items-center gap-ds-xs disabled:opacity-40" data-oid="9bf2b2b9b1">
              <ChevronLeft className="h-4 w-4" data-oid="f7671daef7" />
              Previous day
            </button>
            <button type="button" disabled={!next} onClick={() => next && navigate(`/day/${next}`)} className="ds-button ds-button-secondary inline-flex items-center gap-ds-xs disabled:opacity-40" data-oid="2c1d1f14d3">
              Next day
              <ChevronRight className="h-4 w-4" data-oid="2d17ee8efa" />
            </button>
          </div>
        </header>

        <div className="grid items-start gap-ds-lg lg:grid-cols-[400px_minmax(0,1fr)]" data-oid="93100664d3">
          <div className="flex flex-col gap-ds-lg lg:sticky lg:top-ds-lg" data-oid="fc02a1c12a">
            <section className="overflow-hidden rounded-xl border border-border bg-card/95 shadow-lg backdrop-blur" data-oid="202ba49a82">
              <div className="relative h-[220px] bg-[var(--m-soft)]" data-oid="af8812c447">
                {info.portrait && (
                  <img src={info.portrait} alt={`${info.name} character`} className="h-full w-full object-cover object-top" onError={(event) => { event.currentTarget.hidden = true }} data-oid="0e85a9f773" />
                )}
              </div>
              <div className="p-ds-lg" data-oid="146cef9568" data-oid-text-editable="false" data-oid-text-source="element:p|element:h1|expression:09304a48e3e0|element:div">
                <p className="type-caption uppercase text-[var(--m-strong)]" data-oid="a4627d6ac2" data-oid-text-editable="false" data-oid-text-source="text|expression:21a2d615dc0e">Day schedule · {info.paletteName}</p>
                <h1 className="type-display mt-ds-xs text-[40px] text-card-foreground" data-oid="baff3fd4ff">{formatLong(date)}</h1>
                {tags.length > 0 && (
                  <ul className="mt-ds-md flex flex-wrap gap-ds-xs" data-oid="54f8f65e6e">
                    {tags.map((t, index) => (
                      <li key={`${t.label}-${index}`} data-kind={t.kind} className="type-caption rounded-full border border-[var(--m-mid)] bg-background px-ds-sm py-ds-xs text-card-foreground data-[kind=ph]:border-transparent data-[kind=ph]:bg-[var(--m-strong)] data-[kind=ph]:text-primary-foreground data-[kind=school]:bg-[var(--m-soft)]" data-oid="16b859ab9f" data-oid-shared="true" data-oid-instance-targetable="true">
                        {t.label}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-ds-lg grid grid-cols-3 gap-ds-sm" data-oid="98149b9a86">
                  <div className="rounded-lg bg-[var(--m-soft)] p-ds-sm text-[var(--m-ink)]" data-oid="0e4854ee82">
                    <CalendarClock className="h-4 w-4" data-oid="d64f9efe42" />
                    <p className="type-heading mt-ds-xs" data-oid="51a8e05821">{schedule.length}</p>
                    <p className="type-caption" data-oid="a562bfc08a">Plans</p>
                  </div>
                  <div className="rounded-lg bg-[var(--m-soft)] p-ds-sm text-[var(--m-ink)]" data-oid="bc22fe41c2">
                    <CheckSquare className="h-4 w-4" data-oid="e085310cfa" />
                    <p className="type-heading mt-ds-xs" data-oid="d0cd7086dc">{openTodos}</p>
                    <p className="type-caption" data-oid="3d0b28f022">To-dos left</p>
                  </div>
                  <div className="rounded-lg bg-[var(--m-soft)] p-ds-sm text-[var(--m-ink)]" data-oid="429ec03175">
                    <NotebookPen className="h-4 w-4" data-oid="68486cbc7f" />
                    <p className="type-heading mt-ds-xs" data-oid="9495598ae4">{entry.journal.trim() ? "Yes" : "—"}</p>
                    <p className="type-caption" data-oid="f3213cdfd5">Journal</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-border bg-card/95 p-ds-lg shadow-lg backdrop-blur" data-oid="9565c048b6">
              <h2 className="type-heading text-card-foreground" data-oid="0f1c7bc1cf">Add to schedule</h2>
              <p className="type-caption mt-ds-xs text-muted-foreground" data-oid="bf91d3f482">Tip: click any hour on the timeline to pick that time.</p>
              <form
                className="mt-ds-md flex flex-col gap-ds-md"
                onSubmit={(e) => {
                  e.preventDefault()
                  addEvent()
                }} data-oid="0913d5cacf"
              >
                <div className="grid grid-cols-2 gap-ds-sm" data-oid="aa38ec57e9">
                  <div className="ds-field" data-oid="0effa2d4af">
                    <label htmlFor="dv-start" className="ds-field-label" data-oid="ca3e3da722">Start</label>
                    <input id="dv-start" type="time" value={start} onChange={(e) => setStart(e.target.value)} className="ds-input" data-oid="f3b79fa887" />
                  </div>
                  <div className="ds-field" data-oid="8cda1da2a6">
                    <label htmlFor="dv-end" className="ds-field-label" data-oid="f8356da65b">End</label>
                    <input id="dv-end" type="time" value={end} onChange={(e) => setEnd(e.target.value)} className="ds-input" data-oid="8b618328b0" />
                  </div>
                </div>
                <div className="ds-field" data-oid="002740d1e2">
                  <label htmlFor="dv-title" className="ds-field-label" data-oid="6423536303">What's happening?</label>
                  <input id="dv-title" ref={titleRef} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Coffee date, class, me-time…" className="ds-input" data-oid="10af1c51d9" />
                </div>
                <div className="ds-field" data-oid="cbe0f44b41">
                  <label htmlFor="dv-note" className="ds-field-label" data-oid="0a66f0b230">Note (optional)</label>
                  <input id="dv-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Place, people, reminders" className="ds-input" data-oid="c5f37b43c2" />
                </div>
                <button type="submit" disabled={!title.trim()} className="ds-button ds-button-primary inline-flex items-center justify-center gap-ds-xs disabled:opacity-50" data-oid="8b1b1ee9f7" data-oid-text-editable="false">
                  <Plus className="h-4 w-4" data-oid="78d78740d3" />
                  Add to {formatLong(date).split(",")[0]}
                </button>
              </form>
            </section>
          </div>

          <section aria-label="Timeline" className="rounded-xl border border-border bg-card/95 p-ds-md shadow-lg backdrop-blur md:p-ds-lg" data-oid="5f4a449eb5">
            <div className="flex flex-wrap items-end justify-between gap-ds-sm" data-oid="f4a540cd35">
              <h2 className="type-heading text-[28px] text-card-foreground" data-oid="c62591bf0a">All timings</h2>
              <p className="type-caption text-muted-foreground" data-oid="4283463a80">{schedule.length === 0 ? "Your day is wide open" : `${schedule.length} plan${schedule.length > 1 ? "s" : ""} today`}</p>
            </div>
            <ol className="mt-ds-md flex flex-col" data-oid="f9d03bc033">
              {hours.map((h, index) => {
                const items = schedule.filter((s) => Number(s.time.split(":")[0]) === h)
                return (
                  <li key={h} data-index={index} data-now={nowHour === h} className="group grid grid-cols-[72px_minmax(0,1fr)] gap-ds-md border-t border-border data-[now=true]:border-[var(--m-strong)]" data-oid="fb4eba192c" data-oid-shared="true" data-oid-instance-targetable="true">
                    <time className="type-caption pt-ds-sm text-right text-muted-foreground group-data-[now=true]:text-[var(--m-strong)]" data-oid="5c15e6c3fe" data-oid-shared="true" data-oid-instance-targetable="true">{hourLabel(h)}</time>
                    <div className="flex min-h-[64px] flex-col gap-ds-xs py-ds-xs" data-oid="722357e63c" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:2876333bb89a|element:button">
                      {items.map((s, i) => (
                        <article key={s.id} data-index={i} className="flex items-start gap-ds-sm rounded-lg border-l-4 border-[var(--m-strong)] bg-[var(--m-soft)] p-ds-sm" data-oid="8130c61de4" data-oid-shared="true">
                          <Clock className="mt-1 h-4 w-4 shrink-0 text-[var(--m-strong)]" data-oid="44ba8c1ce1" data-oid-shared="true" />
                          <div className="min-w-0 flex-1" data-oid="a22a41061b" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:p|element:h3|expression:0f5d1e5e9d4e">
                            <p className="type-label text-[var(--m-ink)]" data-oid="de63a56389" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:e95976629e7f|expression:26c9da547b65|expression:d32a030ad461">
                              {toLabel(s.time)}
                              {s.end ? ` – ${toLabel(s.end)}` : ""}
                              {durationLabel(s) ? ` · ${durationLabel(s)}` : ""}
                            </p>
                            <h3 className="type-body font-medium text-card-foreground" data-oid="1e6557030b" data-oid-shared="true">{s.title}</h3>
                            {s.note && <p className="type-caption text-muted-foreground" data-oid="399d63ffd3" data-oid-shared="true">{s.note}</p>}
                          </div>
                          <button type="button" onClick={() => removeEvent(s.id)} aria-label={`Delete ${s.title}`} className="rounded-full p-ds-xs text-muted-foreground transition hover:bg-background hover:text-destructive" data-oid="1428704f7a" data-oid-shared="true">
                            <Trash2 className="h-4 w-4" data-oid="fd038dd3ed" data-oid-shared="true" />
                          </button>
                        </article>
                      ))}
                      <button type="button" onClick={() => pickHour(h)} className="type-caption flex flex-1 items-center gap-ds-xs rounded-lg px-ds-sm py-ds-xs text-left text-muted-foreground opacity-0 transition hover:bg-[var(--m-soft)] hover:text-[var(--m-ink)] focus-visible:opacity-100 group-hover:opacity-100" data-oid="9cf2ebf1ce" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false">
                        <Plus className="h-3.5 w-3.5" data-oid="95fa9b484c" data-oid-shared="true" data-oid-instance-targetable="true" />
                        Plan something at {hourLabel(h)}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>
        </div>
      </div>
    </main>
  )
}
