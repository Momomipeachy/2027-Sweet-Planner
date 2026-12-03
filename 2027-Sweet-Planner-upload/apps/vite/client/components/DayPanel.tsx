import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { CalendarClock, CheckSquare, NotebookPen, Plus, Trash2, X } from "lucide-react"
import { formatLong, tagsFor } from "../lib/calendar2027"
import { uid, type DayEntry } from "../lib/planner"

type Tab = "schedule" | "todo" | "journal"
type Props = { dateKey: string; entry: DayEntry; update: (key: string, fn: (e: DayEntry) => DayEntry) => void }

const MOODS = ["Happy", "Calm", "Excited", "Grateful", "Tired"]

export function DayPanel({ dateKey, entry, update }: Props) {
  const [tab, setTab] = useState<Tab>("schedule")
  const [time, setTime] = useState("09:00")
  const [title, setTitle] = useState("")
  const [todo, setTodo] = useState("")
  const tags = tagsFor(dateKey)
  const schedule = [...entry.schedule].sort((a, b) => a.time.localeCompare(b.time))
  const doneCount = entry.todos.filter((t) => t.done).length
  const words = entry.journal.trim() ? entry.journal.trim().split(/\s+/).length : 0

  const addEvent = () => {
    if (!title.trim()) return
    update(dateKey, (e) => ({ ...e, schedule: [...e.schedule, { id: uid(), time, title: title.trim() }] }))
    setTitle("")
  }
  const addTodo = () => {
    if (!todo.trim()) return
    update(dateKey, (e) => ({ ...e, todos: [...e.todos, { id: uid(), text: todo.trim(), done: false }] }))
    setTodo("")
  }

  return (
    <aside
      aria-label="Day planner"
      className="flex flex-col rounded-xl border border-border bg-card/95 p-ds-md shadow-lg backdrop-blur md:p-ds-lg lg:col-span-2 2xl:sticky 2xl:top-ds-lg 2xl:col-span-1 2xl:h-[calc(100vh-140px)] 2xl:min-h-[640px]" data-oid="c6e3d1c864" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false"
    >
      <p className="type-caption text-[var(--m-strong)] uppercase" data-oid="aaea3276b9">Your day</p>
      <h2 className="type-heading mt-ds-xs text-[30px] text-foreground" data-oid="b843bfb771">{formatLong(dateKey)}</h2>
      <Link to={`/day/${dateKey}`} className="type-label mt-ds-xs inline-flex w-fit items-center gap-ds-xs text-[var(--m-strong)] hover:underline" data-oid="166653669a">
        Open full day timeline
        <ArrowUpRight className="h-4 w-4" data-oid="15224c682f" />
      </Link>
      {tags.length > 0 && (
        <ul className="mt-ds-sm flex flex-wrap gap-ds-xs" data-oid="4aaeff2878">
          {tags.map((t, index) => (
            <li
              key={`${t.label}-${index}`}
              data-kind={t.kind}
              className="type-caption rounded-full border border-[var(--m-mid)] bg-background px-ds-sm py-ds-xs text-foreground data-[kind=ph]:border-transparent data-[kind=ph]:bg-[var(--m-strong)] data-[kind=ph]:text-primary-foreground data-[kind=school]:bg-[var(--m-soft)]" data-oid="abf1123220" data-oid-shared="true" data-oid-instance-targetable="true"
            >
              {t.label}
            </li>
          ))}
        </ul>
      )}

      <div className="ds-tabs mt-ds-lg flex min-h-0 flex-1" data-oid="9f2becd6e1" data-oid-text-editable="false" data-oid-text-source="element:div|expression:a43b4d52a781|expression:59b84ce967d1|expression:b7b18294236f">
        <div role="tablist" className="ds-tab-list gap-ds-lg" data-oid="a7ae9c8c9a">
          <button type="button" role="tab" aria-selected={tab === "schedule"} onClick={() => setTab("schedule")} className="ds-tab inline-flex items-center gap-ds-xs" data-oid="62cff0d637">
            <CalendarClock className="h-4 w-4" data-oid="92d3f4feb4" />
            Schedule
          </button>
          <button type="button" role="tab" aria-selected={tab === "todo"} onClick={() => setTab("todo")} className="ds-tab inline-flex items-center gap-ds-xs" data-oid="219e83ff08">
            <CheckSquare className="h-4 w-4" data-oid="c16c6f74af" />
            To-do
          </button>
          <button type="button" role="tab" aria-selected={tab === "journal"} onClick={() => setTab("journal")} className="ds-tab inline-flex items-center gap-ds-xs" data-oid="bc7b296704">
            <NotebookPen className="h-4 w-4" data-oid="af529fe741" />
            Journal
          </button>
        </div>

        {tab === "schedule" && (
          <div role="tabpanel" className="ds-tab-panel flex min-h-0 flex-1 flex-col gap-ds-md pt-ds-sm" data-oid="76ef1b5e7e" data-oid-text-editable="false" data-oid-text-source="element:form|expression:55693c4327d9">
            <form
              className="flex flex-wrap gap-ds-sm"
              onSubmit={(e) => {
                e.preventDefault()
                addEvent()
              }} data-oid="586ca0d933"
            >
              <label className="sr-only" htmlFor="ev-time" data-oid="4e7c3b1486">Time</label>
              <input id="ev-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="ds-input w-[120px]" data-oid="07609ef2de" />
              <label className="sr-only" htmlFor="ev-title" data-oid="ca39ad109a">Event</label>
              <input id="ev-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add a plan…" className="ds-input min-w-0 flex-1" data-oid="4a1c9b680b" />
              <button type="submit" className="ds-button ds-button-primary" aria-label="Add plan" data-oid="efc577f46c">
                <Plus className="h-4 w-4" data-oid="c04c71a2b0" />
                Add
              </button>
            </form>
            {schedule.length === 0 ? (
              <p className="type-body rounded-lg bg-[var(--m-soft)] p-ds-md text-muted-foreground" data-oid="9030bedbdb">Nothing scheduled yet. Pencil in a coffee date, a class or a me-time block.</p>
            ) : (
              <ol className="flex flex-col gap-ds-sm overflow-y-auto" data-oid="f1a33522d9">
                {schedule.map((s, index) => (
                  <li key={s.id} className="flex items-center gap-ds-sm rounded-lg border border-border bg-background p-ds-sm" data-index={index} data-oid="a4dc8a9767" data-oid-shared="true" data-oid-instance-targetable="true">
                    <time className="type-label shrink-0 rounded-md bg-[var(--m-soft)] px-ds-sm py-ds-xs text-[var(--m-ink)]" data-oid="2e177fc10b" data-oid-shared="true" data-oid-instance-targetable="true">{s.time}</time>
                    <p className="type-body min-w-0 flex-1 text-foreground" data-oid="8a025944a4" data-oid-shared="true" data-oid-instance-targetable="true">{s.title}</p>
                    <button
                      type="button"
                      aria-label={`Remove ${s.title}`}
                      onClick={() => update(dateKey, (e) => ({ ...e, schedule: e.schedule.filter((x) => x.id !== s.id) }))}
                      className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive" data-oid="5b8eba979a" data-oid-shared="true" data-oid-instance-targetable="true"
                    >
                      <Trash2 className="h-4 w-4" data-oid="1e77e4cca3" data-oid-shared="true" data-oid-instance-targetable="true" />
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}

        {tab === "todo" && (
          <div role="tabpanel" className="ds-tab-panel flex min-h-0 flex-1 flex-col gap-ds-md pt-ds-sm" data-oid="716e24704b" data-oid-text-editable="false" data-oid-text-source="element:form|expression:1730d62c8109|expression:304f0e4d5984">
            <form
              className="flex gap-ds-sm"
              onSubmit={(e) => {
                e.preventDefault()
                addTodo()
              }} data-oid="9e6bbe3658"
            >
              <label className="sr-only" htmlFor="todo-text" data-oid="bcd8f44c99">New task</label>
              <input id="todo-text" value={todo} onChange={(e) => setTodo(e.target.value)} placeholder="Add a task…" className="ds-input min-w-0 flex-1" data-oid="246ae38f66" />
              <button type="submit" className="ds-button ds-button-primary" aria-label="Add task" data-oid="3706bc3ffd">
                <Plus className="h-4 w-4" data-oid="6023796fb6" />
                Add
              </button>
            </form>
            {entry.todos.length > 0 && (
              <div className="flex items-center gap-ds-sm" data-oid="98103cfc4f">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted" data-oid="5a67411ef5">
                  <div className="h-full rounded-full bg-[var(--m-strong)] transition-all" style={{ width: `${(doneCount / entry.todos.length) * 100}%` }} data-oid="f5d0e070b1" data-oid-style-dynamic="width" />
                </div>
                <p className="type-caption text-muted-foreground" data-oid="99ceac4a67" data-oid-text-editable="false" data-oid-text-source="expression:3ec2add513bb|text|expression:d6a5034873b2|text">{doneCount}/{entry.todos.length} done</p>
              </div>
            )}
            {entry.todos.length === 0 ? (
              <p className="type-body rounded-lg bg-[var(--m-soft)] p-ds-md text-muted-foreground" data-oid="c4340efad2">A clean slate! Add the little things you want to tick off today.</p>
            ) : (
              <ul className="flex flex-col gap-ds-sm overflow-y-auto" data-oid="d66a12d135">
                {entry.todos.map((t, index) => (
                  <li key={t.id} className="flex items-center gap-ds-sm rounded-lg border border-border bg-background p-ds-sm" data-index={index} data-oid="21cdd501be" data-oid-shared="true" data-oid-instance-targetable="true">
                    <input
                      id={`todo-${t.id}`}
                      type="checkbox"
                      checked={t.done}
                      onChange={() => update(dateKey, (e) => ({ ...e, todos: e.todos.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)) }))}
                      className="h-5 w-5 shrink-0 cursor-pointer accent-[var(--m-strong)]" data-oid="d72a4c80c4" data-oid-shared="true" data-oid-instance-targetable="true"
                    />
                    <label htmlFor={`todo-${t.id}`} data-done={t.done} className="type-body min-w-0 flex-1 cursor-pointer text-foreground data-[done=true]:text-muted-foreground data-[done=true]:line-through" data-oid="0182cf3c0d" data-oid-shared="true" data-oid-instance-targetable="true">
                      {t.text}
                    </label>
                    <button
                      type="button"
                      aria-label={`Remove ${t.text}`}
                      onClick={() => update(dateKey, (e) => ({ ...e, todos: e.todos.filter((x) => x.id !== t.id) }))}
                      className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive" data-oid="65bc66bad2" data-oid-shared="true" data-oid-instance-targetable="true"
                    >
                      <X className="h-4 w-4" data-oid="3d2d5155a9" data-oid-shared="true" data-oid-instance-targetable="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {tab === "journal" && (
          <div role="tabpanel" className="ds-tab-panel flex min-h-0 flex-1 flex-col gap-ds-md pt-ds-sm" data-oid="21ceacdaae">
            <fieldset className="ds-radio-group flex-row flex-wrap gap-ds-md" data-oid="3b7ee9211e" data-oid-text-editable="false" data-oid-text-source="element:legend|expression:31a320db39e2">
              <legend className="type-label mb-ds-xs text-foreground" data-oid="2ef2e1f10a">Today I feel…</legend>
              {MOODS.map((m) => (
                <label key={m} className="ds-radio" data-oid="cf1ccc896b" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:input|expression:6b0d31c0d563">
                  <input
                    type="radio"
                    name={`mood-${dateKey}`}
                    checked={entry.mood === m}
                    onChange={() => update(dateKey, (e) => ({ ...e, mood: m }))} data-oid="53871db9c4" data-oid-shared="true" data-oid-instance-targetable="true"
                  />
                  {m}
                </label>
              ))}
            </fieldset>
            <div className="ds-field flex-1" data-oid="a48ccc1a7e">
              <label htmlFor="journal" className="ds-field-label" data-oid="1683de2fb2">Dear diary</label>
              <textarea
                id="journal"
                value={entry.journal}
                onChange={(ev) => update(dateKey, (e) => ({ ...e, journal: ev.target.value }))}
                placeholder="What made you smile today?"
                className="ds-input min-h-[220px] flex-1 resize-none bg-[var(--m-soft)]/50 leading-8" data-oid="1218219ea1"
              />
            </div>
            <p className="type-caption text-muted-foreground" data-oid="6403cfbe70" data-oid-text-editable="false" data-oid-text-source="expression:efb893611e6f|text">{words} words · saved on this device</p>
          </div>
        )}
      </div>
    </aside>
  )
}
