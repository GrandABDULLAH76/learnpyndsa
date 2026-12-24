'use client'

import { useMemo, useState } from 'react'
import { RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Order = 'inorder' | 'preorder' | 'postorder' | 'level'

interface TreeNode {
  val: number
  x: number
  y: number
  left?: number
  right?: number
}

const TREE: Record<number, TreeNode> = {
  8: { val: 8, x: 200, y: 34, left: 3, right: 10 },
  3: { val: 3, x: 105, y: 104, left: 1, right: 6 },
  10: { val: 10, x: 295, y: 104, right: 14 },
  1: { val: 1, x: 55, y: 178 },
  6: { val: 6, x: 155, y: 178 },
  14: { val: 14, x: 345, y: 178 },
}

interface Frame {
  current: number | null
  visited: number[]
  note: string
}

function buildFrames(order: Order): Frame[] {
  const visited: number[] = []
  const frames: Frame[] = [{ current: null, visited: [], note: `Ready for ${order} traversal on the BST.` }]

  const visit = (val: number, desc: string) => {
    visited.push(val)
    frames.push({ current: val, visited: [...visited], note: desc })
  }

  function dfs(id?: number) {
    if (id === undefined) return
    const n = TREE[id]
    if (order === 'preorder') visit(n.val, `Preorder: visit root ${n.val} before children.`)
    dfs(n.left)
    if (order === 'inorder') visit(n.val, `Inorder: visit ${n.val} after left subtree (sorted!).`)
    dfs(n.right)
    if (order === 'postorder') visit(n.val, `Postorder: visit ${n.val} after both subtrees.`)
  }

  if (order === 'level') {
    const q = [8]
    while (q.length) {
      const id = q.shift()!
      const n = TREE[id]
      visit(n.val, `Level-order (BFS): dequeue ${n.val}.`)
      if (n.left !== undefined) q.push(n.left)
      if (n.right !== undefined) q.push(n.right)
    }
  } else {
    dfs(8)
  }

  frames.push({ current: null, visited: [...visited], note: `Complete! Order: ${visited.join(' → ')}` })
  return frames
}

export function TreeVisualizer() {
  const [order, setOrder] = useState<Order>('inorder')
  const [idx, setIdx] = useState(0)
  const frames = useMemo(() => buildFrames(order), [order])
  const frame = frames[Math.min(idx, frames.length - 1)]

  const edges: [number, number][] = [
    [8, 3], [8, 10], [3, 1], [3, 6], [10, 14],
  ]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
          <h3 className="text-lg font-semibold">Binary Search Tree traversals</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['inorder', 'preorder', 'postorder', 'level'] as Order[]).map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={order === o}
              onClick={() => { setOrder(o); setIdx(0) }}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium capitalize transition ${
                order === o ? 'border-dsa bg-dsa text-white' : 'border-border hover:bg-muted'
              }`}
            >
              {o === 'level' ? 'Level-order' : o}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-center">
        <svg viewBox="0 0 400 215" className="w-full rounded-xl bg-secondary/40" role="img" aria-label="Binary search tree diagram">
          {edges.map(([u, v]) => (
            <line
              key={`${u}-${v}`}
              x1={TREE[u].x}
              y1={TREE[u].y}
              x2={TREE[v].x}
              y2={TREE[v].y}
              stroke="currentColor"
              className={frame.visited.includes(u) && frame.visited.includes(v) ? 'text-success' : 'text-border'}
              strokeWidth="3"
            />
          ))}
          {Object.values(TREE).map((n) => {
            const isCurr = frame.current === n.val
            const isVis = frame.visited.includes(n.val)
            const fill = isCurr
              ? 'fill-dsa stroke-dsa'
              : isVis
                ? 'fill-success stroke-success'
                : 'fill-card stroke-border'
            return (
              <g key={n.val}>
                <circle cx={n.x} cy={n.y} r="20" className={`transition-all ${fill}`} strokeWidth="2.5" />
                <text x={n.x} y={n.y + 5} textAnchor="middle" className={`font-mono text-sm font-bold ${isCurr || isVis ? 'fill-white' : 'fill-foreground'}`}>
                  {n.val}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="rounded-xl border border-border bg-background p-3.5 text-sm">
          <p className="font-mono text-xs uppercase text-muted-foreground">Traversal output</p>
          <p className="mt-1.5 font-mono font-semibold">{frame.visited.join(' → ') || 'none yet'}</p>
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
