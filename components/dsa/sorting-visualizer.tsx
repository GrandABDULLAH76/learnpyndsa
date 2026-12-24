'use client'

import { useEffect, useMemo, useState } from 'react'
import { Pause, Play, RotateCcw, Shuffle, SkipBack, SkipForward } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Algo = 'bubble' | 'insertion' | 'selection'

interface Frame {
  arr: number[]
  active: number[]
  swapped: number[]
  sorted: number[]
  note: string
  comps: number
  swaps: number
}

function buildFrames(initial: number[], algo: Algo): Frame[] {
  const a = [...initial]
  const n = a.length
  const frames: Frame[] = []
  let comps = 0
  let swaps = 0
  const sortedSet = new Set<number>()

  const snap = (active: number[], swapped: number[], note: string) => {
    frames.push({ arr: [...a], active, swapped, sorted: [...sortedSet], note, comps, swaps })
  }

  snap([], [], 'Ready. Press Play or Step to watch the algorithm.')

  if (algo === 'bubble') {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        comps++
        snap([j, j + 1], [], `Compare ${a[j]} and ${a[j + 1]}`)
        if (a[j] > a[j + 1]) {
          ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
          swaps++
          snap([], [j, j + 1], `Swap ${a[j + 1]} and ${a[j]}`)
        }
      }
      sortedSet.add(n - i - 1)
    }
  } else if (algo === 'selection') {
    for (let i = 0; i < n; i++) {
      let minIdx = i
      for (let j = i + 1; j < n; j++) {
        comps++
        snap([minIdx, j], [], `Current min ${a[minIdx]} (idx ${minIdx}) vs ${a[j]}`)
        if (a[j] < a[minIdx]) minIdx = j
      }
      if (minIdx !== i) {
        ;[a[i], a[minIdx]] = [a[minIdx], a[i]]
        swaps++
        snap([], [i, minIdx], `Place smallest (${a[i]}) at index ${i}`)
      }
      sortedSet.add(i)
    }
  } else {
    sortedSet.add(0)
    for (let i = 1; i < n; i++) {
      let j = i
      while (j > 0) {
        comps++
        snap([j - 1, j], [], `Compare ${a[j - 1]} and ${a[j]}`)
        if (a[j] < a[j - 1]) {
          ;[a[j], a[j - 1]] = [a[j - 1], a[j]]
          swaps++
          snap([], [j - 1, j], `Shift ${a[j - 1]} left`)
          j--
        } else break
      }
      sortedSet.add(i)
    }
  }

  for (let k = 0; k < n; k++) sortedSet.add(k)
  snap([], [], `Sorted in ${comps} comparisons and ${swaps} swaps!`)
  return frames
}

const DEFAULT_ARR = [38, 14, 52, 9, 44, 23, 61, 18]

function randomArr() {
  return Array.from({ length: 8 }, () => Math.floor(Math.random() * 55) + 8)
}

export function SortingVisualizer() {
  const [seed, setSeed] = useState<number[]>(DEFAULT_ARR)
  const [algo, setAlgo] = useState<Algo>('insertion')
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)

  const frames = useMemo(() => buildFrames(seed, algo), [seed, algo])
  const frame = frames[Math.min(idx, frames.length - 1)]
  const maxVal = Math.max(...seed, 1)

  useEffect(() => {
    if (!playing) return
    if (idx >= frames.length - 1) {
      setPlaying(false)
      return
    }
    const t = setTimeout(() => setIdx((i) => i + 1), 360)
    return () => clearTimeout(t)
  }, [playing, idx, frames.length])

  function switchAlgo(next: Algo) {
    setAlgo(next)
    setIdx(0)
    setPlaying(false)
  }

  function shuffle() {
    setSeed(randomArr())
    setIdx(0)
    setPlaying(false)
  }

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
          <h3 className="text-lg font-semibold">Sorting step-by-step</h3>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choose sorting algorithm">
          {([
            ['insertion', 'Insertion'],
            ['selection', 'Selection'],
            ['bubble', 'Bubble'],
          ] as [Algo, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={algo === id}
              onClick={() => switchAlgo(id)}
              className={`rounded-lg border px-3 py-1 text-xs font-medium transition ${
                algo === id ? 'border-dsa bg-dsa text-white' : 'border-border hover:bg-muted'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex h-48 items-end gap-2 rounded-xl bg-secondary/40 px-4 pb-3 pt-6">
        {frame.arr.map((val, i) => {
          const isSwap = frame.swapped.includes(i)
          const isActive = frame.active.includes(i)
          const isSorted = frame.sorted.includes(i)
          const color = isSwap
            ? 'bg-destructive'
            : isActive
              ? 'bg-dsa'
              : isSorted
                ? 'bg-success'
                : 'bg-python'
          return (
            <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1.5">
              <span className="font-mono text-xs font-semibold tabular-nums">{val}</span>
              <div
                className={`w-full rounded-t-md transition-all duration-200 ${color}`}
                style={{ height: `${Math.max(12, Math.round((val / maxVal) * 128))}px` }}
              />
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {frame.note}
        </p>
        <p className="font-mono text-xs text-muted-foreground tabular-nums">
          Comparisons: {frame.comps} · Swaps: {frame.swaps} · Step {idx}/{frames.length - 1}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setPlaying((p) => (idx >= frames.length - 1 ? (setIdx(0), true) : !p))}>
          {playing ? <Pause /> : <Play />} {playing ? 'Pause' : 'Play'}
        </Button>
        <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setIdx((i) => Math.max(0, i - 1)) }} disabled={idx === 0}>
          <SkipBack /> Back
        </Button>
        <Button size="sm" variant="outline" onClick={() => { setPlaying(false); setIdx((i) => Math.min(frames.length - 1, i + 1)) }} disabled={idx >= frames.length - 1}>
          <SkipForward /> Step
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { setPlaying(false); setIdx(0) }}>
          <RotateCcw /> Reset
        </Button>
        <Button size="sm" variant="ghost" onClick={shuffle}>
          <Shuffle /> Shuffle
        </Button>
      </div>
    </div>
  )
}
