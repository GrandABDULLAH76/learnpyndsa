'use client'

import dynamic from 'next/dynamic'
import { useState, useTransition } from 'react'
import { Check, Copy, Loader2, Play, RotateCcw, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { preloadPython, runPython } from '@/lib/python-runtime'

const CodeEditor = dynamic(() => import('./code-editor'), {
  ssr: false,
  loading: () => <div className="min-h-20 animate-pulse bg-code" aria-hidden="true" />,
})

export function RunnableCode({ initial }: { initial: string }) {
  const [code, setCode] = useState(initial)
  const [output, setOutput] = useState<{ stdout: string; error: string } | null>(null)
  const [running, setRunning] = useState(false)
  const [copied, setCopied] = useState(false)
  const [, startTransition] = useTransition()

  async function run() {
    setRunning(true)
    const result = await runPython(code)
    startTransition(() => {
      setOutput({ stdout: result.stdout, error: result.error })
      setRunning(false)
    })
  }

  function copy() {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  function askAi() {
    const out = output ? [output.stdout, output.error].filter(Boolean).join('\n') : ''
    window.dispatchEvent(
      new CustomEvent('ask-ai', {
        detail: {
          question: output?.error ? 'Explain this error and help me fix it' : 'Explain how this Python code works',
          code,
          output: out,
        },
      }),
    )
  }

  const dirty = code !== initial

  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-border bg-code text-code-foreground shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-1.5">
        <span className="font-mono text-xs text-white/50">python</span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="xs"
            className="text-white/70 hover:bg-white/10 hover:text-white"
            onClick={askAi}
            aria-label="Ask AI about this code"
          >
            <Sparkles className="text-fuchsia-300" /> Explain
          </Button>
          <Button
            variant="ghost"
            size="xs"
            className="text-white/70 hover:bg-white/10 hover:text-white"
            onClick={copy}
            aria-label="Copy code"
          >
            {copied ? <Check className="text-emerald-400" /> : <Copy />}
          </Button>
          {dirty && (
            <Button
              variant="ghost"
              size="xs"
              className="text-white/70 hover:bg-white/10 hover:text-white"
              onClick={() => {
                setCode(initial)
                setOutput(null)
              }}
            >
              <RotateCcw /> Reset
            </Button>
          )}
          <Button
            size="xs"
            className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300"
            onClick={run}
            onPointerEnter={preloadPython}
            onFocus={preloadPython}
            disabled={running}
          >
            {running ? <Loader2 className="animate-spin" /> : <Play />}
            {running ? 'Running' : 'Run'}
          </Button>
        </div>
      </div>
      <CodeEditor language="python" value={code} onChange={setCode} onRun={run} minHeight="48px" label="Editable Python example" />
      {(output || running) && (
        <div className="border-t border-white/10 bg-black/30 px-4 py-3 font-mono text-[0.8125rem] leading-relaxed" aria-live="polite">
          {running && !output && <p className="text-white/50">Starting Python engine (first run takes a few seconds)…</p>}
          {output && !output.stdout && !output.error && <p className="text-white/50">Ran with no output. Use print() to see values.</p>}
          {output?.stdout && <pre className="whitespace-pre-wrap break-words">{output.stdout}</pre>}
          {output?.error && <pre className="whitespace-pre-wrap break-words text-red-300">{output.error}</pre>}
        </div>
      )}
    </div>
  )
}
