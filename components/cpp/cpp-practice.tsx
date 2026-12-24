'use client'

import { useState } from 'react'
import { Check, Lightbulb, Loader2, Play, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StaticCode } from '@/components/learn/static-code'
import { CPP_PROBLEMS, type CppProblem } from '@/lib/cpp-problems'
import { setDone, useProgress } from '@/lib/progress'
import { runCpp } from '@/lib/cpp-runtime'
import { LEVEL_LABEL, LEVELS, type Level } from '@/lib/types'
import { CppIde } from './cpp-ide'

interface TestResult {
  input: string
  expected: string
  got: string
  ok: boolean
  error?: string
}

const LEVEL_TONE: Record<Level, string> = {
  beginner: 'text-success',
  intermediate: 'text-dsa',
  advanced: 'text-destructive',
}

export function CppPractice() {
  const progress = useProgress()
  const [filter, setFilter] = useState<Level | 'all'>('all')
  const [p, setP] = useState<CppProblem>(CPP_PROBLEMS[0])
  const [code, setCode] = useState(p.starter)
  const [results, setResults] = useState<TestResult[] | null>(null)
  const [busy, setBusy] = useState(false)
  const [hintCount, setHintCount] = useState(0)
  const [showSolution, setShowSolution] = useState(false)

  const visible = filter === 'all' ? CPP_PROBLEMS : CPP_PROBLEMS.filter((x) => x.level === filter)
  const solvedCount = CPP_PROBLEMS.filter((x) => progress.problems[`cpp/${x.slug}`]).length

  function selectProblem(next: CppProblem) {
    setP(next)
    setCode(progress.drafts[`cpp-prob/${next.slug}`] ?? next.starter)
    setResults(null)
    setHintCount(0)
    setShowSolution(false)
  }

  async function submit() {
    setBusy(true)
    const out: TestResult[] = []
    let allOk = true
    for (const t of p.tests) {
      const r = await runCpp(code, t.input)
      if (!r.ok) {
        allOk = false
        out.push({ input: t.input, expected: t.output, got: '', ok: false, error: r.error || 'Compilation/runtime error' })
        break
      }
      const got = r.stdout.trim()
      const ok = got === t.output.trim()
      if (!ok) allOk = false
      out.push({ input: t.input, expected: t.output, got, ok })
    }
    setResults(out)
    if (allOk && out.length === p.tests.length) setDone('problems', `cpp/${p.slug}`, true)
    setBusy(false)
  }

  const passed = results?.filter((r) => r.ok).length ?? 0

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground tabular-nums">
          {solvedCount} of {CPP_PROBLEMS.length} C++ problems solved
        </p>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter difficulty">
          {(['all', ...LEVELS] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={filter === lvl}
              onClick={() => setFilter(lvl)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${filter === lvl ? 'border-foreground bg-foreground text-background' : 'border-border hover:bg-muted'
                }`}
            >
              {lvl === 'all' ? 'All' : LEVEL_LABEL[lvl]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {visible.map((q) => {
          const solved = Boolean(progress.problems[`cpp/${q.slug}`])
          const active = q.slug === p.slug
          return (
            <button
              key={q.slug}
              type="button"
              disabled={busy}
              onClick={() => selectProblem(q)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition ${active ? 'border-cpp bg-cpp/15 font-semibold text-foreground' : 'border-border bg-card hover:bg-muted'
                }`}
            >
              {solved && <Check className="size-3.5 text-success" aria-hidden="true" />}
              <span>{q.title}</span>
            </button>
          )
        })}
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold tracking-tight">{p.title}</h2>
          <span className={`font-mono text-xs font-medium uppercase ${LEVEL_TONE[p.level]}`}>
            {p.topic} · {LEVEL_LABEL[p.level]}
          </span>
        </div>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground">{p.task}</p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {p.tests.slice(0, 2).map((t, i) => (
            <div key={i} className="rounded-lg border border-border bg-secondary/50 p-3 font-mono text-xs">
              <p className="text-muted-foreground">Input: <span className="text-foreground">{t.input}</span></p>
              <p className="mt-1 text-muted-foreground">Output: <span className="text-foreground">{t.output}</span></p>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-2">
          {p.hints.slice(0, hintCount).map((h, i) => (
            <p key={i} className="flex gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-dsa" />
              <span>{h}</span>
            </p>
          ))}
          <div className="flex flex-wrap gap-2">
            {hintCount < p.hints.length && (
              <Button variant="outline" size="xs" onClick={() => setHintCount((c) => c + 1)}>
                <Lightbulb /> {hintCount === 0 ? 'Show hint' : 'Next hint'} ({hintCount}/{p.hints.length})
              </Button>
            )}
            <Button variant="ghost" size="xs" onClick={() => setShowSolution((s) => !s)} aria-expanded={showSolution}>
              {showSolution ? 'Hide solution' : 'Reveal solution'}
            </Button>
          </div>
          {showSolution && <StaticCode code={p.solution} language="cpp" />}
        </div>
      </div>

      <CppIde key={p.slug} initial={p.starter} draftKey={`cpp-prob/${p.slug}`} onCode={setCode} minHeight="260px" />

      <div className="flex flex-wrap items-center gap-3">
        <Button disabled={busy} onClick={submit} className="bg-success text-white hover:bg-success/90">
          {busy ? <Loader2 className="animate-spin" /> : <Play />}
          {busy ? 'Running tests…' : 'Submit & run tests'}
        </Button>
        {progress.problems[`cpp/${p.slug}`] && !results && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
            <Check className="size-4" /> Already solved
          </span>
        )}
      </div>

      {results && (
        <div aria-live="polite" className="space-y-2">
          <p className={`text-sm font-semibold ${passed === p.tests.length ? 'text-success' : ''}`}>
            {passed === p.tests.length
              ? 'All tests passed! Problem marked as solved.'
              : `${passed} of ${p.tests.length} tests passed`}
          </p>
          <ul className="space-y-2">
            {results.map((r, i) => (
              <li
                key={i}
                className={`rounded-lg border px-3.5 py-2.5 font-mono text-xs ${r.ok ? 'border-success/40 bg-success/5' : 'border-destructive/40 bg-destructive/5'
                  }`}
              >
                <p className="flex items-center gap-2 font-medium">
                  {r.ok ? <Check className="size-4 text-success" /> : <X className="size-4 text-destructive" />}
                  Test {i + 1}: input &quot;{r.input}&quot;
                </p>
                {!r.ok && (
                  <p className="mt-1 pl-6 text-muted-foreground">
                    {r.error ? (
                      <span className="whitespace-pre-wrap text-destructive">{r.error}</span>
                    ) : (
                      <>
                        expected <span className="text-foreground">{r.expected}</span>, got{' '}
                        <span className="text-foreground">{r.got || '(empty)'}</span>
                      </>
                    )}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
