import { ContinueCard } from '@/components/site/continue-card'
import { PythonTips } from '@/components/site/python-tips'
import Link from 'next/link'
import { ArrowRight, BookOpen, Code2, Dumbbell, Hammer, LineChart, ShieldCheck } from 'lucide-react'
import { getLessons, getProblems, getProjects } from '@/lib/content'
import { CPP_LESSONS } from '@/lib/cpp-lessons'
import { CPP_PROBLEMS } from '@/lib/cpp-problems'
import { StaticCode } from '@/components/learn/static-code'

const DEMO_PY = `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]`

export default function HomePage() {
  const python = getLessons('python').length
  const dsa = getLessons('dsa').length
  const cpp = CPP_LESSONS.length
  const totalLessons = python + dsa + cpp
  const totalProblems = getProblems().length + CPP_PROBLEMS.length
  const projects = getProjects().length

  const paths = [
    {
      href: '/learn/python',
      title: 'Python',
      badge: `${python} lessons`,
      body: 'From your first print() to OOP, generators, decorators, async, and testing.',
      bg: 'bg-python/10 border-python/25 hover:border-python',
      pill: 'bg-python text-white',
      accent: 'text-python',
    },
    {
      href: '/cpp',
      title: 'C++',
      badge: `${cpp} lessons`,
      body: 'Modern C++20 compiled in your browser — types, pointers, STL, templates, and smart pointers.',
      bg: 'bg-cpp/10 border-cpp/25 hover:border-cpp',
      pill: 'bg-cpp text-white',
      accent: 'text-cpp',
    },
    {
      href: '/learn/dsa',
      title: 'Data Structures & Algorithms',
      badge: `${dsa} lessons`,
      body: 'Interactive visualizers plus Python & C++ code for arrays, trees, graphs, and DP.',
      bg: 'bg-dsa/10 border-dsa/25 hover:border-dsa',
      pill: 'bg-dsa text-white',
      accent: 'text-dsa',
    },
  ]

  const features = [
    { icon: Code2, title: 'Real Python & C++ in the browser', body: 'Syntax-highlighted CodeMirror editors run Python (Pyodide) and C++20 (Clang WASM) with zero installs.' },
    { icon: Dumbbell, title: 'Practice with instant tests', body: 'Solve graded beginner-to-advanced problems with hints, reference solutions, and automatic draft saving.' },
    { icon: Hammer, title: 'Interactive visualizers & projects', body: 'Step through sorting, binary search, stacks, queues, and BFS/DFS — then build real projects.' },
    { icon: LineChart, title: 'Streaks, badges & backups', body: 'Track your progress across all three languages privately in your browser, with JSON export/import.' },
    { icon: BookOpen, title: 'Built-in AI coding tutor', body: 'Hit Explain or Find the bug on any code block to get guided hints powered by Google Gemini.' },
    { icon: ShieldCheck, title: 'Free, forever', body: 'No paywall, no signup. Code executes locally in your browser; only questions you send to AI leave it.' },
  ]

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 size-[30rem] rounded-full bg-python/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-10 size-[28rem] rounded-full bg-cpp/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-24 size-[28rem] rounded-full bg-dsa/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="min-w-0">
            <p className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium">
              ✨ Free · No signup · Runs in your browser
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-6xl">
              Learn <span className="text-python">Python</span>, <span className="text-cpp">C++</span> and <span className="text-dsa">DSA</span> by writing code.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              One unified path from beginner to advanced — short lessons, live visualizers, instant problem judging, and a built-in AI tutor.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/learn/python"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5"
              >
                Start learning <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/playground"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 font-semibold transition hover:-translate-y-0.5"
              >
                <Code2 className="size-4" /> Open Playground
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-8">
              {[
                [totalLessons, 'Lessons (Py · C++ · DSA)'],
                [totalProblems, 'Practice problems'],
                [projects, 'Guided projects'],
              ].map(([n, label]) => (
                <div key={String(label)} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-3xl font-bold tabular-nums">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0 rounded-2xl border border-border bg-card p-3 shadow-2xl lg:rotate-1">
            <div className="mb-2 flex items-center justify-between px-1">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-3 rounded-full bg-destructive" />
                <span className="size-3 rounded-full bg-dsa" />
                <span className="size-3 rounded-full bg-success" />
              </div>
              <span className="font-mono text-xs text-muted-foreground">two_sum.py · O(n)</span>
            </div>
            <StaticCode code={DEMO_PY} language="python" />
          </div>
        </div>
      </section>

      <ContinueCard />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Choose your path</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {paths.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className={`card-hover group flex flex-col rounded-3xl border p-8 ${p.bg}`}
            >
              <span className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${p.pill}`}>{p.badge}</span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{p.body}</p>
              <span className={`mt-6 inline-flex items-center gap-1.5 font-semibold ${p.accent}`}>
                Start learning <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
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
          <p className="mt-2 max-w-xl text-primary-foreground/80">
            The roadmap shows exactly what to learn, in what order, and how to know you are ready for the next stage across Python, C++, and DSA.
          </p>
          <Link href="/roadmap" className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-background px-4 text-sm font-medium text-foreground hover:opacity-90">
            See the roadmap <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
