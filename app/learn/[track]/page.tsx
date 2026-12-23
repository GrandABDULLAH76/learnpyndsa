import Link from 'next/link'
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
      'Learn to think in complexity, then work through arrays, hashing, trees, graphs, heaps and dynamic programming. Every concept is implemented in Python and paired with practice problems.',
    accent: 'text-dsa',
  },
}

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
      <div className="mt-10">
        {track === 'dsa' ? (
          <LanguageSwitch
            cppView={
              <ul className="space-y-2">
                {lessons.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/learn/dsa/${l.slug}`} className="block rounded-xl border border-border bg-card p-4 font-medium">
                      {l.title} <span className="text-sm text-dsa">· C++</span>
                    </Link>
                  </li>
                ))}
              </ul>
            }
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
