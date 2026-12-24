'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NODES: Record<number, { x: number; y: number }> = {
  0: { x: 60, y: 110 },
  1: { x: 185, y: 42 },
  2: { x: 185, y: 178 },
  3: { x: 330, y: 110 },
}

const EDGES: [number, number, number][] = [
  [0, 1, 4],
  [0, 2, 1],
  [2, 1, 2],
  [1, 3, 1],
  [2, 3, 5],
]

interface DFrame {
  dist: (number | null)[]
  settled: number[]
  current: number | null
  note: string
}

function buildDijkstraFrames(): DFrame[] {
  const dist: (number | null)[] = [0, null, null, null]
  const settled: number[] = []
  const frames: DFrame[] = [{ dist: [...dist], settled: [], current: null, note: 'Start at node 0: dist[0] = 0, others = ∞.' }]

  const adj: Record<number, [number, number][]> = { 0: [], 1: [], 2: [], 3: [] }
  for (const [u, v, w] of EDGES) adj[u].push([v, w])

  const visited = new Set<number>()
  while (visited.size < 4) {
    let u = -1
    for (let i = 0; i < 4; i++) {
      if (!visited.has(i) && dist[i] !== null && (u === -1 || dist[i]! < dist[u]!)) u = i
    }
    if (u === -1) break
    visited.add(u)
    settled.push(u)
    const updates: string[] = []
    for (const [v, w] of adj[u]) {
      const cand = dist[u]! + w
      if (dist[v] === null || cand < dist[v]!) {
        dist[v] = cand
        updates.push(`dist[${v}]=${cand}`)
      }
    }
    frames.push({
      dist: [...dist],
      settled: [...settled],
      current: u,
      note: `Pop smallest node ${u} (dist=${dist[u]}). ${updates.length ? `Relaxed: ${updates.join(', ')}.` : 'No shorter paths found.'}`,
    })
  }
  return frames
}

export function DijkstraVisualizer() {
  const [idx, setIdx] = useState(0)
  const frames = useMemo(() => buildDijkstraFrames(), [])
  const frame = frames[Math.min(idx, frames.length - 1)]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
        <h3 className="text-lg font-semibold">Dijkstra&apos;s shortest path (from node 0)</h3>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-center">
        <svg viewBox="0 0 390 220" className="w-full rounded-xl bg-secondary/40" role="img" aria-label="Weighted graph for Dijkstra">
          {EDGES.map(([u, v, w]) => {
            const mx = (NODES[u].x + NODES[v].x) / 2
            const my = (NODES[u].y + NODES[v].y) / 2
            return (
              <g key={`${u}-${v}`}>
                <line
                  x1={NODES[u].x}
                  y1={NODES[u].y}
                  x2={NODES[v].x}
                  y2={NODES[v].y}
                  stroke="currentColor"
                  className={frame.settled.includes(u) ? 'text-python' : 'text-border'}
                  strokeWidth="3"
                />
                <circle cx={mx} cy={my} r="11" className="fill-card stroke-border" strokeWidth="1.5" />
                <text x={mx} y={my + 4} textAnchor="middle" className="fill-foreground font-mono text-xs font-semibold">
                  {w}
                </text>
              </g>
            )
          })}
          {Object.entries(NODES).map(([idStr, pos]) => {
            const id = Number(idStr)
            const isCurr = frame.current === id
            const isSet = frame.settled.includes(id)
            const fill = isCurr ? 'fill-dsa stroke-dsa' : isSet ? 'fill-success stroke-success' : 'fill-card stroke-border'
            return (
              <g key={id}>
                <circle cx={pos.x} cy={pos.y} r="20" className={`transition-all ${fill}`} strokeWidth="2.5" />
                <text x={pos.x} y={pos.y + 5} textAnchor="middle" className={`font-mono text-sm font-bold ${isCurr || isSet ? 'fill-white' : 'fill-foreground'}`}>
                  {id}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="rounded-xl border border-border bg-background p-3.5 text-sm">
          <p className="font-mono text-xs uppercase text-muted-foreground">Shortest distances</p>
          <ul className="mt-2 space-y-1 font-mono text-xs">
            {frame.dist.map((d, i) => (
              <li key={i} className="flex justify-between">
                <span>Node {i}</span>
                <span className="font-semibold">{d === null ? '∞' : d}</span>
              </li>
            ))}
          </ul>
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
