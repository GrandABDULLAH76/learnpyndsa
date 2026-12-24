'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { Check, Copy, Loader2, Play, RotateCcw, Share2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { runCpp } from '@/lib/cpp-runtime'
import { saveDraft, useProgress } from '@/lib/progress'
import { decodeShare, encodeShare } from '@/lib/share'

const CodeEditor = dynamic(() => import('@/components/learn/code-editor'), {
  ssr: false,
  loading: () => <div className="min-h-[260px] animate-pulse bg-code" aria-hidden="true" />,
})

const START = `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++!" << endl;
    return 0;
}
`

export function CppIde({
  initial = START,
  onCode,
  draftKey,
  showStdin = true,
  shareable = false,
  minHeight = '260px',
  maxHeight = '520px',
  filename = 'main.cpp',
}: {
  initial?: string
  onCode?: (code: string) => void
  draftKey?: string
  showStdin?: boolean
  shareable?: boolean
  minHeight?: string
  maxHeight?: string
  filename?: string
}) {
  const progress = useProgress()
  const [edited, setEdited] = useState<string | null>(null)
  const [stdin, setStdin] = useState('')
  const [result, setResult] = useState<{ ok: boolean; stdout: string; error: string; ms: number } | null>(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [shared, setShared] = useState(false)

  useEffect(() => {
    if (!shareable) return
    const snippet = decodeShare(window.location.hash)
    if (snippet && snippet.lang === 'cpp') {
      setEdited(snippet.code)
    }
  }, [shareable])

  const code = edited ?? (draftKey ? progress.drafts[draftKey] : undefined) ?? initial
  const dirty = code !== initial

  const change = (v: string) => {
    setEdited(v)
    if (draftKey) saveDraft(draftKey, v)
    onCode?.(v)
  }

  async function run() {
    setBusy(true)
    const t0 = performance.now()
    const r = await runCpp(code, stdin)
    setResult({ ok: r.ok, stdout: r.stdout, error: r.error, ms: Math.round(performance.now() - t0) })
    setBusy(false)
  }

  function copy() {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  function share() {
    const hash = `share=${encodeShare({ lang: 'cpp', code })}`
    navigator.clipboard?.writeText(`${window.location.origin}/playground#${hash}`)
    window.history.replaceState(null, '', `#${hash}`)
    setShared(true)
    setTimeout(() => setShared(false), 1800)
  }

  const outputText = result ? [result.stdout, result.error].filter(Boolean).join('\n') : ''
  const ask = (question: string) =>
    window.dispatchEvent(new CustomEvent('ask-ai', { detail: { question, code, output: outputText } }))

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-border bg-code text-code-foreground shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-1.5">
          <span className="font-mono text-xs text-white/60">{filename} · C++20</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {shareable && (
              <Button
                variant="ghost"
                size="xs"
                className="text-white/70 hover:bg-white/10 hover:text-white"
                onClick={share}
                aria-label="Share C++ code link"
              >
                {shared ? <Check className="text-emerald-400" /> : <Share2 />}
                {shared ? 'Link copied' : 'Share'}
              </Button>
            )}
            <Button
              variant="ghost"
              size="xs"
              className="text-white/70 hover:bg-white/10 hover:text-white"
              onClick={copy}
              aria-label="Copy C++ code"
            >
              {copied ? <Check className="text-emerald-400" /> : <Copy />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
            {dirty && (
              <Button
                variant="ghost"
                size="xs"
                className="text-white/70 hover:bg-white/10 hover:text-white"
                onClick={() => {
                  change(initial)
                  setResult(null)
                }}
              >
                <RotateCcw /> Reset
              </Button>
            )}
            <Button
              size="xs"
              className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
              onClick={run}
              disabled={busy}
            >
              {busy ? <Loader2 className="animate-spin" /> : <Play />}
              {busy ? 'Compiling…' : 'Run C++'}
            </Button>
          </div>
        </div>
        <CodeEditor
          language="cpp"
          value={code}
          onChange={change}
          onRun={run}
          minHeight={minHeight}
          maxHeight={maxHeight}
          label="C++ code editor"
        />
        {(result || busy) && (
          <div className="border-t border-white/10 bg-black/30 px-4 py-3 font-mono text-[0.8125rem] leading-relaxed" aria-live="polite">
            {busy && !result && (
              <p className="text-white/60">Compiling with Clang WASM (first run downloads the compiler once)…</p>
            )}
            {result && (
              <>
                <div className="mb-1.5 flex items-center justify-between text-[0.7rem] uppercase tracking-wider text-white/40">
                  <span>{result.ok ? 'Output' : 'Error'}</span>
                  <span>{result.ms} ms</span>
                </div>
                {result.stdout && <pre className="whitespace-pre-wrap break-words">{result.stdout}</pre>}
                {result.error && <pre className="whitespace-pre-wrap break-words text-red-300">{result.error}</pre>}
                {!result.stdout && !result.error && <p className="text-white/50">Ran with no output. Use cout to print values.</p>}
              </>
            )}
          </div>
        )}
      </div>

      {showStdin && (
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Program input (for cin)</label>
          <textarea
            aria-label="Program input for cin"
            placeholder="Optional input values separated by spaces or newlines"
            rows={2}
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            className="w-full rounded-lg border border-border bg-card p-2.5 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {['Explain this code', 'Find the bug', 'Give me a hint'].map((q) => (
          <Button key={q} variant="outline" size="xs" onClick={() => ask(q)}>
            <Sparkles className="text-cpp" /> {q}
          </Button>
        ))}
      </div>
    </div>
  )
}
