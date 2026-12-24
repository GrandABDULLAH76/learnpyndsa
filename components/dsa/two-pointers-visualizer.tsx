'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NUMS = [1, 2, 4, 6, 8, 9, 12, 15]

interface Step {
  l: number
  r: number
  found: boolean
  note: string
}

function buildSteps(target: number): Step[] {
  const steps: Step[] = []
  let l = 0
  let r = NUMS.length - 1
  steps.push({ l, r, found: false, note: `Find a pair summing to ${target}. Start with l=0 (${NUMS[l]}) and r=${r} (${NUMS[r]}).` })
  while (l < r) {
    const sum = NUMS[l] + NUMS[r]
    if (sum === target) {
      steps.push({ l, r, found: true, note: `${NUMS[l]} + ${NUMS[r]} = ${sum} == ${target}. Found indices [${l}, ${r}]!` })
      return steps
    }
    if (sum < target) {
      steps.push({ l, r, found: false, note: `${NUMS[l]} + ${NUMS[r]} = ${sum} < ${target} -> sum too small, move l right.` })
      l++
    } else {
      steps.push({ l, r, found: false, note: `${NUMS[l]} + ${NUMS[r]} = ${sum} > ${target} -> sum too large, move r left.` })
      r--
    }
  }
  steps.push({ l, r, found: false, note: `Pointers crossed (l >= r): no pair sums to ${target}.` })
  return steps
}

export function TwoPointersVisualizer() {
  const [target, setTarget] = useState(14)
  const [idx, setIdx] = useState(0)
  const steps = useMemo(() => buildSteps(target), [target])
  const step = steps[Math.min(idx, steps.length - 1)]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
          <h3 className="text-lg font-semibold">Two pointers (sorted pair sum)</h3>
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
            {[10, 14, 17, 21, 27, 5].map((n) => (
              <option key={n} value={n}>
                {n}{n === 5 ? ' (no pair)' : ''}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {NUMS.map((n, i) => {
          const isL = i === step.l
          const isR = i === step.r
          const cls =
            step.found && (isL || isR)
              ? 'border-success bg-success text-white scale-105'
              : isL
                ? 'border-python bg-python text-white scale-105'
                : isR
                  ? 'border-dsa bg-dsa text-white scale-105'
                  : i > step.l && i < step.r
                    ? 'border-border bg-secondary/60 text-foreground'
                    : 'border-border bg-muted/40 text-muted-foreground opacity-45'
          return (
            <div key={n} className="flex flex-col items-center gap-1">
              <div className={`flex aspect-square w-full items-center justify-center rounded-lg border font-mono text-sm font-semibold transition-all ${cls}`}>
                {n}
              </div>
              <span className="font-mono text-[0.65rem] text-muted-foreground">
                {isL && isR ? 'l, r' : isL ? 'left' : isR ? 'right' : i}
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
