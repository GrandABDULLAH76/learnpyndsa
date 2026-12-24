import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getProject, getProjects } from '@/lib/content'
import { LEVEL_LABEL } from '@/lib/types'
import { Markdown } from '@/components/learn/markdown'
import { RunnableCode } from '@/components/learn/runnable-code'
import { CppIde } from '@/components/cpp/cpp-ide'
import { CompleteButton } from '@/components/learn/complete-button'
import { VisitTracker } from '@/components/site/visit-tracker'

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  return project ? { title: project.title, description: project.summary } : {}
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  const isCpp = project.language === 'cpp'

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <VisitTracker href={`/projects/${slug}`} title={project.title} track="projects" />
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" /> All projects
      </Link>
      <header className="mb-8 mt-4">
        <p className={`font-mono text-sm ${isCpp ? 'text-cpp' : 'text-python'}`}>
          {isCpp ? 'C++20' : 'Python'} · {LEVEL_LABEL[project.level]}
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground text-pretty">{project.summary}</p>
      </header>
      <Markdown>{project.body}</Markdown>
      {project.starter && (
        <section aria-labelledby="starter-heading" className="mt-10">
          <h2 id="starter-heading" className="text-2xl font-semibold tracking-tight">
            Starter code
          </h2>
          <p className="mb-4 mt-2 text-muted-foreground">
            Edit and run it right here in {isCpp ? 'C++20' : 'Python'}. Your edits autosave in this browser.
          </p>
          {isCpp ? (
            <CppIde initial={project.starter} draftKey={`project/${slug}`} minHeight="280px" />
          ) : (
            <RunnableCode initial={project.starter} />
          )}
        </section>
      )}
      <div className="mt-10 border-t border-border pt-6">
        <CompleteButton kind="projects" slug={slug} label="Mark project as complete" />
      </div>
    </div>
  )
}
