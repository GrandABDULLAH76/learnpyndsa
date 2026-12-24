'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NODES: Record<number, { x: number; y: number }> = {
  0: { x: 200, y: 36 },
  1: { x: 100, y: 105 },
  2: { x: 300, y: 105 },
  3: { x: 50, y: 185 },
  4: { x: 150, y: 185 },
  5: { x: 250, y: 185 },
  6: { x: 350, y: 185 },
}

const ADJ: Record<number, number[]> = {
  0: [1, 2],
  1: [3, 4],
  2: [5, 6],
  3: [],
  4: [],
  5: [],
  6: [],
}

interface GFrame {
  current: number | null
  visited: number[]
  frontier: number[]
  note: string
}

function buildGraphFrames(mode: 'bfs' | 'dfs'): GFrame[] {
  const frames: GFrame[] = []
  const visited: number[] = []
  const seen = new Set<number>()
  const frontier: number[] = [0]
  if (mode === 'bfs') seen.add(0)

  frames.push({
    current: null,
    visited: [],
    frontier: [0],
    note: mode === 'bfs' ? 'Start BFS: enqueue node 0.' : 'Start DFS: push node 0 onto the stack.',
  })

  while (frontier.length > 0) {
    const u = mode === 'bfs' ? frontier.shift()! : frontier.pop()!
    if (mode === 'dfs') {
      if (seen.has(u)) continue
      seen.add(u)
    }
    visited.push(u)
    const neighbors = mode === 'bfs' ? ADJ[u] : [...ADJ[u]].reverse()
    for (const v of neighbors) {
      if (!seen.has(v)) {
        if (mode === 'bfs') seen.add(v)
        frontier.push(v)
      }
    }
    frames.push({
      current: u,
      visited: [...visited],
      frontier: [...frontier],
      note:
        mode === 'bfs'
          ? `Visit ${u} from front of queue. Enqueue children [${ADJ[u].join(', ')}].`
          : `Visit ${u} from top of stack. Push children [${ADJ[u].join(', ')}].`,
    })
  }
  frames.push({
    current: null,
    visited: [...visited],
    frontier: [],
    note: `${mode.toUpperCase()} complete! Order: ${visited.join(' → ')}`,
  })
  return frames
}

export function BfsDfsVisualizer() {
  const [mode, setMode] = useState<'bfs' | 'dfs'>('bfs')
  const [idx, setIdx] = useState(0)
  const frames = useMemo(() => buildGraphFrames(mode), [mode])
  const frame = frames[Math.min(idx, frames.length - 1)]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
          <h3 className="text-lg font-semibold">BFS (Queue) vs DFS (Stack)</h3>
        </div>
        <div className="flex gap-1.5">
          {(['bfs', 'dfs'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m)
                setIdx(0)
              }}
              className={`rounded-lg border px-3 py-1 text-xs font-medium uppercase transition ${
                mode === m ? 'border-dsa bg-dsa text-white' : 'border-border hover:bg-muted'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-center">
        <svg viewBox="0 0 400 225" className="w-full rounded-xl bg-secondary/40" role="img" aria-label="Graph traversal visualization">
          {Object.entries(ADJ).flatMap(([uStr, list]) => {
            const u = Number(uStr)
            return list.map((v) => (
              <line
                key={`${u}-${v}`}
                x1={NODES[u].x}
                y1={NODES[u].y}
                x2={NODES[v].x}
                y2={NODES[v].y}
                stroke="currentColor"
                className={frame.visited.includes(u) && frame.visited.includes(v) ? 'text-success' : 'text-border'}
                strokeWidth="3"
              />
            ))
          })}
          {Object.entries(NODES).map(([idStr, pos]) => {
            const id = Number(idStr)
            const isCurr = frame.current === id
            const isVis = frame.visited.includes(id)
            const isFront = frame.frontier.includes(id)
            const fill = isCurr
              ? 'fill-dsa stroke-dsa'
              : isVis
                ? 'fill-success stroke-success'
                : isFront
                  ? 'fill-python/30 stroke-python'
                  : 'fill-card stroke-border'
            return (
              <g key={id}>
                <circle cx={pos.x} cy={pos.y} r="20" className={`transition-all ${fill}`} strokeWidth="2.5" />
                <text
                  x={pos.x}
                  y={pos.y + 5}
                  textAnchor="middle"
                  className={`font-mono text-sm font-bold ${isCurr || isVis ? 'fill-white' : 'fill-foreground'}`}
                >
                  {id}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="space-y-3 text-sm">
          <div className="rounded-xl border border-border bg-background p-3">
            <p className="font-mono text-xs uppercase text-muted-foreground">{mode === 'bfs' ? 'Queue (FIFO)' : 'Stack (LIFO)'}</p>
            <p className="mt-1 font-mono font-semibold">[{frame.frontier.join(', ') || 'empty'}]</p>
          </div>
          <div className="rounded-xl border border-border bg-background p-3">
            <p className="font-mono text-xs uppercase text-muted-foreground">Visited order</p>
            <p className="mt-1 font-mono font-semibold">{frame.visited.join(' → ') || 'none yet'}</p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
        {frame.note}
      </p>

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
