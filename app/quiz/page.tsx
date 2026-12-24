import type { Metadata } from 'next'
import { getLessons } from '@/lib/content'
import { CPP_LESSONS } from '@/lib/cpp-lessons'
import { MockQuiz, type BankQuestion } from '@/components/quiz/mock-quiz'

export const metadata: Metadata = {
  title: 'Mock Quiz',
  description: 'Test your knowledge across Python, C++20, and DSA with randomized 10-question quizzes and instant lesson links.',
}

export default function QuizPage() {
  const bank: BankQuestion[] = [
    ...getLessons('python').flatMap((l) =>
      l.quiz.map((q, idx) => ({
        id: `py-${l.slug}-${idx}`,
        track: 'python' as const,
        lessonTitle: l.title,
        lessonHref: `/learn/python/${l.slug}`,
        ...q,
      })),
    ),
    ...getLessons('dsa').flatMap((l) =>
      l.quiz.map((q, idx) => ({
        id: `dsa-${l.slug}-${idx}`,
        track: 'dsa' as const,
        lessonTitle: l.title,
        lessonHref: `/learn/dsa/${l.slug}`,
        ...q,
      })),
    ),
    ...CPP_LESSONS.flatMap((l) =>
      l.quiz.map((q, idx) => ({
        id: `cpp-${l.slug}-${idx}`,
        track: 'cpp' as const,
        lessonTitle: l.title,
        lessonHref: `/cpp/${l.slug}`,
        ...q,
      })),
    ),
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-sm text-python">{bank.length} questions in the bank</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Mock Quiz</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
        Test yourself on 10 randomized questions across Python, C++20, and DSA. Every missed answer links straight back to the lesson.
      </p>
      <div className="mt-8">
        <MockQuiz bank={bank} />
      </div>
    </div>
  )
}
