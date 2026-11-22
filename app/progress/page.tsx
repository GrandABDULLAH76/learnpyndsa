import type { Metadata } from 'next'
import { getLessons, getProblems, getProjects } from '@/lib/content'
import { ProgressDashboard } from '@/components/progress/progress-dashboard'

export const metadata: Metadata = {
  title: 'My progress',
  description: 'Track the lessons, problems and projects you have completed. Saved privately in your browser.',
}

export default function ProgressPage() {
  const totals = {
    pythonLessons: getLessons('python').map((l) => `python/${l.slug}`),
    dsaLessons: getLessons('dsa').map((l) => `dsa/${l.slug}`),
    problems: getProblems().map((p) => p.slug),
    projects: getProjects().map((p) => p.slug),
  }
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">My progress</h1>
      <p className="mt-4 text-lg text-muted-foreground">No account needed. Your progress lives in this browser.</p>
      <div className="mt-10">
        <ProgressDashboard totals={totals} />
      </div>
    </div>
  )
}
