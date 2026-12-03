import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useAuth } from "./auth"
import { supabase } from "./supabase"

const TABLE = "planner_data"

export type ScheduleItem = { id: string; time: string; title: string; end?: string; note?: string }
export type TodoItem = { id: string; text: string; done: boolean }
export type DayEntry = { schedule: ScheduleItem[]; todos: TodoItem[]; journal: string; mood: string }
export type PlannerSettings = Record<string, unknown>
type Days = Record<string, DayEntry>
type PlannerDoc = { version: 1; days: Days; settings: PlannerSettings }

export type SyncState = "local" | "loading" | "saved" | "saving" | "error" | "conflict"

const STORAGE_KEY = "sweet-2027-planner"
const SETTINGS_KEY = "sweet-2027-settings"
export const EMPTY_ENTRY: DayEntry = { schedule: [], todos: [], journal: "", mood: "" }

export const uid = () => Math.random().toString(36).slice(2, 10)

const SEED: Days = {
  "2027-01-01": {
    schedule: [{ id: "s1", time: "10:00", title: "Brunch with the girls at Tiong Bahru" }],
    todos: [
      { id: "t1", text: "Write 2027 vision board", done: true },
      { id: "t2", text: "Buy new washi tapes", done: false },
    ],
    journal: "New year, new planner! Watched the Marina Bay countdown fireworks and made three little wishes.",
    mood: "Excited",
  },
  "2027-01-04": {
    schedule: [{ id: "s2", time: "07:15", title: "First day of school — drop-off" }],
    todos: [{ id: "t3", text: "Label all the exercise books", done: false }],
    journal: "",
    mood: "",
  },
  "2027-02-05": {
    schedule: [{ id: "s3", time: "18:30", title: "Reunion dinner at Ah Ma's" }],
    todos: [
      { id: "t4", text: "Prepare ang baos", done: false },
      { id: "t5", text: "Buy mandarin oranges", done: false },
    ],
    journal: "",
    mood: "",
  },
}

/* ---------- local storage helpers ---------- */

function readJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

function normalize(raw: unknown): PlannerDoc {
  if (raw && typeof raw === "object" && "days" in (raw as object)) {
    const r = raw as Partial<PlannerDoc>
    return { version: 1, days: r.days ?? {}, settings: r.settings ?? {} }
  }
  return { version: 1, days: (raw as Days) ?? {}, settings: {} }
}

/* ---------- context ---------- */

type PlannerContextValue = {
  data: Days
  settings: PlannerSettings
  syncState: SyncState
  get: (key: string) => DayEntry
  update: (key: string, fn: (entry: DayEntry) => DayEntry) => void
  updateSettings: (patch: PlannerSettings) => void
}

const PlannerContext = createContext<PlannerContextValue | null>(null)

export function PlannerProvider({ children }: { children: ReactNode }) {
  const { user, configured, guest } = useAuth()
  return createElement(ScopedPlannerProvider, { key: user?.id ?? (guest ? "guest" : "signed-out"), userId: user?.id ?? null, localMode: !configured && guest, children })
}

