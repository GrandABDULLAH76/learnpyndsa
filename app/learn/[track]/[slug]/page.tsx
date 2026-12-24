import { LanguageSwitch } from '@/components/cpp/language-switch'
import { DsaVisualizer } from '@/components/dsa/dsa-visualizer'
import { VisitTracker } from '@/components/site/visit-tracker'
import { CPP_EXAMPLES } from '@/lib/cpp-examples'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Clock, Dumbbell } from 'lucide-react'
import { getLesson, getLessons, getProblems, groupByModule } from '@/lib/content'
import { LEVEL_LABEL, TRACK_LABEL } from '@/lib/types'
import { Markdown } from '@/components/learn/markdown'
import { Quiz } from '@/components/learn/quiz'
import { CompleteButton } from '@/components/learn/complete-button'
import { LessonSidebar } from '@/components/learn/lesson-sidebar'
import { LessonKeyboardNav } from '@/components/learn/lesson-keyboard-nav'

export function generateStaticParams() {
  return getLessons().map((l) => ({ track: l.track, slug: l.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ track: string; slug: string }> }): Promise<Metadata> {
  const { track, slug } = await params
  if (track !== 'python' && track !== 'dsa') return {}
  const lesson = getLesson(track, slug)
  return lesson ? { title: lesson.title, description: lesson.summary } : {}
}

export default async function LessonPage({ params }: { params: Promise<{ track: string; slug: string }> }) {
  const { track, slug } = await params
  if (track !== 'python' && track !== 'dsa') notFound()
  const lesson = getLesson(track, slug)
  if (!lesson) notFound()

  const lessons = getLessons(track)
  const index = lessons.findIndex((l) => l.slug === slug)
  const prev = lessons[index - 1]
  const next = lessons[index + 1]
  const groups = groupByModule(lessons).map((g) => ({
    level: g.level,
    module: g.module,
    lessons: g.lessons.map((l) => ({ slug: l.slug, title: l.title, summary: l.summary, minutes: l.minutes })),
  }))
  const problems = getProblems().filter((p) => lesson.practice?.includes(p.slug) || p.lesson === slug)

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <VisitTracker href={`/learn/${track}/${slug}`} title={lesson.title} track={track} />
      <LessonKeyboardNav
        prevHref={prev ? `/learn/${track}/${prev.slug}` : undefined}
        nextHref={next ? `/learn/${track}/${next.slug}` : undefined}
      />
      <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto lg:pr-2">
        <details className="rounded-xl border border-border bg-card p-3 lg:hidden">
          <summary className="cursor-pointer text-sm font-medium">All {TRACK_LABEL[track]} lessons</summary>
          <div className="mt-3">
            <LessonSidebar track={track} groups={groups} current={slug} />
          </div>
        </details>
        <div className="hidden lg:block">
          <Link href={`/learn/${track}`} className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-3.5" /> {TRACK_LABEL[track]}
          </Link>
          <LessonSidebar track={track} groups={groups} current={slug} />
        </div>
      </aside>

      <article className="min-w-0 max-w-3xl">
        <header className="mb-8">
          <p className="font-mono text-sm text-muted-foreground">
            {LEVEL_LABEL[lesson.level]} · {lesson.module}
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{lesson.title}</h1>
          <p className="mt-3 text-lg text-muted-foreground text-pretty">{lesson.summary}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" /> {lesson.minutes} minute read. Edit any example and press Run (or Ctrl/Cmd + Enter).
          </p>
        </header>

        {track === 'dsa' && <DsaVisualizer slug={slug} />}

        {track === 'dsa' && CPP_EXAMPLES[slug] ? (
          <LanguageSwitch key={slug} code={CPP_EXAMPLES[slug]}>
            <Markdown>{lesson.content}</Markdown>
          </LanguageSwitch>
        ) : (
          <Markdown>{lesson.content}</Markdown>
        )}

        <div className="mt-12 space-y-8">
          <Quiz questions={lesson.quiz} />

          {problems.length > 0 && (
            <section aria-labelledby="practice-heading" className="rounded-2xl border border-border bg-card p-5 sm:p-7">
              <h2 id="practice-heading" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                <Dumbbell className="size-5" aria-hidden="true" /> Practice this lesson
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {problems.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/practice/${p.slug}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border px-3.5 py-2.5 text-sm hover:bg-muted"
                    >
                      <span className="font-medium">{p.title}</span>
                      <span className="text-xs capitalize text-muted-foreground">{p.level}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <CompleteButton kind="lessons" slug={`${track}/${slug}`} />
            <div className="flex gap-2">
              {prev && (
                <Link
                  href={`/learn/${track}/${prev.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm hover:bg-muted"
                >
                  <ArrowLeft className="size-4" /> Previous
                </Link>
              )}
              {next && (
                <Link
                  href={`/learn/${track}/${next.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm hover:bg-muted"
                >
                  Next: {next.title} <ArrowRight className="size-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
