import Link from 'next/link'
import { DoneMark } from '@/components/cpp/done-mark'
import { CPP_LESSONS } from '@/lib/cpp-lessons'

export const metadata = { title: 'C++, from zero to advanced' }

export default function CppPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-sm text-python">{CPP_LESSONS.length} lessons</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">C++, from zero to advanced</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Start with your first program and build up to classes, templates, memory and the STL.</p>
      {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
        <section key={level} className="mt-10">
          <h2 className="text-2xl font-semibold">{level}</h2>
          <ul className="mt-4 space-y-2">
            {CPP_LESSONS.filter((l) => l.level === level).map((l) => (
              <li key={l.slug}>
                <Link href={`/cpp/${l.slug}`} className="block rounded-xl border border-border bg-card p-4">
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
