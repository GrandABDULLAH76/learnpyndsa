import { HeroShowcase } from '@/components/site/hero-backdrop'
import { Typewriter } from '@/components/site/typewriter'
import { PythonTips } from '@/components/site/python-tips'
import Link from 'next/link'
import { ArrowRight, BookOpen, Code2, Dumbbell, Hammer, LineChart, ShieldCheck } from 'lucide-react'
import { getLessons, getProblems, getProjects } from '@/lib/content'
import { StaticCode } from '@/components/learn/static-code'

const DEMO = `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]`

export default function HomePage() {
  const python = getLessons('python').length
  const dsa = getLessons('dsa').length
  const problems = getProblems().length
  const projects = getProjects().length

  const features = [
    { icon: Code2, title: 'Run code in every lesson', body: 'Each example is editable and executes real Python in your browser. No installs, no setup.' },
    { icon: Dumbbell, title: 'Practice with instant tests', body: 'Solve problems against test cases, unlock hints one at a time and compare with a reference solution.' },
    { icon: Hammer, title: 'Projects that matter', body: 'Build games, tools and data programs with milestones and stretch goals.' },
    { icon: LineChart, title: 'Track your progress', body: 'Completion and code drafts are saved privately in your browser. No account required.' },
    { icon: BookOpen, title: 'Beginner to advanced', body: 'A single ordered path covering syntax, OOP, generators, complexity, graphs and dynamic programming.' },
    { icon: ShieldCheck, title: 'Free, forever', body: 'No paywall, no signup, no tracking of your code. It never leaves your device.' },
  ]

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 size-[30rem] rounded-full bg-python/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 size-[30rem] rounded-full bg-dsa/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="min-w-0">
            <p className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium">✨ Free · No signup · Runs in your browser</p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-6xl">
              Learn <span className="text-python">Python</span> and <span className="text-dsa">DSA</span> by writing code.
            </h1>
            <Typewriter />
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Read a short lesson, run the code, solve a problem and watch your progress grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/learn/python" className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5">
                Start learning <ArrowRight className="size-4" />
              </Link>
              <Link href="/playground" className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 font-semibold transition hover:-translate-y-0.5">
                <Code2 className="size-4" /> Try the editor
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-8">
              {[[python + dsa, 'Lessons'], [problems, 'Problems'], [projects, 'Projects']].map(([n, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-3xl font-bold tabular-nums">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0 rounded-2xl border border-border bg-card p-3 shadow-2xl lg:rotate-1">
            <div className="mb-3 flex gap-1.5" aria-hidden="true">
              <span className="size-3 rounded-full bg-destructive" />
              <span className="size-3 rounded-full bg-dsa" />
              <span className="size-3 rounded-full bg-success" />
            </div>
            <HeroShowcase>
              <StaticCode code={DEMO} language="python" />
            </HeroShowcase>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Choose your path</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Link href="/learn/python" className="group relative overflow-hidden rounded-3xl border border-border bg-python/10 p-8 transition hover:-translate-y-1 hover:shadow-xl">
            <span className="rounded-full bg-python px-3 py-1 text-xs font-semibold text-white">{python} lessons</span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight">Python</h3>
            <p className="mt-2 text-muted-foreground">From your first line to classes, decorators and testing.</p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-python">
              Start learning <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link href="/learn/dsa" className="group relative overflow-hidden rounded-3xl border border-border bg-dsa/10 p-8 transition hover:-translate-y-1 hover:shadow-xl">
            <span className="rounded-full bg-dsa px-3 py-1 text-xs font-semibold text-white">{dsa} lessons</span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight">Data Structures &amp; Algorithms</h3>
            <p className="mt-2 text-muted-foreground">Arrays, hashing, trees, graphs and dynamic programming.</p>
            <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-dsa">
              Start learning <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Everything you need</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="inline-flex rounded-xl bg-python/15 p-3 text-python">
                <f.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <PythonTips />

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl bg-primary px-6 py-10 text-primary-foreground sm:px-10">
          <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Not sure where to begin?</h2>
          <p className="mt-2 max-w-xl text-primary-foreground/80">The roadmap shows exactly what to learn, in what order, and how to know you are ready for the next stage.</p>
          <Link
            href="/roadmap"
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-background px-4 text-sm font-medium text-foreground hover:opacity-90"
          >
            See the roadmap <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
