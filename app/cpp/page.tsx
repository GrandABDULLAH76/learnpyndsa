import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { TrackOutline } from '@/components/learn/track-outline'
import { getCppGroups, CPP_LESSONS } from '@/lib/cpp-lessons'
import { CPP_PROBLEMS } from '@/lib/cpp-problems'

export const metadata = {
  title: 'C++, from zero to advanced',
  description: 'Learn modern C++20 in your browser — types, pointers, classes, STL, templates, smart pointers, and practice problems.',
}

export default function CppPage() {
  const groups = getCppGroups().map((g) => ({
    level: g.level,
    module: g.module,
    lessons: g.lessons.map((l) => ({
      slug: l.slug,
      title: l.title,
      summary: l.text,
      minutes: l.minutes,
    })),
  }))
  const hours = Math.max(1, Math.round(CPP_LESSONS.reduce((s, l) => s + l.minutes, 0) / 60))

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-sm text-cpp">
        {CPP_LESSONS.length} lessons · about {hours} hours of reading and coding
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">C++, from zero to advanced</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Start with variables and loops, build up through vectors, pointers, classes and the STL, then master inheritance, templates, smart pointers and lambdas. Every code sample compiles and runs as C++20 in your browser.
      </p>
      <div className="mt-5">
        <Link
          href="/cpp/practice"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-cpp hover:underline"
        >
          Jump to C++ practice ({CPP_PROBLEMS.length} problems) <ArrowRight className="size-3.5" />
        </Link>
      </div>
      <div className="mt-10">
        <TrackOutline track="cpp" groups={groups} />
      </div>
    </div>
  )
}
