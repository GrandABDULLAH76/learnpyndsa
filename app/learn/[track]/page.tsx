import Link from 'next/link'
import { ArrowRight, Eye } from 'lucide-react'
import { LanguageSwitch } from '@/components/cpp/language-switch'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getLessons, groupByModule } from '@/lib/content'
import { TrackOutline } from '@/components/learn/track-outline'
import type { Track } from '@/lib/types'

const COPY: Record<Track, { title: string; blurb: string; accent: string }> = {
  python: {
    title: 'Python, from zero to advanced',
    blurb:
      'Start with variables and loops, build up through functions, classes and the standard library, then master generators, decorators, typing, concurrency and performance. Every code sample is editable and runnable.',
    accent: 'text-python',
  },
  dsa: {
    title: 'Data Structures & Algorithms',
    blurb:
      'Learn to think in complexity, then work through arrays, hashing, trees, graphs, heaps, tries, union-find, backtracking, greedy and dynamic programming. Every lesson includes runnable Python and C++20 examples.',
    accent: 'text-dsa',
  },
}

const VIZ_LINKS = [
  ['Big-O benchmark', 'big-o'],
  ['Sorting', 'sorting'],
  ['Binary search', 'binary-search'],
  ['Two pointers', 'two-pointers'],
  ['Sliding window', 'sliding-window'],
  ['Prefix sums', 'prefix-sums'],
  ['Recursion', 'recursion'],
  ['Linked list', 'linked-list'],
  ['Stacks & queues', 'stacks-queues'],
  ['Trees', 'trees'],
  ['Min-Heap', 'heaps'],
  ['BFS / DFS', 'bfs-dfs'],
  ['Dijkstra', 'dijkstra'],
  ['DP table', 'dp'],
]

export function generateStaticParams() {
  return [{ track: 'python' }, { track: 'dsa' }]
}

export async function generateMetadata({ params }: { params: Promise<{ track: string }> }): Promise<Metadata> {
  const { track } = await params
  if (track !== 'python' && track !== 'dsa') return {}
  return { title: COPY[track].title, description: COPY[track].blurb }
}

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params
  if (track !== 'python' && track !== 'dsa') notFound()
  const lessons = getLessons(track)
  const groups = groupByModule(lessons).map((g) => ({
    level: g.level,
    module: g.module,
    lessons: g.lessons.map((l) => ({ slug: l.slug, title: l.title, summary: l.summary, minutes: l.minutes })),
  }))
  const hours = Math.round(lessons.reduce((s, l) => s + l.minutes, 0) / 60)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <p className={`font-mono text-sm ${COPY[track].accent}`}>
        {lessons.length} lessons · about {hours} hours of reading and coding
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{COPY[track].title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{COPY[track].blurb}</p>

      {track === 'dsa' && (
        <section className="mt-8 rounded-2xl border border-dsa/30 bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-dsa/15 text-dsa">
                <Eye className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-semibold">Interactive Visualizers</h2>
                <p className="text-sm text-muted-foreground">Step through 14 core algorithms, structures, and live benchmarks.</p>
              </div>
            </div>
            <Link
              href="/learn/dsa/visualizers"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-dsa px-4 text-sm font-medium text-white transition hover:opacity-90"
            >
              Open lab <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {VIZ_LINKS.map(([label, id]) => (
              <Link
                key={id}
                href={`/learn/dsa/visualizers#${id}`}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground transition hover:border-dsa hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10">
        {track === 'dsa' ? (
          <LanguageSwitch
            hideLabel
            cppView={<TrackOutline track="dsa" groups={groups} badge="C++20" />}
          >
            <TrackOutline track={track} groups={groups} />
          </LanguageSwitch>
        ) : (
          <TrackOutline track={track} groups={groups} />
        )}
      </div>
    </div>
  )
}
