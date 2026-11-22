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
      <section className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="font-mono text-sm text-muted-foreground">100% free · no signup · runs in your browser</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl">
            Learn Python and DSA by writing code, not watching it.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {python + dsa} lessons, {problems} practice problems and {projects} projects that take you from your first print() to confident algorithmic problem solving.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/learn/python"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Start with Python <ArrowRight className="size-4" />
            </Link>
            <Link href="/learn/dsa" className="inline-flex h-11 items-center gap-2 rounded-lg border border-border px-5 font-medium hover:bg-muted">
              Jump to DSA
            </Link>
          </div>
        </div>
        <div>
          <StaticCode code={DEMO} language="python" />
          <p className="mt-3 text-sm text-muted-foreground">A taste of what you will write: the hash map pattern behind dozens of interview problems.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6" aria-labelledby="tracks-heading">
        <h2 id="tracks-heading" className="sr-only">
          Learning tracks
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="/learn/python" className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-muted sm:p-8">
            <p className="font-mono text-sm text-python">{python} lessons</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">Python</h3>
            <p className="mt-2 text-muted-foreground">Syntax, functions, OOP, files, generators, decorators, typing and testing.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
              Open the course <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
          <Link href="/learn/dsa" className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-muted sm:p-8">
            <p className="font-mono text-sm text-dsa">{dsa} lessons</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">Data Structures & Algorithms</h3>
            <p className="mt-2 text-muted-foreground">Big-O, arrays, hashing, trees, graphs, heaps, recursion and dynamic programming.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
              Open the course <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="features-heading">
        <h2 id="features-heading" className="max-w-xl text-3xl font-semibold tracking-tight text-balance">
          Everything you need to go from beginner to expert
        </h2>
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title}>
              <f.icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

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
