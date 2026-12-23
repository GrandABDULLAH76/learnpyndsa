'use client'

import { useCallback, useEffect, useState } from 'react'

type Msg = { role: 'user' | 'model'; text: string }

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [text, setText] = useState('')
  const [ctx, setCtx] = useState({ code: '', output: '' })
  const [busy, setBusy] = useState(false)

  const send = useCallback(async (question: string, context: { code: string; output: string }) => {
    const next: Msg[] = [...msgs, { role: 'user', text: question }]
    setMsgs(next); setText(''); setBusy(true)
    let answer = 'The assistant could not be reached.'
    try {
      const res = await fetch('/api/assist', { method: 'POST', body: JSON.stringify({ messages: next.slice(-8), ...context }) })
      answer = (await res.json()).answer
    } catch {}
    setMsgs([...next, { role: 'model', text: answer }]); setBusy(false)
  }, [msgs])

  useEffect(() => {
    const onAsk = (e: Event) => {
      const { question, code, output } = (e as CustomEvent).detail
      setOpen(true); setCtx({ code, output })
      if (!busy) send(question, { code, output })
    }
    window.addEventListener('ask-ai', onAsk)
    return () => window.removeEventListener('ask-ai', onAsk)
  }, [send, busy])

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <section aria-label="AI tutor" className="flex h-[28rem] max-h-[70dvh] w-[min(24rem,calc(100vw-2rem))] flex-col rounded-2xl border border-border bg-card p-3 shadow-2xl">
          <p className="font-semibold">AI coding tutor</p>
          <div aria-live="polite" className="my-2 flex-1 space-y-2 overflow-y-auto text-sm">
            {!msgs.length && <p className="text-muted-foreground">Ask about Python, C++ or DSA. Messages and attached code are sent to Google Gemini.</p>}
            {msgs.map((m, i) => <p key={i} className={`whitespace-pre-wrap break-words rounded-lg p-2 ${m.role === 'user' ? 'bg-muted' : 'border border-border'}`}>{m.text}</p>)}
            {busy && <p>Thinking…</p>}
          </div>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (text.trim() && !busy) send(text, ctx) }}>
            <input aria-label="Your question" value={text} maxLength={2000} onChange={(e) => setText(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm" />
            <button disabled={busy} className="rounded-lg bg-primary px-3 text-sm text-primary-foreground">Send</button>
          </form>
        </section>
      )}
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg">{open ? 'Close' : 'Ask AI'}</button>
    </div>
  )
}
