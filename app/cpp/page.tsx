import Link from 'next/link'
import { ArrowRight, Dumbbell } from 'lucide-react'
import { DoneMark } from '@/components/cpp/done-mark'
import { CPP_LESSONS, getCppGroups } from '@/lib/cpp-lessons'
import { CPP_PROBLEMS } from '@/lib/cpp-problems'
import { LEVEL_LABEL } from '@/lib/types'

export const metadata = {
  title: 'C++, from zero to advanced',
  description: 'Learn modern C++20 in your browser — types, pointers, classes, STL, templates, smart pointers, and practice problems.',
}

export default function CppPage() {
  const groups = getCppGroups()
  const hours = Math.max(1, Math.round(CPP_LESSONS.reduce((s, l) => s + l.minutes, 0) / 60))

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-3xl border border-cpp/30 bg-gradient-to-br from-cpp/15 via-card to-python/10 p-8">
        <p className="font-mono text-sm text-cpp">
          {CPP_LESSONS.length} lessons · {CPP_PROBLEMS.length} problems · ~{hours} hours
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">C++, from zero to advanced</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Compile and run real C++20 in your browser with Clang WASM. Build up from your first program to vectors, pointers, OOP, STL containers, smart pointers, and lambdas.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/cpp/${CPP_LESSONS[0].slug}`}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-cpp px-5 font-semibold text-white transition hover:opacity-90"
          >
            Start C++ <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/cpp/practice"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 font-semibold transition hover:bg-muted"
          >
            <Dumbbell className="size-4" /> C++ practice ({CPP_PROBLEMS.length})
          </Link>
        </div>
      </div>

      {groups.map((group) => (
        <section key={group.module} className="mt-12">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-2xl font-semibold tracking-tight">{group.module}</h2>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{LEVEL_LABEL[group.level]}</span>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {group.lessons.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/cpp/${l.slug}`}
                  className="card-hover block h-full rounded-2xl border border-l-4 border-border border-l-cpp bg-card p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">
                      {l.title}
                      <DoneMark slug={`cpp/${l.slug}`} />
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">{l.minutes}m</span>
                  </div>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
