import { useCallback, useEffect, useRef, useState } from "react"
import { useAuth } from "./auth"
import { supabase } from "./supabase"

const TABLE = "planner_data"

export type ScheduleItem = { id: string; time: string; title: string; end?: string; note?: string }
export type TodoItem = { id: string; text: string; done: boolean }
export type DayEntry = { schedule: ScheduleItem[]; todos: TodoItem[]; journal: string; mood: string }

const STORAGE_KEY = "sweet-2027-planner"
export const EMPTY_ENTRY: DayEntry = { schedule: [], todos: [], journal: "", mood: "" }

export const uid = () => Math.random().toString(36).slice(2, 10)

const SEED: Record<string, DayEntry> = {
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

function load(key: string, seed: boolean): Record<string, DayEntry> {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw)
  } catch {
    /* ignore */
  }
  return seed ? SEED : {}
}

export function usePlanner() {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const storageKey = userId ? `${STORAGE_KEY}:${userId}` : STORAGE_KEY
  const [data, setData] = useState<Record<string, DayEntry>>(() => load(storageKey, !userId))
  const remoteReady = useRef(false)
  const saveTimer = useRef<number | undefined>(undefined)

  // Pull this account's planner from the cloud once signed in.
  useEffect(() => {
    remoteReady.current = false
    setData(load(storageKey, !userId))
    if (!supabase || !userId) return
    let active = true
    supabase
      .from(TABLE)
      .select("data")
      .eq("user_id", userId)
      .maybeSingle()
      .then(({ data: row, error }) => {
        if (!active) return
        if (!error && row?.data) setData(row.data as Record<string, DayEntry>)
        remoteReady.current = !error
      })
    return () => {
      active = false
    }
  }, [storageKey, userId])

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data))
    } catch {
      /* ignore */
    }
    if (!supabase || !userId || !remoteReady.current) return
    window.clearTimeout(saveTimer.current)
    const client = supabase
    saveTimer.current = window.setTimeout(() => {
      client.from(TABLE).upsert({ user_id: userId, data, updated_at: new Date().toISOString() }).then(() => undefined)
    }, 600)
  }, [data, storageKey, userId])

  const get = useCallback((key: string) => data[key] ?? EMPTY_ENTRY, [data])

  const update = useCallback((key: string, fn: (entry: DayEntry) => DayEntry) => {
    setData((prev) => ({ ...prev, [key]: fn(prev[key] ?? EMPTY_ENTRY) }))
  }, [])

  return { data, get, update }
}
