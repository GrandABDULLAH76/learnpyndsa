import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Quiz } from '@/components/learn/quiz'
import { CompleteButton } from '@/components/learn/complete-button'
import { CppIde } from '@/components/cpp/cpp-ide'
import { CPP_LESSONS } from '@/lib/cpp-lessons'

export default async function CppLesson({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const i = CPP_LESSONS.findIndex((l) => l.slug === slug)
  if (i < 0) notFound()
  const lesson = CPP_LESSONS[i]
  const next = CPP_LESSONS[i + 1]
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link href="/cpp" className="text-sm text-muted-foreground">← All C++ lessons</Link>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{lesson.title}</h1>
      <p className="my-4 text-lg text-muted-foreground">{lesson.text} Edit the code and press Run.</p>
      <CppIde key={slug} initial={lesson.code} />
      <div className="mt-8 space-y-6">
        <Quiz key={slug} questions={lesson.quiz} />
        <CompleteButton kind="lessons" slug={`cpp/${slug}`} />
      </div>
      {next && <Link href={`/cpp/${next.slug}`} className="mt-8 inline-block font-medium text-python">Next: {next.title} →</Link>}
    </div>
  )
}
