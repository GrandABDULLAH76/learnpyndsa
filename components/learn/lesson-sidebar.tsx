'use client'

import Link from 'next/link'
import { Check } from 'lucide-react'
import { useProgress } from '@/lib/progress'
import { cn } from '@/lib/utils'
import type { Track } from '@/lib/types'
import type { OutlineGroup } from './track-outline'

export function LessonSidebar({ track, groups, current }: { track: Track; groups: OutlineGroup[]; current: string }) {
  const progress = useProgress()
  return (
    <nav aria-label="Lessons" className="space-y-5 text-sm">
      {groups.map((group, gi) => (
        <div key={gi}>
          <p className="mb-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.module}</p>
          <ul className="space-y-0.5">
            {group.lessons.map((lesson) => {
              const done = Boolean(progress.lessons[`${track}/${lesson.slug}`])
              const active = lesson.slug === current
              return (
                <li key={lesson.slug}>
                  <Link
                    href={`/learn/${track}/${lesson.slug}`}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-muted',
                      active && 'bg-accent font-medium',
                    )}
                  >
                    <span
                      className={cn(
                        'flex size-4 shrink-0 items-center justify-center rounded-full border',
                        done ? 'border-success bg-success text-background' : 'border-border',
                      )}
                      aria-hidden="true"
                    >
                      {done && <Check className="size-3" />}
                    </span>
                    <span className="truncate">{lesson.title}</span>
                    {done && <span className="sr-only">(completed)</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
