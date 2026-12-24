'use client'

import Link from 'next/link'
import { ArrowRight, RefreshCw } from 'lucide-react'
import { useProgress } from '@/lib/progress'

interface ReviewCandidate {
  key: string
  label: string
  href: string
  daysAgo: number
}

function toHref(kind: 'problems' | 'lessons', slug: string): { label: string; href: string } {
  if (kind === 'problems') {
    if (slug.startsWith('cpp/')) {
      const s = slug.slice(4)
      return { label: `${s.replace(/-/g, ' ')} (C++)`, href: `/cpp/practice/${s}` }
    }
    return { label: slug.replace(/-/g, ' '), href: `/practice/${slug}` }
  }
  if (slug.startsWith('cpp/')) {
    const s = slug.slice(4)
    return { label: `${s.replace(/-/g, ' ')} (C++)`, href: `/cpp/${s}` }
  }
  const [track, s] = slug.split('/')
  return { label: `${(s ?? slug).replace(/-/g, ' ')} (${track.toUpperCase()})`, href: `/learn/${track}/${s ?? slug}` }
}

export function DailyReview() {
  const progress = useProgress()
  const now = Date.now()
  const solvedAt = progress.solvedAt ?? {}

  const candidates: ReviewCandidate[] = [
    ...Object.keys(progress.problems).map((slug) => {
      const ts = solvedAt[`problems:${slug}`] ?? 0
      const daysAgo = ts ? Math.floor((now - ts) / 86400000) : 7
      return { key: `p:${slug}`, ...toHref('problems', slug), daysAgo }
    }),
    ...Object.keys(progress.lessons).map((slug) => {
      const ts = solvedAt[`lessons:${slug}`] ?? 0
      const daysAgo = ts ? Math.floor((now - ts) / 86400000) : 7
      return { key: `l:${slug}`, ...toHref('lessons', slug), daysAgo }
    }),
  ].sort((a, b) => b.daysAgo - a.daysAgo)

  if (candidates.length === 0) return null

  const picks = candidates.slice(0, 2)

  return (
    <section className="mt-8 rounded-2xl border border-dsa/30 bg-dsa/5 p-5">
      <div className="flex items-center gap-2">
        <RefreshCw className="size-4 text-dsa" aria-hidden="true" />
        <h2 className="font-semibold">Daily spaced-repetition review</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Revisit past problems or lessons to lock them into long-term memory.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {picks.map((item) => (
          <li key={item.key}>
            <Link
              href={item.href}
              className="card-hover flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm transition hover:bg-muted"
            >
              <div className="min-w-0">
                <p className="truncate font-medium capitalize">{item.label}</p>
                <p className="text-xs text-muted-foreground">
                  {item.daysAgo >= 1 ? `Completed ${item.daysAgo}d ago` : 'Completed today'}
                </p>
              </div>
              <ArrowRight className="size-4 shrink-0 text-dsa" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
