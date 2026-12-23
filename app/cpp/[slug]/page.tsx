import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Quiz } from '@/components/learn/quiz'
import { CompleteButton } from '@/components/learn/complete-button'
import { CppIde } from '@/components/cpp/cpp-ide'
import { CPP_LESSONS } from '@/lib/cpp-lessons'

const WHY = [
  'A semicolon marks the end of a statement.', 'double stores numbers with a decimal part.', 'Integer division drops the remainder.',
  'else catches every case the conditions missed.', 'for keeps the counter, limit and step in one line.', 'A reference is another name for the caller variable.',
  'push_back appends to the end of a vector.', 'A pointer holds a memory address.', 'Private members are only used inside their class.',
  'A set drops duplicates.', 'catch receives what throw sends.', 'virtual picks the child version at run time.',
  'The compiler builds a version for each type used.', 'shared_ptr frees memory when its last owner goes.', 'A lambda tells sort how to compare two items.',
]
const ANSWERS = [1, 0, 2, 2, 1, 0, 1, 2, 0, 0, 2, 1, 2, 0, 1]

export default async function CppLesson({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const i = CPP_LESSONS.findIndex((l) => l.slug === slug)
  if (i < 0) notFound()
  const lesson = CPP_LESSONS[i]
  const next = CPP_LESSONS[i + 1]
  const answer = ANSWERS[i] ?? 0
  const quiz = lesson.quiz.map((q) => {
    const shift = (q.answer - answer + 3) % 3
    return { ...q, options: q.options.map((_, j) => q.options[(j + shift) % 3]), answer, explain: WHY[i] ?? q.explain }
  })
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link href="/cpp" className="text-sm text-muted-foreground">← All C++ lessons</Link>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{lesson.title}</h1>
      <p className="my-4 text-lg text-muted-foreground">{lesson.text} Edit the code and press Run.</p>
      <CppIde key={slug} initial={lesson.code} />
      <div className="mt-8 space-y-6">
        <Quiz key={slug} questions={quiz} />
        <CompleteButton kind="lessons" slug={`cpp/${slug}`} />
      </div>
      {next && <Link href={`/cpp/${next.slug}`} className="mt-8 inline-block font-medium text-python">Next: {next.title} →</Link>}
    </div>
  )
}