function ScopedPlannerProvider({ children, userId, localMode }: { children: ReactNode; userId: string | null; localMode: boolean }) {

  const [doc, setDoc] = useState<PlannerDoc>(() => ({
    version: 1,
    days: localMode ? readJSON<Days>(STORAGE_KEY) ?? SEED : {},
    settings: localMode ? readJSON<PlannerSettings>(SETTINGS_KEY) ?? {} : {},
  }))
  const [syncState, setSyncState] = useState<SyncState>(userId ? "loading" : "local")
  const [loadError, setLoadError] = useState("")
  const [reloadTick, setReloadTick] = useState(0)

  const ready = useRef(localMode)
  const alive = useRef(true)
  const inFlight = useRef(false)
  const conflict = useRef(false)
  const dirty = useRef(false)
  const lastSynced = useRef<string | null>(null)
  const saveTimer = useRef<number | undefined>(undefined)
  const docRef = useRef(doc)
  docRef.current = doc

  const saveNow = useCallback(async () => {
    if (!supabase || !userId || !alive.current || !ready.current || !dirty.current || inFlight.current || conflict.current) return
    window.clearTimeout(saveTimer.current)
    inFlight.current = true
    dirty.current = false
    setSyncState("saving")
    const snapshot = docRef.current
    const previous = lastSynced.current
    const updated_at = new Date(Math.max(Date.now(), previous ? Date.parse(previous) + 1 : 0)).toISOString()
    try {
      const result = previous === null
        ? await supabase.from(TABLE).insert({ user_id: userId, data: snapshot, updated_at }).select("updated_at").single()
        : await supabase.from(TABLE).update({ data: snapshot, updated_at }).eq("user_id", userId).eq("updated_at", previous).select("updated_at").maybeSingle()
      if (!alive.current) return
      if (result.error?.code === "23505" || (!result.error && !result.data)) {
        conflict.current = true
        dirty.current = true
        setSyncState("conflict")
      } else if (result.error) {
        dirty.current = true
        setSyncState("error")
      } else {
        lastSynced.current = result.data?.updated_at ?? updated_at
        setSyncState(dirty.current ? "saving" : "saved")
      }
    } catch {
      if (alive.current) { dirty.current = true; setSyncState("error") }
    } finally {
      inFlight.current = false
      if (alive.current && dirty.current && !conflict.current) saveTimer.current = window.setTimeout(() => void saveNow(), 1500)
    }
  }, [userId])

  // Account changes remount this provider. Never import unowned browser data.
  useEffect(() => {
    alive.current = true
    let active = true
    if (supabase && userId) {
      ready.current = false
      setLoadError("")
      setSyncState("loading")
      const client = supabase
      void (async () => {
        try {
          const { data: row, error } = await client.from(TABLE).select("data, updated_at").eq("user_id", userId).maybeSingle()
          if (!active) return
          if (error) throw error
          const next: PlannerDoc = row ? normalize(row.data) : { version: 1, days: {}, settings: {} }
          lastSynced.current = row?.updated_at ?? null
          docRef.current = next
          setDoc(next)
          ready.current = true
          setSyncState("saved")
        } catch {
          if (active) { setLoadError("Could not load planner"); setSyncState("error") }
        }
      })()
    }
    return () => { active = false; alive.current = false; window.clearTimeout(saveTimer.current) }
  }, [userId, reloadTick])

  // Persist every change.
  useEffect(() => {
    if (localMode) {
      writeJSON(STORAGE_KEY, doc.days)
      writeJSON(SETTINGS_KEY, doc.settings)
      return
    }
    if (!userId || !ready.current || !dirty.current || conflict.current) return
    window.clearTimeout(saveTimer.current)
    setSyncState("saving")
    saveTimer.current = window.setTimeout(() => void saveNow(), 700)
  }, [doc, userId, localMode, saveNow])

  // Save before the tab is hidden; pick up changes from other devices when coming back.
  useEffect(() => {
    if (!supabase || !userId) return
    const client = supabase
    const onVisibility = async () => {
      if (document.visibilityState === "hidden") {
        void saveNow()
        return
      }
      if (!ready.current || dirty.current || inFlight.current || conflict.current) return
      const previous = lastSynced.current
      const { data: row } = await client.from(TABLE).select("data, updated_at").eq("user_id", userId).maybeSingle()
      if (alive.current && previous === lastSynced.current && row && row.updated_at && row.updated_at !== lastSynced.current && !dirty.current && !inFlight.current && !conflict.current) {
        lastSynced.current = row.updated_at
        const next = normalize(row.data)
        docRef.current = next
        setDoc(next)
      }
    }
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (dirty.current || inFlight.current) { event.preventDefault(); event.returnValue = "" }
    }
    window.addEventListener("beforeunload", beforeUnload)
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("pagehide", saveNow)
    return () => {
      window.removeEventListener("beforeunload", beforeUnload)
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("pagehide", saveNow)
    }
  }, [userId, saveNow])

  const get = useCallback((key: string) => doc.days[key] ?? EMPTY_ENTRY, [doc])

  const update = useCallback((key: string, fn: (entry: DayEntry) => DayEntry) => {
    if (!ready.current) return
    dirty.current = true
    if (userId && !conflict.current) setSyncState("saving")
    const prev = docRef.current
    const next = { ...prev, days: { ...prev.days, [key]: fn(prev.days[key] ?? EMPTY_ENTRY) } }
    docRef.current = next
    setDoc(next)
  }, [userId])

  const updateSettings = useCallback((patch: PlannerSettings) => {
    if (!ready.current) return
    dirty.current = true
    if (userId && !conflict.current) setSyncState("saving")
    const next = { ...docRef.current, settings: { ...docRef.current.settings, ...patch } }
    docRef.current = next
    setDoc(next)
  }, [userId])

  const value = useMemo(
    () => ({ data: doc.days, settings: doc.settings, syncState, get, update, updateSettings }),
    [doc, syncState, get, update, updateSettings],
  )

  if (userId && syncState === "loading") {
    return createElement(
      "main",
      { className: "grid min-h-screen place-items-center bg-background" },
      createElement("p", { className: "type-label text-muted-foreground" }, "Loading your planner…"),
    )
  }

  if (userId && loadError) {
    return createElement(
      "main",
      { className: "grid min-h-screen place-items-center bg-background p-ds-md" },
      createElement(
        "div",
        { className: "flex max-w-[420px] flex-col items-center gap-ds-md rounded-xl border border-border bg-card p-ds-xl text-center shadow-lg" },
        createElement("h1", { className: "type-heading text-card-foreground" }, "We couldn't reach your planner"),
        createElement("p", { className: "type-caption text-muted-foreground" }, "Nothing was changed. Check your connection and try again."),
        createElement(
          "button",
          { type: "button", className: "ds-button ds-button-primary", onClick: () => setReloadTick((t) => t + 1) },
          "Try again",
        ),
      ),
    )
  }

  return createElement(PlannerContext.Provider, { value },
    userId && (syncState === "conflict" || syncState === "error" || syncState === "saving")
      ? createElement("div", { role: "status", className: "p-3 text-center text-sm bg-card text-card-foreground" },
          syncState === "conflict" ? "Another device saved changes. Your edits have not been uploaded. Download a backup before reloading." : syncState === "error" ? "Cloud save failed. Retrying; keep this page open." : "Saving to your account…",
          syncState === "conflict" || syncState === "error" ? createElement("button", { type: "button", className: "underline ml-3", onClick: () => {
            const url = URL.createObjectURL(new Blob([JSON.stringify(docRef.current, null, 2)], { type: "application/json" }))
            const link = document.createElement("a"); link.href = url; link.download = "sweet-2027-unsaved-backup.json"; link.click(); URL.revokeObjectURL(url)
          } }, "Download backup") : null) : null,
    children)
}

export function usePlanner() {
  const ctx = useContext(PlannerContext)
  if (!ctx) throw new Error("usePlanner must be used inside PlannerProvider")
  return ctx
}
