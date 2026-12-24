'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Check } from 'lucide-react'
import { useProgress } from '@/lib/progress'
import { LEVEL_LABEL, type Level } from '@/lib/types'

export interface ProjectCard {
  slug: string
  title: string
  level: Level
  language: 'python' | 'cpp'
  summary: string
  skills: string[]
}

export function ProjectList({ projects }: { projects: ProjectCard[] }) {
  const progress = useProgress()
  const [lang, setLang] = useState<'all' | 'python' | 'cpp'>('all')
  const visible = lang === 'all' ? projects : projects.filter((p) => p.language === lang)

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by language">
        {([
          ['all', `All (${projects.length})`],
          ['python', `Python (${projects.filter((p) => p.language === 'python').length})`],
          ['cpp', `C++ (${projects.filter((p) => p.language === 'cpp').length})`],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={lang === id}
            onClick={() => setLang(id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              lang === id ? 'border-foreground bg-foreground text-background' : 'border-border bg-card hover:bg-muted'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {visible.map((p) => {
          const done = Boolean(progress.projects[p.slug])
          const badgeCls = p.language === 'cpp' ? 'bg-cpp/15 text-cpp' : 'bg-python/15 text-python'
          return (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="card-hover flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-muted"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeCls}`}>
                      {p.language === 'cpp' ? 'C++20' : 'Python'}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {LEVEL_LABEL[p.level]}
                    </span>
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                      <Check className="size-3.5" /> Done
                    </span>
                  )}
                </div>
                <span className="mt-3 text-xl font-semibold tracking-tight">{p.title}</span>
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
          )
        })}
      </ul>
    </div>
  )
}
