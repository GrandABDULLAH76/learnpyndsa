import Link from 'next/link'
import { DoneMark } from '@/components/cpp/done-mark'
import { CPP_LESSONS } from '@/lib/cpp-lessons'

export const metadata = { title: 'C++, from zero to advanced' }

export default function CppPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-3xl border border-border bg-gradient-to-br from-python/25 to-dsa/20 p-8">
      <p className="font-mono text-sm text-python">{CPP_LESSONS.length} lessons</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">C++, from zero to advanced</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Start with your first program and build up to classes, templates, memory and the STL.</p>
        <Link href="/cpp/practice" className="mt-6 inline-block rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Practice C++</Link>
      </div>
      {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
        <section key={level} className="mt-10">
          <h2 className="text-2xl font-semibold">{level}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {CPP_LESSONS.filter((l) => l.level === level).map((l) => (
              <li key={l.slug}>
                <Link href={`/cpp/${l.slug}`} className="block h-full rounded-2xl border border-l-4 border-border border-l-python bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <span className="font-medium">{l.title}<DoneMark slug={`cpp/${l.slug}`} /></span>
                  <span className="mt-1 block text-sm text-muted-foreground">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
