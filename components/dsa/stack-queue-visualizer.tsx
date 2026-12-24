'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function StackQueueVisualizer() {
  const [items, setItems] = useState<number[]>([10, 20, 30])
  const [nextVal, setNextVal] = useState(40)
  const [mode, setMode] = useState<'stack' | 'queue'>('stack')
  const [note, setNote] = useState('Try pushing/enqueuing and popping/dequeuing to see LIFO vs FIFO.')

  function add() {
    if (items.length >= 7) {
      setNote('Visualizer holds up to 7 items — remove one first.')
      return
    }
    setItems((prev) => [...prev, nextVal])
    setNote(mode === 'stack' ? `Pushed ${nextVal} onto the top.` : `Enqueued ${nextVal} at the back.`)
    setNextVal((v) => v + 10)
  }

  function remove() {
    if (!items.length) {
      setNote(`Empty ${mode}! Nothing to remove.`)
      return
    }
    if (mode === 'stack') {
      const removed = items[items.length - 1]
      setItems((prev) => prev.slice(0, -1))
      setNote(`Popped ${removed} from the top (Last In, First Out).`)
    } else {
      const removed = items[0]
      setItems((prev) => prev.slice(1))
      setNote(`Dequeued ${removed} from the front (First In, First Out).`)
    }
  }

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
          <h3 className="text-lg font-semibold">Stack (LIFO) vs Queue (FIFO)</h3>
        </div>
        <div className="flex gap-1.5">
          {(['stack', 'queue'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`rounded-lg border px-3 py-1 text-xs font-medium capitalize transition ${
                mode === m ? 'border-dsa bg-dsa text-white' : 'border-border hover:bg-muted'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex min-h-24 flex-wrap items-center justify-center gap-2 rounded-xl bg-secondary/40 p-4">
        {items.length === 0 ? (
          <p className="font-mono text-sm text-muted-foreground">(empty)</p>
        ) : (
          items.map((val, i) => {
            const isFront = i === 0
            const isBack = i === items.length - 1
            const highlight = (mode === 'stack' && isBack) || (mode === 'queue' && isFront)
            return (
              <div
                key={`${val}-${i}`}
                className={`flex flex-col items-center rounded-xl border px-4 py-2 font-mono text-sm font-semibold transition ${
                  highlight ? 'border-dsa bg-dsa text-white' : 'border-border bg-card text-foreground'
                }`}
              >
                <span>{val}</span>
                <span className={`text-[0.65rem] ${highlight ? 'text-white/80' : 'text-muted-foreground'}`}>
                  {mode === 'stack' && isBack ? 'TOP' : mode === 'queue' && isFront ? 'FRONT' : mode === 'queue' && isBack ? 'BACK' : '\u00A0'}
                </span>
              </div>
            )
          })
        )}
      </div>

      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        {note}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" onClick={add}>
          {mode === 'stack' ? `Push ${nextVal}` : `Enqueue ${nextVal}`}
        </Button>
        <Button size="sm" variant="outline" onClick={remove}>
          {mode === 'stack' ? 'Pop top' : 'Dequeue front'}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setItems([10, 20, 30]); setNextVal(40) }}>
          Reset
        </Button>
      </div>
    </div>
  )
}
