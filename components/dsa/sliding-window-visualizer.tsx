'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NUMS = [2, 1, 5, 1, 3, 2, 6, 4]

interface Step {
  start: number
  end: number
  sum: number
  best: number
  bestRange: [number, number]
  note: string
}

function buildSteps(k: number): Step[] {
  const steps: Step[] = []
  let sum = 0
  for (let i = 0; i < k; i++) sum += NUMS[i]
  let best = sum
  let bestRange: [number, number] = [0, k - 1]
  steps.push({ start: 0, end: k - 1, sum, best, bestRange, note: `Initial window [0..${k - 1}]: sum = ${sum}. Best = ${best}.` })

  for (let end = k; end < NUMS.length; end++) {
    const outVal = NUMS[end - k]
    const inVal = NUMS[end]
    sum = sum - outVal + inVal
    const start = end - k + 1
    let extra = ''
    if (sum > best) {
      best = sum
      bestRange = [start, end]
      extra = ' New best!'
    }
    steps.push({
      start,
      end,
      sum,
      best,
      bestRange,
      note: `Slide right: drop ${outVal}, add ${inVal} -> sum = ${sum}.${extra}`,
    })
  }
  steps.push({
    start: bestRange[0],
    end: bestRange[1],
    sum: best,
    best,
    bestRange,
    note: `Done in O(n)! Max window sum of size ${k} is ${best} at indices [${bestRange[0]}..${bestRange[1]}].`,
  })
  return steps
}

export function SlidingWindowVisualizer() {
  const [k, setK] = useState(3)
  const [idx, setIdx] = useState(0)
  const steps = useMemo(() => buildSteps(k), [k])
  const step = steps[Math.min(idx, steps.length - 1)]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
          <h3 className="text-lg font-semibold">Fixed sliding window (max sum)</h3>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Window k:</span>
          <select
            value={k}
            onChange={(e) => {
              setK(Number(e.target.value))
              setIdx(0)
            }}
            className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-sm"
          >
            {[2, 3, 4].map((v) => (
              <option key={v} value={v}>
                k = {v}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {NUMS.map((n, i) => {
          const inside = i >= step.start && i <= step.end
          const isBest = idx === steps.length - 1 && inside
          const cls = isBest
            ? 'border-success bg-success text-white scale-105'
            : inside
              ? 'border-dsa bg-dsa/20 text-foreground ring-2 ring-dsa/40'
              : 'border-border bg-secondary/40 text-muted-foreground opacity-55'
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <div className={`flex aspect-square w-full items-center justify-center rounded-lg border font-mono text-sm font-semibold transition-all ${cls}`}>
                {n}
              </div>
              <span className="font-mono text-[0.65rem] text-muted-foreground">i={i}</span>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-muted-foreground" aria-live="polite">
          {step.note}
        </p>
        <p className="font-mono text-xs tabular-nums">
          Sum: <span className="font-semibold text-dsa">{step.sum}</span> · Best:{' '}
          <span className="font-semibold text-success">{step.best}</span>
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
          <SkipBack /> Back
        </Button>
        <Button size="sm" onClick={() => setIdx((i) => Math.min(steps.length - 1, i + 1))} disabled={idx >= steps.length - 1}>
          <SkipForward /> Slide window
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setIdx(0)}>
          <RotateCcw /> Reset
        </Button>
      </div>
    </div>
  )
}
