import type { Metadata } from 'next'
import Link from 'next/link'
import { getLessons, getProblems, groupByModule } from '@/lib/content'
import { LEVEL_LABEL, LEVELS } from '@/lib/types'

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
  const problems = getProblems()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Roadmap</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Learn Python first, then add DSA once loops, functions and lists feel natural. From stage 2 onward, alternate the two tracks.
      </p>

      <ol className="mt-12 space-y-12">
        {STAGES.map((stage) => {
          const level = LEVELS.find((l) => l === stage.level)!
          const stageLessons = lessons.filter((l) => l.level === level)
          const stageProblems = problems.filter((p) => p.level === level)
          return (
            <li key={stage.level} className="relative border-l-2 border-border pl-6 sm:pl-8">
              <span className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-primary" aria-hidden="true" />
              <p className="font-mono text-sm text-muted-foreground">
                {LEVEL_LABEL[level]} · {stageLessons.length} lessons · {stageProblems.length} problems
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">{stage.title}</h2>
              <p className="mt-2 text-muted-foreground">
                {stage.goal} {stage.pace}
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {(['python', 'dsa'] as const).map((track) => {
                  const groups = groupByModule(stageLessons.filter((l) => l.track === track))
                  if (groups.length === 0) return null
                  return (
                    <div key={track} className="rounded-xl border border-border bg-card p-4">
                      <h3 className={`text-sm font-semibold ${track === 'python' ? 'text-python' : 'text-dsa'}`}>
                        {track === 'python' ? 'Python' : 'Data Structures & Algorithms'}
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-sm">
                        {groups.map((g) => (
                          <li key={g.module}>
                            <Link href={`/learn/${track}/${g.lessons[0].slug}`} className="hover:underline">
                              {g.module}
                            </Link>
                            <span className="text-muted-foreground"> ({g.lessons.length})</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-semibold">You are ready to move on when you can</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {stage.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>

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
    </div>
  )
}
