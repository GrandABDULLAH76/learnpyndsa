'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { Check, Loader2, Play, Share2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { preloadPython, runPython } from '@/lib/python-runtime'
import { decodeShare, encodeShare } from '@/lib/share'

const CodeEditor = dynamic(() => import('@/components/learn/code-editor'), {
  ssr: false,
  loading: () => <div className="min-h-[360px] animate-pulse bg-code" aria-hidden="true" />,
})

const SAMPLE = `name = input("What is your name? ")
print(f"Hello, {name}!")

squares = [n * n for n in range(1, 6)]
print("Squares:", squares)
`

export function Playground() {
  const [code, setCode] = useState(SAMPLE)
  const [stdin, setStdin] = useState('Ada')
  const [out, setOut] = useState<{ stdout: string; error: string } | null>(null)
  const [running, setRunning] = useState(false)
  const [shared, setShared] = useState(false)

  useEffect(() => {
    const snippet = decodeShare(window.location.hash)
    if (snippet && snippet.lang === 'python') {
      setCode(snippet.code)
    }
  }, [])

  async function run() {
    setRunning(true)
    const result = await runPython(code, stdin)
    setOut({ stdout: result.stdout, error: result.error })
    setRunning(false)
  }

  function share() {
    const url = `${window.location.origin}/playground#share=${encodeShare({ lang: 'python', code })}`
    navigator.clipboard?.writeText(url)
    window.history.replaceState(null, '', `#share=${encodeShare({ lang: 'python', code })}`)
    setShared(true)
    setTimeout(() => setShared(false), 1800)
  }

  function ask(question: string) {
    const output = out ? [out.stdout, out.error].filter(Boolean).join('\n') : ''
    window.dispatchEvent(new CustomEvent('ask-ai', { detail: { question, code, output } }))
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="overflow-hidden rounded-xl border border-border bg-code text-code-foreground shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-1.5">
            <span className="font-mono text-xs text-white/50">main.py · Python 3</span>
            <div className="flex items-center gap-1.5">
              <Button
                variant="ghost"
                size="xs"
                className="text-white/75 hover:bg-white/10 hover:text-white"
                onClick={share}
              >
                {shared ? <Check className="text-emerald-400" /> : <Share2 />}
                {shared ? 'Link copied' : 'Share'}
              </Button>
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
          <CodeEditor language="python" value={code} onChange={setCode} onRun={run} minHeight="360px" maxHeight="640px" label="Python playground editor" />
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="stdin" className="mb-1.5 block text-sm font-medium">
              Input (one line per input() call)
            </label>
            <textarea
              id="stdin"
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-border bg-card p-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div>
            <h2 className="mb-1.5 text-sm font-medium">Output</h2>
            <div className="min-h-40 rounded-lg bg-code p-3.5 font-mono text-[0.8125rem] leading-relaxed text-code-foreground" aria-live="polite">
              {running && !out && <p className="text-white/50">Starting Python engine (first run takes a few seconds)…</p>}
              {!running && !out && <p className="text-white/50">Press Run or Ctrl/Cmd + Enter.</p>}
              {out?.stdout && <pre className="whitespace-pre-wrap break-words">{out.stdout}</pre>}
              {out?.error && <pre className="whitespace-pre-wrap break-words text-red-300">{out.error}</pre>}
              {out && !out.stdout && !out.error && <p className="text-white/50">Ran with no output.</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Explain this code', 'Find the bug', 'How can I improve this?'].map((q) => (
          <Button key={q} variant="outline" size="xs" onClick={() => ask(q)}>
            <Sparkles className="text-python" /> {q}
          </Button>
        ))}
      </div>
    </div>
  )
}
