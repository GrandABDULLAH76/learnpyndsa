import type { Metadata } from 'next'
import { getProjects } from '@/lib/content'
import { ProjectList } from '@/components/projects/project-list'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Build real Python and C++20 projects from beginner games to advanced data structure tools. Each project has milestones and runnable starter code.',
}

export default function ProjectsPage() {
  const projects = getProjects().map(({ slug, title, level, language, summary, skills }) => ({
    slug,
    title,
    level,
    language: (language === 'cpp' ? 'cpp' : 'python') as 'python' | 'cpp',
    summary,
    skills,
  }))
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Projects</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Lessons teach the pieces. Projects make you assemble them. Build Python and C++20 apps with milestones, runnable starter code, and stretch goals.
      </p>
      <div className="mt-8">
        <ProjectList projects={projects} />
      </div>
    </div>
  )
}
