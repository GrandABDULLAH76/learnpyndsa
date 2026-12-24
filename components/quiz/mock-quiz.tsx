'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Check, Shuffle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface BankQuestion {
  id: string
  track: 'python' | 'cpp' | 'dsa'
  lessonTitle: string
  lessonHref: string
  q: string
  options: string[]
  answer: number
  explain: string
}

function seededPick<T>(arr: T[], count: number, seed: number): T[] {
  const copy = [...arr]
  let s = seed + 1
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0
    const j = s % (i + 1)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, count)
}

export function MockQuiz({ bank }: { bank: BankQuestion[] }) {
  const [track, setTrack] = useState<'all' | 'python' | 'cpp' | 'dsa'>('all')
  const [round, setRound] = useState(1)
  const [picked, setPicked] = useState<Record<string, number>>({})

  const pool = useMemo(() => (track === 'all' ? bank : bank.filter((q) => q.track === track)), [bank, track])
  const questions = useMemo(() => seededPick(pool, Math.min(10, pool.length), round + track.length * 17), [pool, round, track])

  const answered = questions.filter((q) => picked[q.id] !== undefined).length
  const correct = questions.filter((q) => picked[q.id] === q.answer).length
  const finished = questions.length > 0 && answered === questions.length

  function reset(nextTrack = track) {
    setTrack(nextTrack)
    setPicked({})
    setRound((r) => r + 1)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter quiz track">
          {([
            ['all', 'Mixed (All)'],
            ['python', 'Python'],
            ['cpp', 'C++20'],
            ['dsa', 'DSA'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={track === id}
              onClick={() => reset(id)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm font-medium transition',
                track === id ? 'border-foreground bg-foreground text-background' : 'border-border bg-card hover:bg-muted',
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" onClick={() => reset()}>
          <Shuffle /> New 10-question set
        </Button>
      </div>

      {finished && (
        <div className="rounded-2xl border border-success/40 bg-success/10 p-5">
          <p className="text-lg font-semibold">
            Score: {correct} / {questions.length} ({Math.round((correct / questions.length) * 100)}%)
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {correct === questions.length
              ? 'Clean sweep! Try another set or switch tracks.'
              : 'Review any missed questions below using the linked lessons.'}
          </p>
        </div>
      )}

      <ol className="space-y-6">
        {questions.map((q, qi) => {
          const choice = picked[q.id]
          const done = choice !== undefined
          return (
            <li key={q.id} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs uppercase text-muted-foreground">
                  Question {qi + 1} · {q.track.toUpperCase()}
                </span>
                <Link href={q.lessonHref} className="inline-flex items-center gap-1 text-xs text-python hover:underline">
                  {q.lessonTitle} <ArrowRight className="size-3" />
                </Link>
              </div>
              <p className="mt-2 font-medium leading-snug">{q.q}</p>
              <div className="mt-3 grid gap-2" role="radiogroup" aria-label={q.q}>
                {q.options.map((opt, oi) => {
                  const isChoice = choice === oi
                  const isAnswer = q.answer === oi
                  return (
                    <button
                      key={oi}
                      type="button"
                      role="radio"
                      aria-checked={isChoice}
                      disabled={done}
                      onClick={() => setPicked((p) => ({ ...p, [q.id]: oi }))}
                      className={cn(
                        'flex items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors',
                        !done && 'hover:bg-muted',
                        done && isAnswer && 'border-success/60 bg-success/10',
                        done && isChoice && !isAnswer && 'border-destructive/60 bg-destructive/10',
                        done && !isChoice && !isAnswer && 'opacity-60',
                      )}
                    >
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
                        {done && isAnswer && <Check className="size-4 text-success" aria-hidden="true" />}
                        {done && isChoice && !isAnswer && <X className="size-4 text-destructive" aria-hidden="true" />}
                      </span>
                      <span className="font-mono text-[0.8125rem] leading-relaxed">{opt}</span>
                    </button>
                  )
                })}
              </div>
              {done && (
                <p className="mt-3 rounded-lg bg-muted px-3.5 py-2.5 text-sm leading-relaxed text-muted-foreground">
                  {choice === q.answer ? 'Correct. ' : 'Not quite. '}
                  {q.explain}
                </p>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
