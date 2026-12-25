import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CPP_PROBLEMS } from '@/lib/cpp-problems'
import { LEVEL_LABEL } from '@/lib/types'
import { CppProblemWorkspace } from '@/components/cpp/cpp-problem-workspace'
import { SolveTimer } from '@/components/practice/solve-timer'
import { VisitTracker } from '@/components/site/visit-tracker'

export function generateStaticParams() {
  return CPP_PROBLEMS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const problem = CPP_PROBLEMS.find((p) => p.slug === slug)
  return problem ? { title: `${problem.title} (C++)`, description: `${problem.topic} C++ practice problem (${problem.level}).` } : {}
}

export default async function CppProblemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = CPP_PROBLEMS.findIndex((p) => p.slug === slug)
  if (index < 0) notFound()

  const problem = CPP_PROBLEMS[index]
  const next = CPP_PROBLEMS[index + 1]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <VisitTracker href={`/cpp/practice/${slug}`} title={`${problem.title} (C++)`} track="cpp" />
      <Link href="/cpp/practice" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" /> All problems
      </Link>
      <header className="mb-8 mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-sm text-muted-foreground">
            C++ · {problem.topic} · {LEVEL_LABEL[problem.level]}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{problem.title}</h1>
        </div>
        <SolveTimer />
      </header>
      <CppProblemWorkspace problem={problem} />
      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-border pt-6 text-sm">
        <Link href="/cpp" className="inline-flex items-center gap-1.5 hover:underline">
          <ArrowLeft className="size-3.5" /> Back to C++ lessons
        </Link>
        {next && (
          <Link href={`/cpp/practice/${next.slug}`} className="inline-flex items-center gap-1.5 hover:underline">
            Next: {next.title} <ArrowRight className="size-3.5" />
          </Link>
        )}
      </div>
    </div>
  )
}
