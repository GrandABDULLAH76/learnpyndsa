'use client'

import { useState } from 'react'
import { CPP_PROBLEMS, CPP_STARTER } from '@/lib/cpp-problems'
import { setDone, useProgress } from '@/lib/progress'
import { runCpp } from '@/lib/cpp-runtime'
import { CppIde } from './cpp-ide'

export function CppPractice() {
  const progress = useProgress()
  const [p, setP] = useState(CPP_PROBLEMS[0])
  const [result, setResult] = useState('')
  const [code, setCode] = useState(CPP_STARTER)
  const [busy, setBusy] = useState(false)

  async function submit() {
    setBusy(true)
    setResult('Checking…')
    try {
      for (const t of p.tests) {
        const r = await runCpp(code, t.input)
        if (!r.ok) {
          setResult(r.error)
          setBusy(false)
          return
        }
        if (r.stdout.trim() !== t.output) {
          setResult(`❌ Input "${t.input}": expected "${t.output}", got "${r.stdout.trim()}"`)
          setBusy(false)
          return
        }
      }
      setDone('problems', `cpp/${p.slug}`, true)
      setResult('✅ All tests passed')
    } catch {
      setResult('Could not check your code. Try again.')
    }
    setBusy(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {CPP_PROBLEMS.map((q) => (
          <button key={q.slug} type="button" disabled={busy} onClick={() => { setP(q); setCode(CPP_STARTER); setResult('') }} className={`rounded-full border px-4 py-1.5 text-sm ${p === q ? 'border-python bg-python/15 font-semibold' : 'border-border'}`}>
            {progress.problems[`cpp/${q.slug}`] ? '✓ ' : ''}{q.title}
          </button>
        ))}
      </div>
      <p className="text-lg">{p.task}</p>
      <CppIde key={p.slug} initial={CPP_STARTER} onCode={setCode} />
      <button type="button" disabled={busy} onClick={submit} className="rounded-lg bg-success px-5 py-2 font-semibold text-white disabled:opacity-50">Submit</button>
      {result && <p role="status" className="whitespace-pre-wrap font-medium">{result}</p>}
    </div>
  )
}
