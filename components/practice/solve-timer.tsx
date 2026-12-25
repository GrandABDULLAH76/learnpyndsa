'use client'

import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw, Timer } from 'lucide-react'

function fmt(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function SolveTimer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [running])

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs">
      <Timer className="size-3.5 text-muted-foreground" aria-hidden="true" />
      <span className="font-mono font-semibold tabular-nums" aria-label="Elapsed time">
        {fmt(seconds)}
      </span>
      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        aria-label={running ? 'Pause timer' : 'Start timer'}
        className="rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
      >
        {running ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
      {seconds > 0 && (
        <button
          type="button"
          onClick={() => {
            setRunning(false)
            setSeconds(0)
          }}
          aria-label="Reset timer"
          className="rounded-full p-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <RotateCcw className="size-3" />
        </button>
      )}
    </div>
  )
}
