import Link from 'next/link'
import type { Metadata } from 'next'
import { getProblems } from '@/lib/content'
import { ProblemList } from '@/components/practice/problem-list'

export const metadata: Metadata = {
  title: 'Practice problems',
  description: 'Solve Python and DSA problems in your browser. Your code runs against hidden-style test cases instantly, with hints and reference solutions.',
}

export default function PracticePage() {
  const problems = getProblems().map(({ slug, title, track, level, topic }) => ({ slug, title, track, level, topic }))
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Practice problems</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Write a function, press Run tests, and get instant feedback. Everything is checked in your browser, so there is nothing to install and no signup.
      </p>
      <div className="mt-10">
        <ProblemList problems={problems} />
      </div>
      <section className="mt-12 rounded-3xl border border-border bg-python/10 p-6">
        <h2 className="text-2xl font-semibold">C++ practice</h2>
        <p className="mt-2 text-muted-foreground">Write C++ and check it against tests.</p>
        <Link href="/cpp/practice" className="mt-3 inline-block font-semibold text-python">Solve C++ problems →</Link>
      </section>
    </div>
  )
}
