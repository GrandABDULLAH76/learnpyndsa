import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getProblems } from '@/lib/content'
import { CPP_PROBLEMS } from '@/lib/cpp-problems'
import { ProblemList, type ProblemRow } from '@/components/practice/problem-list'

export const metadata = {
  title: 'C++ practice',
  description: 'Solve beginner to advanced C++20 problems with instant Clang WASM test judging, hints, and reference solutions.',
}

export default function CppPracticePage() {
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
      <Link href="/cpp" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" /> C++ course
      </Link>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">C++ practice</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Read input from <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-sm">cin</code> and print to{' '}
        <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-sm">cout</code>. Everything compiles and checks in your browser.
      </p>
      <div className="mt-10">
        <ProblemList problems={problems} defaultTrack="cpp" />
      </div>
    </div>
  )
}
