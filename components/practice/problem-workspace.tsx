'use client'

import dynamic from 'next/dynamic'
import { useState, type ReactNode } from 'react'
import { Check, Lightbulb, Loader2, Play, RotateCcw, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CppProblemWorkspace } from '@/components/cpp/cpp-problem-workspace'
import { runPython, runTests, preloadPython, type TestRun } from '@/lib/python-runtime'
import { saveDraft, setDone, useProgress } from '@/lib/progress'
import type { CppProblem } from '@/lib/cpp-problems'
import type { Problem } from '@/lib/types'

const CodeEditor = dynamic(() => import('@/components/learn/code-editor'), {
  ssr: false,
  loading: () => <div className="min-h-[320px] animate-pulse bg-code" aria-hidden="true" />,
})

export function ProblemWorkspace({
  problem,
  description,
  cppVariant,
}: {
  problem: Pick<Problem, 'slug' | 'fn' | 'starter' | 'tests' | 'hints' | 'solution' | 'unordered'>
  description: ReactNode
  cppVariant?: CppProblem
}) {
  const progress = useProgress()
  const [lang, setLang] = useState<'python' | 'cpp'>('python')
  const [edited, setEdited] = useState<string | null>(null)
  const [run, setRun] = useState<TestRun | null>(null)
  const [running, setRunning] = useState(false)
  const [hintCount, setHintCount] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const [customArgs, setCustomArgs] = useState(problem.tests[0]?.args ?? '')
  const [customOut, setCustomOut] = useState<{ stdout: string; error: string } | null>(null)
  const [customRunning, setCustomRunning] = useState(false)

  const code = edited ?? progress.drafts[problem.slug] ?? problem.starter
  const solved = Boolean(progress.problems[problem.slug])
  const passed = run?.results.filter((r) => r.ok).length ?? 0

  function update(next: string) {
    setEdited(next)
    saveDraft(problem.slug, next)
  }

  async function submit() {
    setRunning(true)
    const result = await runTests(code, problem.fn, problem.tests, problem.unordered)
    setRun(result)
    setRunning(false)
    if (!result.fatal && result.results.length > 0 && result.results.every((r) => r.ok)) {
      setDone('problems', problem.slug, true)
    }
  }

  async function runCustom() {
    setCustomRunning(true)
    const script = `${code}\nprint(repr(${problem.fn}(${customArgs})))`
    const res = await runPython(script)
    setCustomOut({ stdout: res.stdout, error: res.error })
    setCustomRunning(false)
  }

  const switcher = cppVariant && (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <div className="inline-flex rounded-xl border border-border bg-card p-1" role="group" aria-label="Choose language">
        <button
          type="button"
          aria-pressed={lang === 'python'}
          onClick={() => setLang('python')}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${lang === 'python' ? 'bg-python text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
        >
          Python
        </button>
        <button
          type="button"
          aria-pressed={lang === 'cpp'}
          onClick={() => setLang('cpp')}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${lang === 'cpp' ? 'bg-cpp text-white shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
        >
          C++20
        </button>
      </div>
      <span className="text-xs text-muted-foreground">Solve this problem in either Python or C++20.</span>
    </div>
  )

  if (lang === 'cpp' && cppVariant) {
    return (
      <div>
        {switcher}
        <CppProblemWorkspace problem={cppVariant} />
      </div>
    )
  }

  return (
    <div>
      {switcher}
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          {description}

          <div className="mt-8 space-y-3">
            {problem.hints.slice(0, hintCount).map((hint, i) => (
              <p key={i} className="flex gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm leading-relaxed">
                <Lightbulb className="mt-0.5 size-4 shrink-0 text-dsa" aria-hidden="true" />
                <span>
                  <span className="sr-only">Hint {i + 1}: </span>
                  {hint}
                </span>
              </p>
            ))}
            <div className="flex flex-wrap gap-2">
              {hintCount < problem.hints.length && (
                <Button variant="outline" size="sm" onClick={() => setHintCount((c) => c + 1)}>
                  <Lightbulb /> {hintCount === 0 ? 'Show a hint' : 'Next hint'} ({hintCount}/{problem.hints.length})
                </Button>
              )}
              {problem.solution && (
                <Button variant="ghost" size="sm" onClick={() => setShowSolution((s) => !s)} aria-expanded={showSolution}>
                  {showSolution ? 'Hide solution' : 'Reveal solution'}
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const failed = run?.fatal ?? run?.results.filter((r) => !r.ok).map((r) => `${r.args}: got ${r.error || r.got}, expected ${r.expected}`).join('\n') ?? ''
                  window.dispatchEvent(
                    new CustomEvent('ask-ai', {
                      detail: {
                        question: failed ? 'Help me debug why these tests failed (give me a hint first).' : 'Give me a subtle hint to solve this problem.',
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
                <div className="overflow-hidden rounded-xl border border-border bg-code">
                  <CodeEditor value={problem.solution} readOnly minHeight="80px" label="Reference solution" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="overflow-hidden rounded-xl border border-border bg-code text-code-foreground shadow-sm">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
              <span className="font-mono text-xs text-white/50">solution.py</span>
              <div className="flex items-center gap-1.5">
                <Button
                  variant="ghost"
                  size="xs"
                  className="text-white/70 hover:bg-white/10 hover:text-white"
                  onClick={() => {
                    update(problem.starter)
                    setRun(null)
                  }}
                >
                  <RotateCcw /> Reset
                </Button>
                <Button
                  size="xs"
                  className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
                  onClick={submit}
                  onPointerEnter={preloadPython}
                  onFocus={preloadPython}
                  disabled={running}
                >
                  {running ? <Loader2 className="animate-spin" /> : <Play />}
                  {running ? 'Running tests' : 'Run tests'}
                </Button>
              </div>
            </div>
            <CodeEditor value={code} onChange={update} onRun={submit} minHeight="320px" maxHeight="520px" label="Your solution" />
          </div>

          <details className="rounded-xl border border-border bg-card p-3.5 text-sm">
            <summary className="cursor-pointer font-medium">Try custom input</summary>
            <div className="mt-3 space-y-2.5">
              <label className="block text-xs text-muted-foreground">
                Arguments passed to <code className="font-mono">{problem.fn}(...)</code>
              </label>
              <div className="flex gap-2">
                <input
                  value={customArgs}
                  onChange={(e) => setCustomArgs(e.target.value)}
                  placeholder={problem.tests[0]?.args ?? ''}
                  className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <Button size="sm" variant="outline" onClick={runCustom} onPointerEnter={preloadPython} disabled={customRunning}>
                  {customRunning ? <Loader2 className="animate-spin" /> : <Play />} Run
                </Button>
              </div>
              {customOut && (
                <pre className={`whitespace-pre-wrap break-words rounded-lg p-2.5 font-mono text-xs ${customOut.error ? 'bg-destructive/10 text-destructive' : 'bg-muted'}`}>
                  {customOut.error || customOut.stdout || '(no output)'}
                </pre>
              )}
            </div>
          </details>

          <div aria-live="polite">
            {solved && !run && (
              <p className="flex items-center gap-2 rounded-lg bg-success/10 px-3.5 py-2.5 text-sm font-medium text-success">
                <Check className="size-4" /> You have already solved this problem.
              </p>
            )}
            {running && !run && <p className="text-sm text-muted-foreground">Starting Python engine (first run takes a few seconds)...</p>}
            {run?.fatal && (
              <pre className="whitespace-pre-wrap break-words rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 font-mono text-[0.8125rem] text-destructive">
                {run.fatal}
              </pre>
            )}
            {run && !run.fatal && (
              <div>
                <p className={`mb-3 text-sm font-semibold ${passed === run.results.length ? 'text-success' : ''}`}>
                  {passed === run.results.length ? 'All tests passed. Problem marked as solved.' : `${passed} of ${run.results.length} tests passed`}
                </p>
                <ul className="space-y-2">
                  {run.results.map((r, i) => (
                    <li
                      key={i}
                      className={`rounded-lg border px-3.5 py-2.5 font-mono text-[0.8125rem] ${r.ok ? 'border-success/40 bg-success/5' : 'border-destructive/40 bg-destructive/5'
                        }`}
                    >
                      <p className="flex items-start gap-2">
                        {r.ok ? <Check className="mt-0.5 size-4 shrink-0 text-success" /> : <X className="mt-0.5 size-4 shrink-0 text-destructive" />}
                        <span className="min-w-0 break-words">
                          {problem.fn}({r.args})
                        </span>
                      </p>
                      {!r.ok && (
                        <dl className="mt-1.5 space-y-0.5 pl-6 text-muted-foreground">
                          <div>
                            <dt className="inline">expected: </dt>
                            <dd className="inline text-foreground">{r.expected}</dd>
                          </div>
                          <div>
                            <dt className="inline">{r.error ? 'error: ' : 'got: '}</dt>
                            <dd className="inline text-foreground">{r.error || r.got}</dd>
                          </div>
                        </dl>
                      )}
                    </li>
                  ))}
                </ul>
                {run.stdout && (
                  <div className="mt-3">
                    <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">Your print output</p>
                    <pre className="whitespace-pre-wrap break-words rounded-lg bg-muted p-3 font-mono text-[0.8125rem]">{run.stdout}</pre>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
