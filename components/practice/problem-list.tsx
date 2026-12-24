'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Check, Search } from 'lucide-react'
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
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return problems.filter((p) => {
      if (track !== 'all' && p.track !== track) return false
      if (level !== 'all' && p.level !== level) return false
      const solved = Boolean(progress.problems[p.progressKey])
      if (status === 'solved' && !solved) return false
      if (status === 'todo' && solved) return false
      if (q && !`${p.title} ${p.topic} ${TRACK_TEXT[p.track]}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [problems, track, level, status, query, progress.problems])

  const solvedCount = problems.filter((p) => progress.problems[p.progressKey]).length

  return (
    <div>
      <p className="text-sm text-muted-foreground tabular-nums">
        {solvedCount} of {problems.length} solved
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
