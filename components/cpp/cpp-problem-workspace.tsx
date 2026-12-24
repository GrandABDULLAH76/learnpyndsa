'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { Check, Lightbulb, Loader2, Play, RotateCcw, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StaticCode } from '@/components/learn/static-code'
import { runCpp } from '@/lib/cpp-runtime'
import { saveDraft, setDone, useProgress } from '@/lib/progress'
import type { CppProblem } from '@/lib/cpp-problems'

const CodeEditor = dynamic(() => import('@/components/learn/code-editor'), {
  ssr: false,
  loading: () => <div className="min-h-[320px] animate-pulse bg-code" aria-hidden="true" />,
})

interface TestResult {
  input: string
  expected: string
  got: string
  ok: boolean
  error?: string
}

export function CppProblemWorkspace({ problem }: { problem: CppProblem }) {
  const progress = useProgress()
  const draftKey = `cpp-prob/${problem.slug}`
  const [edited, setEdited] = useState<string | null>(null)
  const [results, setResults] = useState<TestResult[] | null>(null)
  const [running, setRunning] = useState(false)
  const [hintCount, setHintCount] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const [customStdin, setCustomStdin] = useState(problem.tests[0]?.input ?? '')
  const [customOut, setCustomOut] = useState<{ stdout: string; error: string } | null>(null)
  const [customRunning, setCustomRunning] = useState(false)

  const code = edited ?? progress.drafts[draftKey] ?? problem.starter
  const solved = Boolean(progress.problems[`cpp/${problem.slug}`])
  const passed = results?.filter((r) => r.ok).length ?? 0

  function update(next: string) {
    setEdited(next)
    saveDraft(draftKey, next)
  }

  async function submit() {
    setRunning(true)
    const out: TestResult[] = []
    let allOk = true
    for (const t of problem.tests) {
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
    setRunning(false)
    if (allOk && out.length === problem.tests.length) {
      setDone('problems', `cpp/${problem.slug}`, true)
    }
  }

  async function runCustom() {
    setCustomRunning(true)
    const r = await runCpp(code, customStdin)
    setCustomOut({ stdout: r.stdout, error: r.error })
    setCustomRunning(false)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="min-w-0">
        <p className="text-lg leading-relaxed">{problem.task}</p>

        <div className="mt-6 space-y-2.5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Sample test cases</h2>
          {problem.tests.slice(0, 2).map((t, i) => (
            <div key={i} className="rounded-lg border border-border bg-card p-3 font-mono text-xs">
              <p className="text-muted-foreground">
                cin: <span className="text-foreground">{t.input}</span>
              </p>
              <p className="mt-1 text-muted-foreground">
                cout: <span className="text-foreground">{t.output}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {problem.hints.slice(0, hintCount).map((hint, i) => (
            <p key={i} className="flex gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm leading-relaxed">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-dsa" aria-hidden="true" />
              <span>{hint}</span>
            </p>
          ))}
          <div className="flex flex-wrap gap-2">
            {hintCount < problem.hints.length && (
              <Button variant="outline" size="sm" onClick={() => setHintCount((c) => c + 1)}>
                <Lightbulb /> {hintCount === 0 ? 'Show a hint' : 'Next hint'} ({hintCount}/{problem.hints.length})
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => setShowSolution((s) => !s)} aria-expanded={showSolution}>
              {showSolution ? 'Hide solution' : 'Reveal solution'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const failed =
                  results
                    ?.filter((r) => !r.ok)
                    .map((r) => `input "${r.input}": got ${r.error || r.got}, expected ${r.expected}`)
                    .join('\n') ?? ''
                window.dispatchEvent(
                  new CustomEvent('ask-ai', {
                    detail: {
                      question: failed ? 'Help me debug why these C++ tests failed (give me a hint first).' : 'Give me a subtle hint to solve this C++ problem.',
                      code,
                      output: failed,
                    },
                  }),
                )
              }}
            >
              <Sparkles className="text-cpp" /> Ask AI tutor
            </Button>
          </div>
          {showSolution && (
            <div>
              <p className="mb-2 text-sm text-muted-foreground">Try to solve it first. Compare your approach with this one.</p>
              <StaticCode code={problem.solution} language="cpp" />
            </div>
          )}
        </div>
      </div>

      <div className="min-w-0 space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div className="overflow-hidden rounded-xl border border-border bg-code text-code-foreground shadow-sm">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
            <span className="font-mono text-xs text-white/50">solution.cpp</span>
            <div className="flex items-center gap-1.5">
              <Button
                variant="ghost"
                size="xs"
                className="text-white/70 hover:bg-white/10 hover:text-white"
                onClick={() => {
                  update(problem.starter)
                  setResults(null)
                }}
              >
                <RotateCcw /> Reset
              </Button>
              <Button
                size="xs"
                className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
                onClick={submit}
                disabled={running}
              >
                {running ? <Loader2 className="animate-spin" /> : <Play />}
                {running ? 'Running tests' : 'Run tests'}
              </Button>
            </div>
          </div>
          <CodeEditor language="cpp" value={code} onChange={update} onRun={submit} minHeight="320px" maxHeight="520px" label="Your C++ solution" />
        </div>

        <details className="rounded-xl border border-border bg-card p-3.5 text-sm">
          <summary className="cursor-pointer font-medium">Try custom input (cin)</summary>
          <div className="mt-3 space-y-2.5">
            <textarea
              rows={2}
              value={customStdin}
              onChange={(e) => setCustomStdin(e.target.value)}
              placeholder="Space or newline separated input for cin"
              className="w-full rounded-lg border border-border bg-background p-2.5 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button size="sm" variant="outline" onClick={runCustom} disabled={customRunning}>
              {customRunning ? <Loader2 className="animate-spin" /> : <Play />} Run custom input
            </Button>
            {customOut && (
              <pre className={`whitespace-pre-wrap break-words rounded-lg p-2.5 font-mono text-xs ${customOut.error ? 'bg-destructive/10 text-destructive' : 'bg-muted'}`}>
                {[customOut.stdout, customOut.error].filter(Boolean).join('\n') || '(no output)'}
              </pre>
            )}
          </div>
        </details>

        <div aria-live="polite">
          {solved && !results && (
            <p className="flex items-center gap-2 rounded-lg bg-success/10 px-3.5 py-2.5 text-sm font-medium text-success">
              <Check className="size-4" /> You have already solved this problem.
            </p>
          )}
          {running && !results && (
            <p className="text-sm text-muted-foreground">Compiling with Clang WASM (first run downloads the compiler once)…</p>
          )}
          {results && (
            <div>
              <p className={`mb-3 text-sm font-semibold ${passed === problem.tests.length ? 'text-success' : ''}`}>
                {passed === problem.tests.length
                  ? 'All tests passed. Problem marked as solved.'
                  : `${passed} of ${problem.tests.length} tests passed`}
              </p>
              <ul className="space-y-2">
                {results.map((r, i) => (
                  <li
                    key={i}
                    className={`rounded-lg border px-3.5 py-2.5 font-mono text-[0.8125rem] ${
                      r.ok ? 'border-success/40 bg-success/5' : 'border-destructive/40 bg-destructive/5'
                    }`}
                  >
                    <p className="flex items-start gap-2">
                      {r.ok ? <Check className="mt-0.5 size-4 shrink-0 text-success" /> : <X className="mt-0.5 size-4 shrink-0 text-destructive" />}
                      <span>Test {i + 1}: &quot;{r.input}&quot;</span>
                    </p>
                    {!r.ok && (
                      <dl className="mt-1.5 space-y-0.5 pl-6 text-muted-foreground">
                        <div>
                          <dt className="inline">expected: </dt>
                          <dd className="inline text-foreground">{r.expected}</dd>
                        </div>
                        <div>
                          <dt className="inline">{r.error ? 'error: ' : 'got: '}</dt>
                          <dd className="inline whitespace-pre-wrap text-foreground">{r.error || r.got || '(empty)'}</dd>
                        </div>
                      </dl>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
