import Link from 'next/link'
import { ArrowRight, Code2, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="rounded-full border border-border bg-card px-3.5 py-1 font-mono text-xs text-muted-foreground">404 · Page not found</p>
      <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">This route isn&apos;t in the syllabus</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        The lesson or problem you&apos;re looking for may have moved. Jump back into Python, C++, DSA, or Practice below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground">
          <Home className="size-4" /> Home
        </Link>
        <Link href="/learn/python" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-medium hover:bg-muted">
          Python <ArrowRight className="size-3.5" />
        </Link>
        <Link href="/cpp" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-medium hover:bg-muted">
          C++ <ArrowRight className="size-3.5" />
        </Link>
        <Link href="/learn/dsa" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-medium hover:bg-muted">
          DSA <ArrowRight className="size-3.5" />
        </Link>
        <Link href="/playground" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-medium hover:bg-muted">
          <Code2 className="size-4" /> Playground
        </Link>
      </div>
    </div>
  )
}
