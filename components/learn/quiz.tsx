'use client'

import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { QuizQuestion } from '@/lib/types'

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({})
  const answered = Object.keys(picked).length
  const correct = questions.filter((q, i) => picked[i] === q.answer).length

  if (questions.length === 0) return null

  return (
    <section aria-labelledby="quiz-heading" className="rounded-2xl border border-border bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="quiz-heading" className="text-xl font-semibold tracking-tight">
          Check your understanding
        </h2>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {answered === questions.length ? `${correct} of ${questions.length} correct` : `${answered} of ${questions.length} answered`}
        </p>
      </div>
      <ol className="mt-5 space-y-7">
        {questions.map((q, qi) => {
          const choice = picked[qi]
          const done = choice !== undefined
          return (
            <li key={qi}>
              <p className="font-medium leading-snug">
                <span className="mr-2 font-mono text-sm text-muted-foreground">{qi + 1}.</span>
                {q.q}
              </p>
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
                      onClick={() => setPicked((p) => ({ ...p, [qi]: oi }))}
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
    </section>
  )
}
