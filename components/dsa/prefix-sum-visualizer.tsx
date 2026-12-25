'use client'

import { useState } from 'react'

const NUMS = [3, 1, 4, 2, 5, 2]
const PREFIX = NUMS.reduce<number[]>((acc, x) => [...acc, acc[acc.length - 1] + x], [0])

export function PrefixSumVisualizer() {
  const [left, setLeft] = useState(1)
  const [right, setRight] = useState(4)
  const rangeSum = PREFIX[right + 1] - PREFIX[left]

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-dsa">Interactive Visualizer</p>
        <h3 className="text-lg font-semibold">O(1) range sum with Prefix Sums</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Adjust <code className="font-mono">L</code> and <code className="font-mono">R</code> to compute any subarray sum in one subtraction: <code className="font-mono">prefix[R+1] - prefix[L]</code>.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-6 text-sm">
        <label className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">L = {left}</span>
          <input
            type="range"
            min={0}
            max={NUMS.length - 1}
            value={left}
            onChange={(e) => {
              const v = Number(e.target.value)
              setLeft(v)
              if (v > right) setRight(v)
            }}
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">R = {right}</span>
          <input
            type="range"
            min={0}
            max={NUMS.length - 1}
            value={right}
            onChange={(e) => {
              const v = Number(e.target.value)
              setRight(v)
              if (v < left) setLeft(v)
            }}
          />
        </label>
      </div>

      <div className="mt-5 space-y-3">
        <div>
          <p className="mb-1.5 font-mono text-xs text-muted-foreground">nums[]</p>
          <div className="grid grid-cols-6 gap-2">
            {NUMS.map((n, i) => {
              const inside = i >= left && i <= right
              return (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div className={`flex aspect-square w-full max-w-14 items-center justify-center rounded-lg border font-mono text-sm font-semibold transition ${inside ? 'border-dsa bg-dsa text-white' : 'border-border bg-secondary/40 text-muted-foreground'}`}>
                    {n}
                  </div>
                  <span className="font-mono text-[0.65rem] text-muted-foreground">{i}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <p className="mb-1.5 font-mono text-xs text-muted-foreground">prefix[]</p>
          <div className="grid grid-cols-7 gap-2">
            {PREFIX.map((val, i) => {
              const isEnd = i === right + 1
              const isStart = i === left
              return (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div className={`flex aspect-square w-full max-w-12 items-center justify-center rounded-lg border font-mono text-xs font-semibold transition ${isEnd ? 'border-success bg-success text-white' : isStart ? 'border-python bg-python text-white' : 'border-border bg-background'}`}>
                    {val}
                  </div>
                  <span className="font-mono text-[0.6rem] text-muted-foreground">p[{i}]</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <p className="mt-5 rounded-xl border border-border bg-background px-4 py-2.5 font-mono text-sm">
        sum({left}..{right}) = <span className="text-success font-semibold">p[{right + 1}] ({PREFIX[right + 1]})</span> −{' '}
        <span className="text-python font-semibold">p[{left}] ({PREFIX[left]})</span> ={' '}
        <span className="text-dsa font-bold">{rangeSum}</span>
      </p>
    </div>
  )
}
