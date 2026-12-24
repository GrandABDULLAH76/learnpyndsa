'use client'

import Link from 'next/link'
import { ArrowRight, History } from 'lucide-react'
import { useProgress } from '@/lib/progress'

const TRACK_META = {
  python: { label: 'Python', cls: 'text-python bg-python/15' },
  dsa: { label: 'DSA', cls: 'text-dsa bg-dsa/15' },
  cpp: { label: 'C++', cls: 'text-cpp bg-cpp/15' },
  practice: { label: 'Practice', cls: 'text-success bg-success/15' },
  projects: { label: 'Project', cls: 'text-foreground bg-secondary' },
}

export function ContinueCard() {
  const progress = useProgress()
  const last = progress.lastVisited
  if (!last) return null

  const meta = TRACK_META[last.track] ?? TRACK_META.python
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      <Link
        href={last.href}
        className="card-hover flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card px-5 py-4"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-foreground">
            <History className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Continue where you left off</p>
            <p className="flex flex-wrap items-center gap-2 font-semibold">
              <span>{last.title}</span>
              <span className={`rounded-full px-2 py-0.5 text-[0.7rem] font-medium ${meta.cls}`}>{meta.label}</span>
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-python">
          Resume <ArrowRight className="size-4" />
        </span>
      </Link>
    </section>
  )
}
