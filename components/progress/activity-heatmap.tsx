'use client'

import { dayKey } from '@/lib/progress'

export function ActivityHeatmap({ days }: { days: string[] }) {
  const activeSet = new Set(days)
  const weeks = 12
  const totalDays = weeks * 7
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const cells: { key: string; label: string; active: boolean }[] = []
  for (let offset = totalDays - 1; offset >= 0; offset--) {
    const d = new Date(today)
    d.setDate(today.getDate() - offset)
    const k = dayKey(d)
    cells.push({
      key: k,
      label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      active: activeSet.has(k),
    })
  }

  return (
    <section className="mt-8 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-semibold">12-week study activity</h2>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {days.length} active {days.length === 1 ? 'day' : 'days'} logged
        </span>
      </div>
      <div className="mt-4 overflow-x-auto pb-1">
        <div className="grid w-max grid-flow-col grid-rows-7 gap-1.5" role="img" aria-label="12-week study activity heatmap">
          {cells.map((c) => (
            <div
              key={c.key}
              title={`${c.label}: ${c.active ? 'Studied' : 'No activity'}`}
              className={`size-3.5 rounded-[3px] border transition ${
                c.active ? 'border-success bg-success' : 'border-border bg-secondary/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
