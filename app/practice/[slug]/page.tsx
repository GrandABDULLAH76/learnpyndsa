import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getProblem, getProblems } from '@/lib/content'
import { DSA_CPP_VARIANTS } from '@/lib/dsa-cpp-problems'
import { LEVEL_LABEL } from '@/lib/types'
import { Markdown } from '@/components/learn/markdown'
import { ProblemWorkspace } from '@/components/practice/problem-workspace'
import { SolveTimer } from '@/components/practice/solve-timer'
import { VisitTracker } from '@/components/site/visit-tracker'

export function generateStaticParams() {
  return getProblems().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const problem = getProblem(slug)
  return problem ? { title: problem.title, description: `${problem.topic} practice problem (${problem.level}).` } : {}
}

export default async function ProblemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const problem = getProblem(slug)
  if (!problem) notFound()

  const all = getProblems()
  const index = all.findIndex((p) => p.slug === slug)
  const next = all[index + 1]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <VisitTracker href={`/practice/${slug}`} title={problem.title} track="practice" />
      <Link href="/practice" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" /> All problems
      </Link>
      <header className="mb-8 mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-sm text-muted-foreground">
            {problem.track === 'python' ? 'Python' : 'DSA'} · {problem.topic} · {LEVEL_LABEL[problem.level]}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{problem.title}</h1>
        </div>
        <SolveTimer />
      </header>
      <ProblemWorkspace
        problem={{
          slug: problem.slug,
          fn: problem.fn,
          starter: problem.starter,
          tests: problem.tests,
          hints: problem.hints,
          solution: problem.solution,
          unordered: problem.unordered,
        }}
        description={<Markdown>{problem.description}</Markdown>}
        cppVariant={DSA_CPP_VARIANTS[slug]}
      />
      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-border pt-6 text-sm">
        {problem.lesson ? (
          <Link href={`/learn/${problem.track}/${problem.lesson}`} className="inline-flex items-center gap-1.5 hover:underline">
            <ArrowLeft className="size-3.5" /> Review the related lesson
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/practice/${next.slug}`} className="inline-flex items-center gap-1.5 hover:underline">
            Next: {next.title} <ArrowRight className="size-3.5" />
          </Link>
        )}
      </div>
    </div>
  )
}
