'use client'

import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

const INITIAL = [1, 2, 3, 4]

export function LinkedListVisualizer() {
  const [nodes, setNodes] = useState<number[]>(INITIAL)
  const [step, setStep] = useState(0)

  // Step through iterative reversal: prev_len nodes are reversed
  const reversedPart = nodes.slice(0, step).reverse()
  const restPart = nodes.slice(step)

  function advance() {
    if (step < nodes.length) setStep((s) => s + 1)
  }

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
        <h3 className="text-lg font-semibold">Linked List in-place reversal</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Flip <code className="font-mono">curr.next = prev</code> one node at a time in O(n) time and O(1) extra space.
        </p>
      </div>

      <div className="mt-5 space-y-3 rounded-xl bg-secondary/40 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold text-success">prev:</span>
          {reversedPart.length === 0 ? (
            <span className="font-mono text-xs text-muted-foreground">None</span>
          ) : (
            reversedPart.map((v, i) => (
              <span key={`r-${v}`} className="inline-flex items-center gap-1.5">
                <span className="rounded-lg border border-success bg-success/15 px-3 py-1.5 font-mono text-sm font-semibold">{v}</span>
                <ArrowRight className="size-3.5 text-muted-foreground" />
                {i === reversedPart.length - 1 && <span className="font-mono text-xs text-muted-foreground">None</span>}
              </span>
            ))
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold text-dsa">curr:</span>
          {restPart.length === 0 ? (
            <span className="font-mono text-xs text-muted-foreground">None (done! new head = {reversedPart[0]})</span>
          ) : (
            restPart.map((v, i) => (
              <span key={`f-${v}`} className="inline-flex items-center gap-1.5">
                <span
                  className={`rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold ${
                    i === 0 ? 'border-dsa bg-dsa text-white' : 'border-border bg-card'
                  }`}
                >
                  {v}
                </span>
                <ArrowRight className="size-3.5 text-muted-foreground" />
                {i === restPart.length - 1 && <span className="font-mono text-xs text-muted-foreground">None</span>}
              </span>
            ))
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" onClick={advance} disabled={step >= nodes.length}>
          {step >= nodes.length ? 'Reversed!' : 'Reverse next pointer'}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setNodes(INITIAL); setStep(0) }}>
          <RotateCcw /> Reset
        </Button>
      </div>
    </div>
  )
}
