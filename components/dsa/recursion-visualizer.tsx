'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Frame {
  stack: string[]
  calls: number
  note: string
}

function buildFibFrames(memo: boolean): Frame[] {
  const frames: Frame[] = []
  const cache = new Map<number, number>()
  let calls = 0
  const stack: string[] = []

  frames.push({ stack: [], calls: 0, note: `Ready to trace fib(4) ${memo ? 'with memoization' : 'without memoization'}.` })

  function fib(n: number): number {
    calls++
    stack.push(`fib(${n})`)
    if (memo && cache.has(n)) {
      const val = cache.get(n)!
      frames.push({ stack: [...stack], calls, note: `Cache hit! fib(${n}) = ${val} (no subcalls needed).` })
      stack.pop()
      return val
    }
    frames.push({ stack: [...stack], calls, note: `Call fib(${n})` })
    if (n <= 1) {
      frames.push({ stack: [...stack], calls, note: `Base case fib(${n}) returns ${n}.` })
      stack.pop()
      return n
    }
    const res = fib(n - 1) + fib(n - 2)
    if (memo) cache.set(n, res)
    frames.push({ stack: [...stack], calls, note: `fib(${n}) = ${res} (returning)` })
    stack.pop()
    return res
  }

  const ans = fib(4)
  frames.push({ stack: [], calls, note: `Finished! fib(4) = ${ans} in ${calls} total calls.` })
  return frames
}

export function RecursionVisualizer() {
  const [memo, setMemo] = useState(false)
  const [idx, setIdx] = useState(0)
  const frames = useMemo(() => buildFibFrames(memo), [memo])
  const frame = frames[Math.min(idx, frames.length - 1)]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
          <h3 className="text-lg font-semibold">Recursion call stack: fib(4)</h3>
        </div>
        <div className="flex gap-1.5">
          {[false, true].map((m) => (
            <button
              key={String(m)}
              type="button"
              aria-pressed={memo === m}
              onClick={() => { setMemo(m); setIdx(0) }}
              className={`rounded-lg border px-3 py-1 text-xs font-medium transition ${
                memo === m ? 'border-dsa bg-dsa text-white' : 'border-border hover:bg-muted'
              }`}
            >
              {m ? 'With memo' : 'Naive O(2ⁿ)'}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <div className="flex min-h-36 flex-col-reverse justify-start gap-1.5 rounded-xl bg-secondary/40 p-3">
          {frame.stack.length === 0 ? (
            <p className="my-auto text-center font-mono text-xs text-muted-foreground">(call stack empty)</p>
          ) : (
            frame.stack.map((label, i) => (
              <div
                key={i}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
                  i === frame.stack.length - 1 ? 'border-dsa bg-dsa text-white' : 'border-border bg-card'
                }`}
              >
                {label}
              </div>
            ))
          )}
        </div>
        <div className="space-y-2 text-sm">
          <div className="rounded-xl border border-border bg-background p-3">
            <p className="font-mono text-xs uppercase text-muted-foreground">Total calls so far</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums">{frame.calls}</p>
          </div>
          <p className="text-xs text-muted-foreground">
            Compare how naive recursion repeats <code className="font-mono">fib(2)</code> &amp; <code className="font-mono">fib(1)</code> vs memoization.
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">{frame.note}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
          <SkipBack /> Back
        </Button>
        <Button size="sm" onClick={() => setIdx((i) => Math.min(frames.length - 1, i + 1))} disabled={idx >= frames.length - 1}>
          <SkipForward /> Next step
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setIdx(0)}>
          <RotateCcw /> Reset
        </Button>
      </div>
    </div>
  )
}
