'use client'

import { useSyncExternalStore } from 'react'

export type ProgressKind = 'lessons' | 'problems' | 'projects'

export interface Progress {
  lessons: Record<string, true>
  problems: Record<string, true>
  projects: Record<string, true>
  drafts: Record<string, string>
  days: string[]
}

const KEY = 'pydsa-progress-v1'
const EMPTY: Progress = { lessons: {}, problems: {}, projects: {}, drafts: {}, days: [] }

let cachedRaw: string | null | undefined
let cached: Progress = EMPTY
const listeners = new Set<() => void>()

function read(): Progress {
  if (typeof window === 'undefined') return EMPTY
  const raw = window.localStorage.getItem(KEY)
  if (raw === cachedRaw) return cached
  cachedRaw = raw
  try {
    cached = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<Progress>) } : EMPTY
  } catch {
    cached = EMPTY
  }
  return cached
}

function write(next: Progress) {
  const raw = JSON.stringify(next)
  window.localStorage.setItem(KEY, raw)
  cachedRaw = raw
  cached = next
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY)
}

export function dayKey(d: Date) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

export function streak(days: string[]) {
  const d = new Date()
  if (!days.includes(dayKey(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (days.includes(dayKey(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

export function setDone(kind: ProgressKind, slug: string, done: boolean) {
  const current = read()
  const bucket = { ...current[kind] }
  if (done) bucket[slug] = true
  else delete bucket[slug]
  const today = dayKey(new Date())
  const days = done && !current.days.includes(today) ? [...current.days, today] : current.days
  write({ ...current, [kind]: bucket, days })
}

export function saveDraft(slug: string, code: string) {
  const current = read()
  write({ ...current, drafts: { ...current.drafts, [slug]: code } })
}

export function resetProgress() {
  write(EMPTY)
}
