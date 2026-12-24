'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Check, Layers, Search } from 'lucide-react'
import { ProgressBar } from '@/components/learn/progress-bar'
import { useProgress } from '@/lib/progress'
import { LEVEL_LABEL, LEVELS, type Level } from '@/lib/types'
import { cn } from '@/lib/utils'

export type ProblemTrack = 'python' | 'dsa' | 'cpp'

export interface ProblemRow {
  slug: string
  progressKey: string
  href: string
  title: string
  track: ProblemTrack
  level: Level
  topic: string
}

const STUDY_LISTS = [
  {
    id: 'interview',
    title: 'Interview Essentials',
    blurb: 'Core hashing, two pointers, binary search, stacks, and DP patterns.',
    slugs: [
      'two-sum', 'valid-anagram', 'valid-parentheses', 'buy-sell-stock', 'binary-search',
      'merge-sorted-arrays', 'longest-substring', 'merge-intervals', 'daily-temperatures',
      'max-subarray', 'coin-change', 'house-robber',
    ],
  },
  {
    id: 'python-basics',
    title: 'Python Warmup',
    blurb: 'Loops, strings, lists, and dictionaries for beginners.',
    slugs: ['celsius-to-fahrenheit', 'fizzbuzz', 'count-vowels', 'factorial', 'second-largest', 'word-frequency', 'longest-common-prefix'],
  },
  {
    id: 'cpp-stl',
    title: 'C++20 STL Mastery',
    blurb: 'Vectors, unordered maps/sets, stacks, binary search, and DSU in C++.',
    slugs: ['sum', 'largest', 'count-distinct', 'balanced-brackets', 'two-sum-cpp', 'sliding-window-max-sum', 'count-components-cpp', 'lis-cpp'],
  },
] as const

const LEVEL_TONE: Record<Level, string> = {
  beginner: 'text-success',
  intermediate: 'text-dsa',
  advanced: 'text-destructive',
}

const TRACK_TEXT: Record<ProblemTrack, string> = {
  python: 'Python',
  dsa: 'DSA',
  cpp: 'C++',
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-full border px-3 py-1 text-sm transition-colors',
        active ? 'border-foreground bg-foreground text-background' : 'border-border hover:bg-muted',
      )}
    >
      {children}
    </button>
  )
}

export function ProblemList({
  problems,
  defaultTrack = 'all',
}: {
  problems: ProblemRow[]
  defaultTrack?: ProblemTrack | 'all'
}) {
  const progress = useProgress()
  const [track, setTrack] = useState<ProblemTrack | 'all'>(defaultTrack)
  const [level, setLevel] = useState<Level | 'all'>('all')
  const [status, setStatus] = useState<'all' | 'todo' | 'solved'>('all')
  const [studyId, setStudyId] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const activeStudy = STUDY_LISTS.find((s) => s.id === studyId)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return problems.filter((p) => {
      if (activeStudy && !(activeStudy.slugs as readonly string[]).includes(p.slug)) return false
      if (track !== 'all' && p.track !== track) return false
      if (level !== 'all' && p.level !== level) return false
      const solved = Boolean(progress.problems[p.progressKey])
      if (status === 'solved' && !solved) return false
      if (status === 'todo' && solved) return false
      if (q && !`${p.title} ${p.topic} ${TRACK_TEXT[p.track]}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [problems, track, level, status, query, progress.problems, activeStudy])

  const solvedCount = problems.filter((p) => progress.problems[p.progressKey]).length

  return (
    <div>
      <section aria-label="Curated study lists" className="mb-8">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <Layers className="size-4" aria-hidden="true" /> Curated study sets
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {STUDY_LISTS.map((list) => {
            const listRows = problems.filter((p) => (list.slugs as readonly string[]).includes(p.slug))
            const listDone = listRows.filter((p) => progress.problems[p.progressKey]).length
            const selected = studyId === list.id
            return (
              <button
                key={list.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setStudyId((cur) => (cur === list.id ? null : list.id))}
                className={cn(
                  'rounded-2xl border p-4 text-left transition',
                  selected ? 'border-python bg-python/10 shadow-sm' : 'border-border bg-card hover:bg-muted',
                )}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold">{list.title}</span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {listDone}/{listRows.length}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{list.blurb}</p>
                <ProgressBar value={listDone} total={listRows.length || 1} tone="bg-python" className="mt-3" />
              </button>
            )
          })}
        </div>
      </section>

      <p className="text-sm text-muted-foreground tabular-nums">
        {solvedCount} of {problems.length} solved
        {activeStudy && (
          <>
            {' · '}Filtering by <span className="font-medium text-foreground">{activeStudy.title}</span>{' '}
            <button type="button" onClick={() => setStudyId(null)} className="underline">
              clear
            </button>
          </>
        )}
      </p>

      <div className="mt-4 space-y-3">
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search problems or topics"
            aria-label="Search problems"
            className="h-10 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Track">
            <Chip active={track === 'all'} onClick={() => setTrack('all')}>All tracks</Chip>
            <Chip active={track === 'python'} onClick={() => setTrack('python')}>Python</Chip>
            <Chip active={track === 'cpp'} onClick={() => setTrack('cpp')}>C++</Chip>
            <Chip active={track === 'dsa'} onClick={() => setTrack('dsa')}>DSA</Chip>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Difficulty">
            <Chip active={level === 'all'} onClick={() => setLevel('all')}>Any level</Chip>
            {LEVELS.map((l) => (
              <Chip key={l} active={level === l} onClick={() => setLevel(l)}>
                {LEVEL_LABEL[l]}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Status">
            <Chip active={status === 'all'} onClick={() => setStatus('all')}>Any status</Chip>
            <Chip active={status === 'todo'} onClick={() => setStatus('todo')}>Unsolved</Chip>
            <Chip active={status === 'solved'} onClick={() => setStatus('solved')}>Solved</Chip>
          </div>
        </div>
      </div>

      <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {filtered.map((p) => {
          const solved = Boolean(progress.problems[p.progressKey])
          return (
            <li key={p.progressKey}>
              <Link href={p.href} className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-muted">
                <span
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-full border',
                    solved ? 'border-success bg-success text-background' : 'border-border text-transparent',
                  )}
                  aria-hidden="true"
                >
                  <Check className="size-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{p.title}</span>
                  <span className="block text-sm text-muted-foreground">{p.topic}</span>
                </span>
                <span className="hidden text-xs font-medium uppercase tracking-wide text-muted-foreground sm:block">
                  {TRACK_TEXT[p.track]}
                </span>
                <span className={cn('w-24 text-right text-sm font-medium', LEVEL_TONE[p.level])}>{LEVEL_LABEL[p.level]}</span>
                <span className="sr-only">{solved ? 'Solved' : 'Not solved'}</span>
              </Link>
            </li>
          )
        })}
        {filtered.length === 0 && <li className="px-4 py-10 text-center text-sm text-muted-foreground">No problems match these filters.</li>}
      </ul>
    </div>
  )
}
