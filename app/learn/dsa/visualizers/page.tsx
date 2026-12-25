import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Box } from 'lucide-react'
import { getLessons, groupByModule } from '@/lib/content'
import { LessonSidebar } from '@/components/learn/lesson-sidebar'
import { VisualizersLab } from '@/components/dsa/visualizers-lab'

export const metadata: Metadata = {
  title: 'DSA Visualizers',
  description: 'Interactive step-by-step visualizers for sorting, binary search, two pointers, sliding window, stacks, queues, BFS/DFS, and dynamic programming.',
}

export default function DsaVisualizersPage() {
  const lessons = getLessons('dsa')
  const groups = groupByModule(lessons).map((g) => ({
    level: g.level,
    module: g.module,
    lessons: g.lessons.map((l) => ({ slug: l.slug, title: l.title, summary: l.summary, minutes: l.minutes })),
  }))

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto lg:pr-2">
        <details className="rounded-xl border border-border bg-card p-3 lg:hidden">
          <summary className="cursor-pointer text-sm font-medium">All DSA lessons</summary>
          <div className="mt-3">
            <LessonSidebar track="dsa" groups={groups} current="__visualizers__" />
          </div>
        </details>
        <div className="hidden lg:block">
          <Link href="/learn/dsa" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-3.5" /> Data Structures &amp; Algorithms
          </Link>
          <LessonSidebar track="dsa" groups={groups} current="__visualizers__" />
        </div>
      </aside>

      <div className="min-w-0">
        <header className="mb-10">
          <p className="font-mono text-sm text-dsa">Interactive Lab · 14 visualizers</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">DSA Visualizers</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground text-pretty">
            See every core algorithm and data structure move step by step. Play, pause, or step forward alongside the lessons.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cpp/30 bg-cpp/10 p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cpp text-white">
                <Box className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold">NEW: 3D DSA Studio &amp; C++ Execution Tracer</p>
                <p className="text-sm text-muted-foreground">Explore arrays, trees, AVL, heaps, graphs &amp; live C++ step-by-step tracing in 3D.</p>
              </div>
            </div>
            <Link
              href="/studio"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-cpp px-4 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Launch 3D Studio <ArrowRight className="size-4" />
            </Link>
          </div>
        </header>
        <VisualizersLab />
      </div>
    </div>
  )
}
