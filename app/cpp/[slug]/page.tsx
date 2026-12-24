import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import { Markdown } from '@/components/learn/markdown'
import { Quiz } from '@/components/learn/quiz'
import { CompleteButton } from '@/components/learn/complete-button'
import { CppIde } from '@/components/cpp/cpp-ide'
import { DoneMark } from '@/components/cpp/done-mark'
import { VisitTracker } from '@/components/site/visit-tracker'
import { CPP_LESSONS, getCppGroups } from '@/lib/cpp-lessons'
import { LEVEL_LABEL } from '@/lib/types'

export function generateStaticParams() {
  return CPP_LESSONS.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const lesson = CPP_LESSONS.find((l) => l.slug === slug)
  return lesson ? { title: `${lesson.title} (C++)`, description: lesson.text } : {}
}

export default async function CppLessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const i = CPP_LESSONS.findIndex((l) => l.slug === slug)
  if (i < 0) notFound()

  const lesson = CPP_LESSONS[i]
  const prev = CPP_LESSONS[i - 1]
  const next = CPP_LESSONS[i + 1]
  const groups = getCppGroups()

  const sidebar = (
    <nav aria-label="C++ lessons" className="space-y-5 text-sm">
      {groups.map((group) => (
        <div key={group.module}>
          <p className="mb-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.module}</p>
          <ul className="space-y-0.5">
            {group.lessons.map((l) => {
              const active = l.slug === slug
              return (
                <li key={l.slug}>
                  <Link
                    href={`/cpp/${l.slug}`}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-muted ${active ? 'bg-accent font-medium' : ''
                      }`}
                  >
                    <span className="truncate">{l.title}</span>
                    <DoneMark slug={`cpp/${l.slug}`} />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <VisitTracker href={`/cpp/${slug}`} title={lesson.title} track="cpp" />
      <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto lg:pr-2">
        <details className="rounded-xl border border-border bg-card p-3 lg:hidden">
          <summary className="cursor-pointer text-sm font-medium">All C++ lessons</summary>
          <div className="mt-3">{sidebar}</div>
        </details>
        <div className="hidden lg:block">
          <Link href="/cpp" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-3.5" /> C++ course
          </Link>
          {sidebar}
        </div>
      </aside>

      <article className="min-w-0 max-w-3xl">
        <header className="mb-8">
          <p className="font-mono text-sm text-cpp">
            C++ · {LEVEL_LABEL[lesson.level]} · {lesson.module}
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{lesson.title}</h1>
          <p className="mt-3 text-lg text-muted-foreground text-pretty">{lesson.text}</p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" /> {lesson.minutes} minute read. Edit and run the C++20 example below (Ctrl/Cmd + Enter).
          </p>
        </header>

        <Markdown>{lesson.content}</Markdown>

        <section className="mt-10">
          <h2 className="mb-3 text-2xl font-semibold tracking-tight">Try it yourself</h2>
          <CppIde key={slug} initial={lesson.code} draftKey={`cpp-lesson/${slug}`} minHeight="220px" />
        </section>

        <div className="mt-12 space-y-8">
          <Quiz key={slug} questions={lesson.quiz} />

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <CompleteButton kind="lessons" slug={`cpp/${slug}`} />
            <div className="flex flex-wrap gap-2">
              {prev && (
                <Link
                  href={`/cpp/${prev.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm hover:bg-muted"
                >
                  <ArrowLeft className="size-4" /> Previous
                </Link>
              )}
              {next ? (
                <Link
                  href={`/cpp/${next.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm hover:bg-muted"
                >
                  Next: {next.title} <ArrowRight className="size-4" />
                </Link>
              ) : (
                <Link
                  href="/cpp/practice"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-cpp px-3 text-sm font-medium text-white hover:opacity-90"
                >
                  Practice C++ <ArrowRight className="size-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
