import { CPP_LESSONS } from '@/lib/cpp-lessons'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getLessons, groupByModule } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Roadmap',
  description: 'A clear order to learn Python and DSA, from first program to interview-ready, with suggested pacing for each stage.',
}

const STAGES = [
  {
    level: 'beginner' as const,
    title: 'Stage 1: Foundations',
    goal: 'Write small programs without looking anything up.',
    pace: 'Suggested pace: 4 to 6 weeks, an hour a day.',
    checks: ['Solve every beginner Python problem', 'Finish the Number Guessing and To-Do List projects'],
  },
  {
    level: 'intermediate' as const,
    title: 'Stage 2: Real-world Python and core DSA',
    goal: 'Structure larger programs and reason about complexity.',
    pace: 'Suggested pace: 6 to 8 weeks.',
    checks: ['Explain Big-O of your own code', 'Solve most intermediate problems without hints'],
  },
  {
    level: 'advanced' as const,
    title: 'Stage 3: Mastery',
    goal: 'Write idiomatic, fast Python and solve hard algorithmic problems.',
    pace: 'Suggested pace: 8 to 12 weeks, plus ongoing practice.',
    checks: ['Recognise graph, DP and greedy patterns on sight', 'Complete an advanced project end to end'],
  },
]

export default function RoadmapPage() {
  const lessons = getLessons()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Roadmap</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Learn Python first, then add DSA once loops, functions and lists feel natural. From stage 2 onward, alternate the two tracks.
      </p>

      <p className="mt-10 text-sm text-muted-foreground">Scroll sideways to follow the path from start to finish.</p>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-border bg-card" tabIndex={0} role="region" aria-label="Learning timeline">
        <ol className="flex w-max py-6 pl-4 pr-32">
          {STAGES.flatMap((stage, s) =>
            groupByModule(lessons.filter((l) => l.level === stage.level)).map((g, i) => ({ ...g, s, first: i === 0 })),
          ).map((node, i) => {
            const up = i % 2 === 0
            const track = node.lessons[0].track
            const card = (
              <Link
                href={`/learn/${track}/${node.lessons[0].slug}`}
                className="block w-60 shrink-0 rounded-xl border border-border bg-background p-4 transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className={`text-xs font-semibold ${track === 'python' ? 'text-python' : 'text-dsa'}`}>
                  Step {i + 1} · {track === 'python' ? 'Python' : 'DSA'}
                </span>
                <span className="mt-1 block font-semibold leading-snug">{node.module}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{node.lessons.length} lessons</span>
              </Link>
            )
            const stem = <span className={`h-8 w-0.5 ${track === 'python' ? 'bg-python' : 'bg-dsa'}`} aria-hidden="true" />
            return (
              <li key={`${track}-${node.level}-${node.module}`} className="flex w-32 flex-col">
                <div className="flex h-40 w-32 flex-col justify-end">
                  {up && (<>{card}<span className="ml-16">{stem}</span></>)}
                </div>
                <div className="relative h-10">
                  <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-border" />
                  <span className={`absolute left-16 top-1/2 size-4 -translate-y-1/2 rounded-full border-4 border-card ${track === 'python' ? 'bg-python' : 'bg-dsa'}`} />
                  {node.first && (
                    <span className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                      Stage {node.s + 1}
                    </span>
                  )}
                </div>
                <div className="flex h-40 w-32 flex-col">
                  {!up && (<><span className="ml-16">{stem}</span>{card}</>)}
                </div>
              </li>
            )
          })}
          <li className="flex items-center pt-0 font-semibold">🏁 Finish</li>
        </ol>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {STAGES.map((stage) => (
          <div key={stage.level} className="rounded-xl border border-border bg-card p-4">
            <h2 className="font-semibold">{stage.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{stage.goal} {stage.pace}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {stage.checks.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="mt-16 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">How to study so it sticks</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Type every example yourself instead of only reading it. Change one thing and predict what happens before you run it.</li>
          <li>Struggle for 20 minutes before opening a hint. Struggle is where the learning happens.</li>
          <li>After solving a problem, read the reference solution and ask what is different.</li>
          <li>Revisit solved problems after a week. If you cannot redo them, they are not learned yet.</li>
          <li>Build something you actually want, even if it is tiny. Projects expose gaps that exercises hide.</li>
        </ul>
      </section>
      <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">C++20 path</h2>
        <p className="mt-1 text-sm text-muted-foreground">Follow the exact same beginner-to-advanced progression with in-browser Clang WASM compilation.</p>
        <ol className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {CPP_LESSONS.map((l, i) => (
            <li key={l.slug} className="w-44 shrink-0 rounded-xl border border-border bg-background p-3">
              <Link href={`/cpp/${l.slug}`}>
                <span className="font-mono text-xs text-cpp">Step {i + 1}</span>
                <span className="mt-0.5 block text-sm font-medium">{l.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
