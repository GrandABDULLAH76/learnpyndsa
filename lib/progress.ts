'use client'

import { useSyncExternalStore } from 'react'

export type ProgressKind = 'lessons' | 'problems' | 'projects'

export interface LastVisited {
  href: string
  title: string
  track: 'python' | 'dsa' | 'cpp' | 'practice' | 'projects'
  at: number
}

export interface Progress {
  lessons: Record<string, true>
  problems: Record<string, true>
  projects: Record<string, true>
  drafts: Record<string, string>
  days: string[]
  solvedAt?: Record<string, number>
  lastVisited?: LastVisited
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
  const solvedAt = { ...(current.solvedAt ?? {}) }
  if (done) {
    bucket[slug] = true
    solvedAt[`${kind}:${slug}`] = Date.now()
  } else {
    delete bucket[slug]
    delete solvedAt[`${kind}:${slug}`]
  }
  const today = dayKey(new Date())
  const days = done && !current.days.includes(today) ? [...current.days, today] : current.days
  write({ ...current, [kind]: bucket, solvedAt, days })
}

export function saveDraft(slug: string, code: string) {
  const current = read()
  if (current.drafts[slug] === code) return
  write({ ...current, drafts: { ...current.drafts, [slug]: code } })
}

export function recordVisit(visit: Omit<LastVisited, 'at'>) {
  if (typeof window === 'undefined') return
  const current = read()
  if (current.lastVisited?.href === visit.href) return
  write({ ...current, lastVisited: { ...visit, at: Date.now() } })
}

export function exportProgress(): string {
  return JSON.stringify(read(), null, 2)
}

export function importProgress(raw: string): { ok: boolean; error?: string } {
  try {
    const parsed = JSON.parse(raw) as Partial<Progress>
    if (!parsed || typeof parsed !== 'object') return { ok: false, error: 'Invalid backup file.' }
    const next: Progress = {
      lessons: parsed.lessons && typeof parsed.lessons === 'object' ? parsed.lessons : {},
      problems: parsed.problems && typeof parsed.problems === 'object' ? parsed.problems : {},
      projects: parsed.projects && typeof parsed.projects === 'object' ? parsed.projects : {},
      drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
      days: Array.isArray(parsed.days) ? parsed.days.filter((d): d is string => typeof d === 'string') : [],
      lastVisited: parsed.lastVisited,
    }
    write(next)
    return { ok: true }
  } catch {
    return { ok: false, error: 'Could not parse JSON file.' }
  }
}

export function resetProgress() {
  write(EMPTY)
}
