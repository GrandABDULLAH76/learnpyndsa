'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NUMS = [2, 5, 9, 14, 18, 23, 27, 31, 38, 42, 49, 56]

interface Step {
  lo: number
  hi: number
  mid: number | null
  found: boolean
  note: string
}

function buildSteps(target: number): Step[] {
  const steps: Step[] = []
  let lo = 0
  let hi = NUMS.length - 1
  steps.push({ lo, hi, mid: null, found: false, note: `Search for ${target} across indices 0..${hi}.` })
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2)
    const v = NUMS[mid]
    if (v === target) {
      steps.push({ lo, hi, mid, found: true, note: `Found ${target} at index ${mid} in ${steps.length} check(s)!` })
      return steps
    }
    if (v < target) {
      steps.push({ lo, hi, mid, found: false, note: `nums[${mid}] = ${v} < ${target} -> discard left half (move lo to ${mid + 1}).` })
      lo = mid + 1
    } else {
      steps.push({ lo, hi, mid, found: false, note: `nums[${mid}] = ${v} > ${target} -> discard right half (move hi to ${mid - 1}).` })
      hi = mid - 1
    }
  }
  steps.push({ lo, hi, mid: null, found: false, note: `Range empty (lo > hi): ${target} is not in the array.` })
  return steps
}

export function BinarySearchVisualizer() {
  const [target, setTarget] = useState(31)
  const [idx, setIdx] = useState(0)
  const steps = useMemo(() => buildSteps(target), [target])
  const step = steps[Math.min(idx, steps.length - 1)]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
          <h3 className="text-lg font-semibold">Binary search range halving</h3>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Target:</span>
          <select
            value={target}
            onChange={(e) => {
              setTarget(Number(e.target.value))
              setIdx(0)
            }}
            className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-sm"
          >
            {[...NUMS, 15, 60].sort((a, b) => a - b).map((n) => (
              <option key={n} value={n}>
                {n}{NUMS.includes(n) ? '' : ' (missing)'}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid grid-cols-6 gap-2 sm:grid-cols-12">
        {NUMS.map((n, i) => {
          const inRange = i >= step.lo && i <= step.hi
          const isMid = i === step.mid
          const cls =
            isMid && step.found
              ? 'border-success bg-success text-white scale-105'
              : isMid
                ? 'border-dsa bg-dsa text-white scale-105'
                : inRange
                  ? 'border-python/50 bg-python/15 text-foreground'
                  : 'border-border bg-muted/40 text-muted-foreground opacity-40'
          return (
            <div key={n} className="flex flex-col items-center gap-1">
              <div className={`flex aspect-square w-full items-center justify-center rounded-lg border font-mono text-sm font-semibold transition-all ${cls}`}>
                {n}
              </div>
              <span className="font-mono text-[0.65rem] text-muted-foreground">
                {i === step.lo ? 'lo' : i === step.hi ? 'hi' : i === step.mid ? 'mid' : i}
              </span>
            </div>
          )
        })}
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {step.note}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
          <SkipBack /> Back
        </Button>
        <Button size="sm" onClick={() => setIdx((i) => Math.min(steps.length - 1, i + 1))} disabled={idx >= steps.length - 1}>
          <SkipForward /> Next step
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setIdx(0)}>
          <RotateCcw /> Reset
        </Button>
        <span className="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
          Step {idx}/{steps.length - 1}
        </span>
      </div>
    </div>
  )
}
