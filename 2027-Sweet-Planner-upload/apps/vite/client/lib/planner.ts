import { useCallback, useEffect, useState } from "react"

export type ScheduleItem = { id: string; time: string; title: string }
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

function load(): Record<string, DayEntry> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* ignore */
  }
  return SEED
}

export function usePlanner() {
  const [data, setData] = useState<Record<string, DayEntry>>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      /* ignore */
    }
  }, [data])

  const get = useCallback((key: string) => data[key] ?? EMPTY_ENTRY, [data])

  const update = useCallback((key: string, fn: (entry: DayEntry) => DayEntry) => {
    setData((prev) => ({ ...prev, [key]: fn(prev[key] ?? EMPTY_ENTRY) }))
  }, [])

  return { data, get, update }
}
