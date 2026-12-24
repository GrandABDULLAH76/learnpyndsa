'use client'

import Link from 'next/link'
import { Check, Eye } from 'lucide-react'
import { useProgress } from '@/lib/progress'
import { cn } from '@/lib/utils'
import type { OutlineGroup, OutlineTrack } from './track-outline'

export function LessonSidebar({
  track,
  groups,
  current,
}: {
  track: OutlineTrack
  groups: OutlineGroup[]
  current: string
}) {
  const progress = useProgress()
  const hrefFor = (slug: string) => (track === 'cpp' ? `/cpp/${slug}` : `/learn/${track}/${slug}`)

  return (
    <nav aria-label="Lessons" className="space-y-5 text-sm">
      {track === 'dsa' && (
        <div>
          <p className="mb-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Interactive Lab</p>
          <Link
            href="/learn/dsa/visualizers"
            className={cn(
              'flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-muted',
              current === '__visualizers__' && 'bg-accent font-medium text-dsa',
            )}
          >
            <Eye className="size-4 shrink-0 text-dsa" aria-hidden="true" />
            <span className="truncate">All DSA visualizers</span>
          </Link>
        </div>
      )}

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
                    href={hrefFor(lesson.slug)}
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
