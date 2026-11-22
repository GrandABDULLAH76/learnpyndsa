'use client'

import Link from 'next/link'
import { ProgressBar } from '@/components/learn/progress-bar'
import { Button } from '@/components/ui/button'
import { resetProgress, useProgress } from '@/lib/progress'

interface Totals {
  pythonLessons: string[]
  dsaLessons: string[]
  problems: string[]
  projects: string[]
}

export function ProgressDashboard({ totals }: { totals: Totals }) {
  const progress = useProgress()
  const count = (keys: string[], bucket: Record<string, true>) => keys.filter((k) => bucket[k]).length

  const rows = [
    { label: 'Python lessons', done: count(totals.pythonLessons, progress.lessons), total: totals.pythonLessons.length, href: '/learn/python', tone: 'bg-python' },
    { label: 'DSA lessons', done: count(totals.dsaLessons, progress.lessons), total: totals.dsaLessons.length, href: '/learn/dsa', tone: 'bg-dsa' },
    { label: 'Practice problems', done: count(totals.problems, progress.problems), total: totals.problems.length, href: '/practice', tone: 'bg-success' },
    { label: 'Projects', done: count(totals.projects, progress.projects), total: totals.projects.length, href: '/projects', tone: 'bg-foreground' },
  ]
  const done = rows.reduce((s, r) => s + r.done, 0)
  const total = rows.reduce((s, r) => s + r.total, 0)
  const pct = total ? Math.round((done / total) * 100) : 0

  return (
    <div>
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <p className="font-mono text-sm text-muted-foreground">Overall</p>
        <p className="mt-1 text-5xl font-semibold tabular-nums tracking-tight">{pct}%</p>
        <p className="mt-1 text-muted-foreground tabular-nums">
          {done} of {total} items complete
        </p>
        <ProgressBar value={done} total={total} className="mt-4 h-2" tone="bg-primary" />
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {rows.map((r) => (
          <li key={r.label}>
            <Link href={r.href} className="block rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted">
              <div className="flex items-baseline justify-between">
                <span className="font-medium">{r.label}</span>
                <span className="text-sm text-muted-foreground tabular-nums">
                  {r.done} / {r.total}
                </span>
              </div>
              <ProgressBar value={r.done} total={r.total} className="mt-3" tone={r.tone} />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 border-t border-border pt-6">
        <p className="mb-3 text-sm text-muted-foreground">
          Progress is stored only in this browser. Clearing site data or using another device starts you fresh.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            if (window.confirm('Reset all progress and saved code drafts? This cannot be undone.')) resetProgress()
          }}
        >
          Reset all progress
        </Button>
      </div>
    </div>
  )
}
