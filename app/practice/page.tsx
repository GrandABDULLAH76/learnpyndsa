import type { Metadata } from 'next'
import { getProblems } from '@/lib/content'
import { CPP_PROBLEMS } from '@/lib/cpp-problems'
import { ProblemList, type ProblemRow } from '@/components/practice/problem-list'

export const metadata: Metadata = {
  title: 'Practice problems',
  description: 'Solve Python, C++, and DSA problems in your browser. Instant test cases, hints, and reference solutions with zero setup.',
}

export default function PracticePage() {
  const problems: ProblemRow[] = [
    ...getProblems().map(({ slug, title, track, level, topic }) => ({
      slug,
      progressKey: slug,
      href: `/practice/${slug}`,
      title,
      track,
      level,
      topic,
    })),
    ...CPP_PROBLEMS.map(({ slug, title, level, topic }) => ({
      slug,
      progressKey: `cpp/${slug}`,
      href: `/cpp/practice/${slug}`,
      title,
      track: 'cpp' as const,
      level,
      topic,
    })),
  ]

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Practice problems</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Solve Python, C++20, and DSA challenges right in your browser with instant test feedback, hints, and reference solutions.
      </p>
      <div className="mt-10">
        <ProblemList problems={problems} />
      </div>
    </div>
  )
}
