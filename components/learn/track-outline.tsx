'use client'

import Link from 'next/link'
import { Check, Clock } from 'lucide-react'
import { useProgress } from '@/lib/progress'
import { LEVEL_LABEL, type Level } from '@/lib/types'
import { ProgressBar } from './progress-bar'
import { cn } from '@/lib/utils'

export type OutlineTrack = 'python' | 'dsa' | 'cpp'

export interface OutlineLesson {
  slug: string
  title: string
  summary: string
  minutes: number
}

export interface OutlineGroup {
  level: Level
  module: string
  lessons: OutlineLesson[]
}

const TONE: Record<OutlineTrack, string> = {
  python: 'bg-python',
  dsa: 'bg-dsa',
  cpp: 'bg-cpp',
}

export function TrackOutline({
  track,
  groups,
  badge,
}: {
  track: OutlineTrack
  groups: OutlineGroup[]
  badge?: string
}) {
  const progress = useProgress()
  const all = groups.flatMap((g) => g.lessons)
  const done = all.filter((l) => progress.lessons[`${track}/${l.slug}`]).length
  const tone = TONE[track]
  const hrefFor = (slug: string) => (track === 'cpp' ? `/cpp/${slug}` : `/learn/${track}/${slug}`)
  const nextUp = all.find((l) => !progress.lessons[`${track}/${l.slug}`]) ?? all[0]

  let lastLevel: Level | null = null

  return (
    <div>
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">Your progress</p>
            <p className="text-2xl font-semibold tabular-nums">
              {done} <span className="text-muted-foreground">/ {all.length} lessons</span>
            </p>
          </div>
          {nextUp && (
            <Link
              href={hrefFor(nextUp.slug)}
              className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/85"
            >
              {done === 0 ? 'Start the first lesson' : done === all.length ? 'Review from the start' : 'Continue learning'}
            </Link>
          )}
        </div>
        <ProgressBar value={done} total={all.length} tone={tone} className="mt-4" />
      </div>

      <div className="mt-10 space-y-10">
        {groups.map((group, gi) => {
          const showLevel = group.level !== lastLevel
          lastLevel = group.level
          const groupDone = group.lessons.filter((l) => progress.lessons[`${track}/${l.slug}`]).length
          return (
            <section key={gi} aria-label={group.module}>
              {showLevel && (
                <h2 className="mb-6 mt-14 border-b border-border pb-3 text-3xl font-semibold tracking-tight first:mt-0">
                  {LEVEL_LABEL[group.level]}
                </h2>
              )}
              <div className="mb-3 flex items-baseline justify-between">
                <h3 className="text-lg font-semibold">{group.module}</h3>
                <span className="text-sm tabular-nums text-muted-foreground">
                  {groupDone}/{group.lessons.length}
                </span>
              </div>
              <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                {group.lessons.map((lesson) => {
                  const isDone = Boolean(progress.lessons[`${track}/${lesson.slug}`])
                  return (
                    <li key={lesson.slug}>
                      <Link href={hrefFor(lesson.slug)} className="group flex items-start gap-4 px-4 py-3.5 transition-colors hover:bg-muted">
                        <span
                          className={cn(
                            'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border',
                            isDone ? 'border-success bg-success text-background' : 'border-border text-transparent',
                          )}
                          aria-hidden="true"
                        >
                          <Check className="size-3.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2 font-medium group-hover:underline">
                            <span>{lesson.title}</span>
                            {badge && (
                              <span className="rounded-full bg-cpp/15 px-2 py-0.5 text-[0.65rem] font-semibold text-cpp">
                                {badge}
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-sm text-muted-foreground">{lesson.summary}</span>
                        </span>
                        <span className="hidden shrink-0 items-center gap-1 text-sm text-muted-foreground sm:flex">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {lesson.minutes} min
                        </span>
                        <span className="sr-only">{isDone ? 'Completed' : 'Not completed'}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
