'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

const COINS = [1, 3, 4]
const AMOUNT = 8

interface DpStep {
  dp: (number | null)[]
  current: number
  from: number | null
  note: string
}

function buildSteps(): DpStep[] {
  const dp: (number | null)[] = Array(AMOUNT + 1).fill(null)
  dp[0] = 0
  const steps: DpStep[] = [{ dp: [...dp], current: 0, from: null, note: 'Base case: dp[0] = 0 coins needed to make amount 0.' }]

  for (let a = 1; a <= AMOUNT; a++) {
    let best = Infinity
    let usedCoin = -1
    let from = -1
    const tries: string[] = []
    for (const c of COINS) {
      if (c <= a && dp[a - c] !== null) {
        const cand = dp[a - c]! + 1
        tries.push(`dp[${a - c}]+1=${cand}`)
        if (cand < best) {
          best = cand
          usedCoin = c
          from = a - c
        }
      }
    }
    dp[a] = best
    steps.push({
      dp: [...dp],
      current: a,
      from,
      note: `Amount ${a}: tried ${tries.join(', ')} -> best is ${best} coin(s) (take coin ${usedCoin} from dp[${from}]).`,
    })
  }
  return steps
}

export function DpVisualizer() {
  const [idx, setIdx] = useState(0)
  const steps = useMemo(() => buildSteps(), [])
  const step = steps[Math.min(idx, steps.length - 1)]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
        <h3 className="text-lg font-semibold">DP table: Coin Change (coins = [1, 3, 4])</h3>
      </div>

      <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-9">
        {step.dp.map((val, a) => {
          const isCurr = a === step.current
          const isFrom = a === step.from
          const cls = isCurr
            ? 'border-dsa bg-dsa text-white scale-105'
            : isFrom
              ? 'border-python bg-python/20 text-foreground ring-2 ring-python/40'
              : val !== null
                ? 'border-success/50 bg-success/10 text-foreground'
                : 'border-border bg-muted/40 text-muted-foreground'
          return (
            <div key={a} className="flex flex-col items-center gap-1">
              <span className="font-mono text-[0.65rem] text-muted-foreground">a={a}</span>
              <div className={`flex aspect-square w-full items-center justify-center rounded-lg border font-mono text-base font-bold transition-all ${cls}`}>
                {val === null ? '∞' : val}
              </div>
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
          <SkipForward /> Fill next cell
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setIdx(0)}>
          <RotateCcw /> Reset
        </Button>
        <span className="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
          Cell {idx}/{steps.length - 1}
        </span>
      </div>
    </div>
  )
}
