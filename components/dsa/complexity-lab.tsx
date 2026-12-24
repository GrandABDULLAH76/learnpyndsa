'use client'

import { useState } from 'react'
import { Loader2, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { preloadPython, runPython } from '@/lib/python-runtime'

interface BenchmarkRow {
  n: number
  slowMs: number
  fastMs: number
}

const BENCH_CODE = `import time

def has_dup_quadratic(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False

def has_dup_linear(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False

for n in [250, 750, 1500, 2500]:
    data = list(range(n))
    t0 = time.perf_counter()
    has_dup_quadratic(data)
    t1 = time.perf_counter()
    has_dup_linear(data)
    t2 = time.perf_counter()
    print(f"{n},{(t1 - t0) * 1000:.2f},{(t2 - t1) * 1000:.2f}")
`

export function ComplexityLab() {
  const [rows, setRows] = useState<BenchmarkRow[] | null>(null)
  const [running, setRunning] = useState(false)
  const [error, setError] = useState('')

  async function runBench() {
    setRunning(true)
    setError('')
    const res = await runPython(BENCH_CODE)
    if (res.error) {
      setError(res.error)
      setRunning(false)
      return
    }
    const parsed = res.stdout
      .trim()
      .split('\n')
      .map((line) => {
        const [n, slow, fast] = line.split(',').map(Number)
        return { n, slowMs: slow, fastMs: fast }
      })
      .filter((r) => Number.isFinite(r.n))
    setRows(parsed)
    setRunning(false)
  }

  const maxMs = rows ? Math.max(...rows.map((r) => Math.max(r.slowMs, r.fastMs)), 1) : 1

  return (
    <div className="not-prose my-8 rounded-2xl border border-dsa/30 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-dsa">Live Pyodide Benchmark</p>
          <h3 className="text-lg font-semibold">O(n²) nested loop vs O(n) hash set</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Run real Python in your browser and measure how running time scales as input size n grows.
          </p>
        </div>
        <Button size="sm" onClick={runBench} onPointerEnter={preloadPython} disabled={running}>
          {running ? <Loader2 className="animate-spin" /> : <Play />}
          {running ? 'Benchmarking…' : 'Run benchmark'}
        </Button>
      </div>

      {error && <p className="mt-4 text-sm text-destructive">{error}</p>}

      {rows && (
        <div className="mt-5 space-y-3">
          {rows.map((r) => (
            <div key={r.n} className="rounded-xl border border-border bg-background p-3">
              <div className="mb-2 flex items-center justify-between font-mono text-xs">
                <span className="font-semibold">n = {r.n}</span>
                <span className="text-muted-foreground">
                  O(n²): {r.slowMs.toFixed(2)} ms · O(n): {r.fastMs.toFixed(2)} ms
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-dsa transition-all" style={{ width: `${Math.max(2, (r.slowMs / maxMs) * 100)}%` }} />
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-success transition-all" style={{ width: `${Math.max(2, (r.fastMs / maxMs) * 100)}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
