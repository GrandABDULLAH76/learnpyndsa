'use client'

import { Check, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { setDone, useProgress, type ProgressKind } from '@/lib/progress'

export function CompleteButton({ kind, slug, label = 'Mark as complete' }: { kind: ProgressKind; slug: string; label?: string }) {
  const progress = useProgress()
  const done = Boolean(progress[kind][slug])
  return (
    <Button
      variant={done ? 'secondary' : 'default'}
      size="lg"
      aria-pressed={done}
      onClick={() => setDone(kind, slug, !done)}
    >
      {done ? <Check className="text-success" /> : <Circle />}
      {done ? 'Completed' : label}
    </Button>
  )
}
