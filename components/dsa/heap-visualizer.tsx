'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

const INITIAL = [2, 5, 4, 9, 8, 7]

export function HeapVisualizer() {
  const [heap, setHeap] = useState<number[]>(INITIAL)
  const [nextVal, setNextVal] = useState(3)
  const [note, setNote] = useState('Min-heap property: every parent is <= its children. Index 0 is always the minimum.')

  function push() {
    if (heap.length >= 7) {
      setNote('Visualizer holds up to 7 items — extract the min first!')
      return
    }
    const h = [...heap, nextVal]
    let i = h.length - 1
    while (i > 0) {
      const p = Math.floor((i - 1) / 2)
      if (h[p] <= h[i]) break
      ;[h[p], h[i]] = [h[i], h[p]]
      i = p
    }
    setHeap(h)
    setNote(`Inserted ${nextVal} and bubbled up to index ${i} in O(log n).`)
    setNextVal((v) => ((v + 4) % 15) + 1)
  }

  function pop() {
    if (!heap.length) {
      setNote('Heap is empty!')
      return
    }
    const min = heap[0]
    if (heap.length === 1) {
      setHeap([])
      setNote(`Extracted minimum ${min}.`)
      return
    }
    const h = [...heap]
    h[0] = h.pop()!
    let i = 0
    while (true) {
      const l = 2 * i + 1
      const r = 2 * i + 2
      let smallest = i
      if (l < h.length && h[l] < h[smallest]) smallest = l
      if (r < h.length && h[r] < h[smallest]) smallest = r
      if (smallest === i) break
      ;[h[i], h[smallest]] = [h[smallest], h[i]]
      i = smallest
    }
    setHeap(h)
    setNote(`Extracted min ${min}; moved last element to root and sifted down in O(log n).`)
  }

  const coords = [
    { x: 200, y: 34 },
    { x: 105, y: 102 },
    { x: 295, y: 102 },
    { x: 55, y: 174 },
    { x: 155, y: 174 },
    { x: 245, y: 174 },
    { x: 345, y: 174 },
  ]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
        <h3 className="text-lg font-semibold">Min-Heap (Array + Tree view)</h3>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-center">
        <svg viewBox="0 0 400 210" className="w-full rounded-xl bg-secondary/40" role="img" aria-label="Min-heap tree diagram">
          {heap.map((_, i) => {
            if (i === 0) return null
            const p = Math.floor((i - 1) / 2)
            return (
              <line
                key={`e-${i}`}
                x1={coords[p].x}
                y1={coords[p].y}
                x2={coords[i].x}
                y2={coords[i].y}
                stroke="currentColor"
                className="text-border"
                strokeWidth="3"
              />
            )
          })}
          {heap.map((val, i) => (
            <g key={`n-${i}`}>
              <circle
                cx={coords[i].x}
                cy={coords[i].y}
                r="20"
                className={i === 0 ? 'fill-dsa stroke-dsa' : 'fill-card stroke-python'}
                strokeWidth="2.5"
              />
              <text x={coords[i].x} y={coords[i].y + 5} textAnchor="middle" className={`font-mono text-sm font-bold ${i === 0 ? 'fill-white' : 'fill-foreground'}`}>
                {val}
              </text>
            </g>
          ))}
        </svg>

        <div className="space-y-3 text-sm">
          <div className="rounded-xl border border-border bg-background p-3.5">
            <p className="font-mono text-xs uppercase text-muted-foreground">Backing array</p>
            <p className="mt-1.5 font-mono font-semibold">[{heap.join(', ') || 'empty'}]</p>
          </div>
          <p className="text-xs text-muted-foreground">
            Parent of <code className="font-mono">i</code> is <code className="font-mono">(i - 1) // 2</code>; children are{' '}
            <code className="font-mono">2i + 1</code> and <code className="font-mono">2i + 2</code>.
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">{note}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" onClick={push}>Push {nextVal}</Button>
        <Button size="sm" variant="outline" onClick={pop}>Extract min</Button>
        <Button size="sm" variant="ghost" onClick={() => { setHeap(INITIAL); setNextVal(3) }}>Reset</Button>
      </div>
    </div>
  )
}
