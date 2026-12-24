'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { CPP_PROBLEMS } from '@/lib/cpp-problems'
import { CPP_LESSONS } from '@/lib/cpp-lessons'
import { ProgressBar } from '@/components/learn/progress-bar'
import { ActivityHeatmap } from '@/components/progress/activity-heatmap'
import { DailyReview } from '@/components/progress/daily-review'
import { Button } from '@/components/ui/button'
import { exportProgress, importProgress, resetProgress, streak, useProgress } from '@/lib/progress'

interface Totals {
  pythonLessons: string[]
  dsaLessons: string[]
  problems: string[]
  projects: string[]
}

export function ProgressDashboard({ totals }: { totals: Totals }) {
  const progress = useProgress()
  const fileRef = useRef<HTMLInputElement>(null)
  const [backupMsg, setBackupMsg] = useState('')
  const count = (keys: string[], bucket: Record<string, true>) => keys.filter((k) => bucket[k]).length

  const rows = [
    { label: 'Python lessons', done: count(totals.pythonLessons, progress.lessons), total: totals.pythonLessons.length, href: '/learn/python', tone: 'bg-python' },
    { label: 'C++ lessons', done: count(CPP_LESSONS.map((l) => `cpp/${l.slug}`), progress.lessons), total: CPP_LESSONS.length, href: '/cpp', tone: 'bg-cpp' },
    { label: 'DSA lessons', done: count(totals.dsaLessons, progress.lessons), total: totals.dsaLessons.length, href: '/learn/dsa', tone: 'bg-dsa' },
    { label: 'Practice problems', done: count([...totals.problems, ...CPP_PROBLEMS.map((p) => `cpp/${p.slug}`)], progress.problems), total: totals.problems.length + CPP_PROBLEMS.length, href: '/practice', tone: 'bg-success' },
    { label: 'Projects', done: count(totals.projects, progress.projects), total: totals.projects.length, href: '/projects', tone: 'bg-foreground' },
  ]
  const done = rows.reduce((s, r) => s + r.done, 0)
  const total = rows.reduce((s, r) => s + r.total, 0)
  const pct = total ? Math.round((done / total) * 100) : 0

  const [py, cpp, dsa, solved, built] = rows.map((r) => r.done)
  const days = streak(progress.days)
  const badges = [
    { icon: '🌱', name: 'First step', goal: 'Complete 1 item', have: done, need: 1 },
    { icon: '🐍', name: 'Python starter', goal: 'Finish 5 Python lessons', have: py, need: 5 },
    { icon: '⚙️', name: 'C++ starter', goal: 'Finish 5 C++ lessons', have: cpp, need: 5 },
    { icon: '🧠', name: 'DSA explorer', goal: 'Finish 5 DSA lessons', have: dsa, need: 5 },
    { icon: '🎯', name: 'Problem solver', goal: 'Solve 5 problems', have: solved, need: 5 },
    { icon: '🛠️', name: 'Builder', goal: 'Complete 1 project', have: built, need: 1 },
    { icon: '🔥', name: 'On a roll', goal: '3-day streak', have: days, need: 3 },
    { icon: '🏆', name: 'Champion', goal: 'Complete everything', have: done, need: total || 1 },
  ]

  function handleExport() {
    const blob = new Blob([exportProgress()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'stackcraft-progress-backup.json'
    a.click()
    URL.revokeObjectURL(url)
    setBackupMsg('Backup downloaded!')
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const res = importProgress(String(reader.result ?? ''))
      setBackupMsg(res.ok ? 'Progress restored from backup!' : res.error ?? 'Import failed.')
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div>
      <p className="mb-4 text-lg font-semibold">🔥 {days}-day streak</p>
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
            <Link href={r.href} className="card-hover block rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted">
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

      <ActivityHeatmap days={progress.days} />

      <DailyReview />

      <h2 className="mt-10 text-xl font-semibold">Achievements</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {badges.map((b) => {
          const earned = b.have >= b.need
          return (
            <li key={b.name} className={`rounded-xl border p-4 ${earned ? 'border-success bg-success/10' : 'border-border bg-card'}`}>
              <span className={`text-3xl ${earned ? '' : 'opacity-30 grayscale'}`} aria-hidden="true">{b.icon}</span>
              <p className="mt-2 font-medium">{b.name}</p>
              <p className="text-xs text-muted-foreground">{b.goal}</p>
              <p className="mt-1 text-xs tabular-nums">{earned ? 'Unlocked' : `${b.have} / ${b.need}`}</p>
            </li>
          )
        })}
      </ul>

      <div className="mt-10 space-y-4 border-t border-border pt-6">
        <p className="text-sm text-muted-foreground">
          Progress is stored only in this browser. Export a backup before clearing site data or moving to another device.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={handleExport}>
            <Download /> Export backup (JSON)
          </Button>
          <Button variant="outline" onClick={() => fileRef.current?.click()}>
            <Upload /> Import backup
          </Button>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={handleImport} />
          <Button
            variant="ghost"
            onClick={() => {
              if (window.confirm('Reset all progress and saved code drafts? This cannot be undone.')) resetProgress()
            }}
          >
            Reset all progress
          </Button>
        </div>
        {backupMsg && (
          <p className="text-sm font-medium text-success" role="status">
            {backupMsg}
          </p>
        )}
      </div>
    </div>
  )
}
