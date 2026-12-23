'use client'

import { useState } from 'react'

const START = '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello";\n}\n'
const box = 'w-full rounded-xl border border-border p-3 font-mono text-sm'
const btn = 'rounded-lg border border-border px-4 py-2 text-sm font-medium disabled:opacity-50'

export function CppIde({ initial = START, onCode }: { initial?: string; onCode?: (code: string) => void }) {
  const [code, setCode] = useState(initial)
  const [stdin, setStdin] = useState('')
  const [output, setOutput] = useState('')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [busy, setBusy] = useState(false)

  async function send(url: string, body: object, done: (d: { output?: string; answer?: string }) => void) {
    setBusy(true)
    try {
      const res = await fetch(url, { method: 'POST', body: JSON.stringify(body) })
      done(await res.json())
    } catch {
      done({ output: 'Request failed.', answer: 'Request failed.' })
    }
    setBusy(false)
  }

  const ask = (q: string) => send('/api/assist', { code, output, question: q }, (d) => setAnswer(d.answer ?? ''))

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 rounded-t-xl border border-border bg-card px-4 py-2">
        <span className="size-3 rounded-full bg-destructive" />
        <span className="size-3 rounded-full bg-dsa" />
        <span className="size-3 rounded-full bg-success" />
        <span className="ml-2 font-mono text-xs">main.cpp</span>
      </div>
      <textarea aria-label="C++ code" spellCheck={false} rows={14} value={code} onChange={(e) => { setCode(e.target.value); onCode?.(e.target.value) }} className={`${box} !mt-0 rounded-t-none bg-code leading-6 text-code-foreground`} />
      <textarea aria-label="Program input" placeholder="Input for cin (optional)" rows={2} value={stdin} onChange={(e) => setStdin(e.target.value)} className={`${box} bg-card`} />
      <button type="button" disabled={busy} className={`${btn} bg-primary text-primary-foreground`} onClick={() => send('/api/run', { code, stdin }, (d) => setOutput(d.output ?? ''))}>
        {busy ? 'Working…' : 'Run C++'}
      </button>
      {output && <pre className={`${box} overflow-x-auto bg-card`}>{output}</pre>}
      <div className="rounded-xl border border-border bg-card p-4">
        <p className="font-semibold">AI assistant</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {['Explain this code', 'Find the bug', 'Give me a hint'].map((q) => (
            <button key={q} type="button" disabled={busy} className={btn} onClick={() => ask(q)}>{q}</button>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input aria-label="Ask the assistant" placeholder="Ask a question" value={question} onChange={(e) => setQuestion(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm" />
          <button type="button" disabled={busy || !question} className={btn} onClick={() => ask(question)}>Ask</button>
        </div>
        {answer && <p className="mt-3 whitespace-pre-wrap text-sm">{answer}</p>}
      </div>
    </div>
  )
}
