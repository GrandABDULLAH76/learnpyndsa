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

const TEMPLATES = [
  {
    label: 'Hello & Input',
    stdin: 'Ada',
    code: `name = input("What is your name? ")
print(f"Hello, {name}!")

squares = [n * n for n in range(1, 6)]
print("Squares:", squares)
`,
  },
  {
    label: 'Binary Search',
    stdin: '',
    code: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([1, 3, 5, 7, 9, 11], 7))
`,
  },
  {
    label: 'BFS Graph',
    stdin: '',
    code: `from collections import deque

graph = {0: [1, 2], 1: [3], 2: [3, 4], 3: [], 4: []}
q = deque([0])
seen = {0}
order = []

while q:
    u = q.popleft()
    order.append(u)
    for v in graph[u]:
        if v not in seen:
            seen.add(v)
            q.append(v)

print("BFS order:", order)
`,
  },
  {
    label: 'DP Coin Change',
    stdin: '',
    code: `def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] <= amount else -1

print("Min coins:", coin_change([1, 3, 4], 6))
`,
  },
]

export function Playground() {
  const [code, setCode] = useState(TEMPLATES[0].code)
  const [stdin, setStdin] = useState(TEMPLATES[0].stdin)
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
    const hash = encodeShare({ lang: 'python', code })
    const url = `${window.location.origin}/playground#share=${hash}`
    navigator.clipboard?.writeText(url)
    window.history.replaceState(null, '', `#share=${hash}`)
    setShared(true)
    setTimeout(() => setShared(false), 1800)
  }

  function ask(question: string) {
    const output = out ? [out.stdout, out.error].filter(Boolean).join('\n') : ''
    window.dispatchEvent(new CustomEvent('ask-ai', { detail: { question, code, output } }))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-xs font-medium text-muted-foreground">Templates:</span>
        {TEMPLATES.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => {
              setCode(t.code)
              setStdin(t.stdin)
              setOut(null)
            }}
            className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium transition hover:border-python hover:text-python"
          >
            {t.label}
          </button>
        ))}
      </div>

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
