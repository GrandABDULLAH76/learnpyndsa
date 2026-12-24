import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CppPractice } from '@/components/cpp/cpp-practice'

export const metadata = {
  title: 'C++ practice',
  description: 'Solve beginner to advanced C++20 problems with instant Clang WASM test judging, hints, and solutions.',
}

export default function CppPracticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link href="/cpp" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" /> Back to C++ course
      </Link>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">C++ practice</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Read input from <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-sm">cin</code> and print the result to{' '}
        <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-sm">cout</code>. Everything compiles and checks right in your browser.
      </p>
      <div className="mt-8">
        <CppPractice />
      </div>
    </div>
  )
}
