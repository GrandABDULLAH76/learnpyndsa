import type { Metadata } from 'next'
import Link from 'next/link'
import { getProjects } from '@/lib/content'
import { LEVEL_LABEL } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Build real Python projects from beginner games to advanced tools. Each project has milestones, a starter file and stretch goals.',
}

export default function ProjectsPage() {
  const projects = getProjects()
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Projects</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Lessons teach the pieces. Projects make you assemble them. Each one comes with milestones, a starter file you can run right here, and stretch goals.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-muted">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{LEVEL_LABEL[p.level]}</span>
              <span className="mt-2 text-xl font-semibold tracking-tight">{p.title}</span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</span>
              <span className="mt-4 flex flex-wrap gap-1.5">
                {p.skills.map((s) => (
                  <span key={s} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs">
                    {s}
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
