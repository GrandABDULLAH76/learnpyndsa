'use client'

import { useState } from 'react'
import { runCpp } from '@/lib/cpp-runtime'

const START = '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello";\n}\n'
const box = 'w-full rounded-xl border border-border p-3 font-mono text-sm'
const btn = 'rounded-lg border border-border px-4 py-2 text-sm font-medium disabled:opacity-50'

export function CppIde({ initial = START, onCode }: { initial?: string; onCode?: (code: string) => void }) {
  const [code, setCode] = useState(initial)
  const [stdin, setStdin] = useState('')
  const [output, setOutput] = useState('')
  const [busy, setBusy] = useState(false)
  const change = (v: string) => { setCode(v); onCode?.(v) }

  async function run() {
    setBusy(true)
    const r = await runCpp(code, stdin)
    setOutput([r.stdout, r.error].filter(Boolean).join('\n') || '(no output)')
    setBusy(false)
  }
  const ask = (question: string) => window.dispatchEvent(new CustomEvent('ask-ai', { detail: { question, code, output } }))

  return (
    <div className="space-y-3">
      <textarea aria-label="C++ code (Tab indents, Escape leaves)" spellCheck={false} rows={14} value={code} onChange={(e) => change(e.target.value)}
        onKeyDown={(e) => {
          const t = e.currentTarget
          if (e.key === 'Escape') t.blur()
          if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); t.setRangeText('    ', t.selectionStart, t.selectionEnd, 'end'); change(t.value) }
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !busy) run()
        }}
        className={`${box} bg-code leading-6 text-code-foreground`} />
      <textarea aria-label="Program input" placeholder="Input for cin (optional)" rows={2} value={stdin} onChange={(e) => setStdin(e.target.value)} className={`${box} bg-card`} />
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy} onClick={run} className={`${btn} bg-primary text-primary-foreground`}>{busy ? 'Compiling… (first run downloads the compiler)' : 'Run C++'}</button>
        {['Explain this code', 'Find the bug', 'Give me a hint'].map((q) => <button key={q} type="button" className={btn} onClick={() => ask(q)}>{q}</button>)}
      </div>
      {output && <pre aria-live="polite" className={`${box} overflow-x-auto bg-card`}>{output}</pre>}
    </div>
  )
}
