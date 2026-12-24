'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Loader2, Send, Sparkles, Trash2, X } from 'lucide-react'

type Msg = { role: 'user' | 'model'; text: string }

const STARTERS = [
  'Explain Big-O in simple terms',
  'Python list vs C++ vector?',
  'When should I use a hash map?',
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [text, setText] = useState('')
  const [ctx, setCtx] = useState({ code: '', output: '' })
  const [busy, setBusy] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, busy, open])

  const send = useCallback(
    async (question: string, context: { code: string; output: string }) => {
      const trimmed = question.trim()
      if (!trimmed) return
      const next: Msg[] = [...msgs, { role: 'user', text: trimmed }]
      setMsgs(next)
      setText('')
      setBusy(true)
      let answer = 'The assistant could not be reached.'
      try {
        const res = await fetch('/api/assist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: next.slice(-8), ...context }),
        })
        answer = (await res.json()).answer ?? answer
      } catch { }
      setMsgs([...next, { role: 'model', text: answer }])
      setBusy(false)
    },
    [msgs],
  )

  useEffect(() => {
    const onAsk = (e: Event) => {
      const { question, code = '', output = '' } = (e as CustomEvent).detail ?? {}
      setOpen(true)
      setCtx({ code, output })
      if (question && !busy) send(question, { code, output })
    }
    window.addEventListener('ask-ai', onAsk)
    return () => window.removeEventListener('ask-ai', onAsk)
  }, [send, busy])

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <section
          aria-label="AI coding tutor"
          className="flex h-[32rem] max-h-[75dvh] w-[min(26rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-cpp" aria-hidden="true" />
              <p className="text-sm font-semibold">AI coding tutor</p>
            </div>
            <div className="flex items-center gap-1">
              {msgs.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMsgs([])
                    setCtx({ code: '', output: '' })
                  }}
                  aria-label="Clear chat"
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Trash2 className="size-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI tutor"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {ctx.code && (
            <div className="flex items-center justify-between border-b border-border bg-cpp/10 px-4 py-1.5 text-xs text-cpp">
              <span>Code context attached ({ctx.code.split('\n').length} lines)</span>
              <button type="button" onClick={() => setCtx({ code: '', output: '' })} className="underline">
                Detach
              </button>
            </div>
          )}

          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-3 text-sm">
            {!msgs.length && (
              <div className="space-y-3">
                <p className="text-muted-foreground">
                  Ask anything about Python, C++ or DSA. Hints come before full answers. Messages and attached code are sent to Google Gemini.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTERS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => send(q, ctx)}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs transition hover:border-python hover:text-python"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {msgs.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3 py-2 ${m.role === 'user'
                    ? 'ml-6 bg-primary text-primary-foreground'
                    : 'mr-2 border border-border bg-background'
                  }`}
              >
                {m.role === 'user' ? (
                  <p className="whitespace-pre-wrap break-words">{m.text}</p>
                ) : (
                  <div className="prose-chat space-y-2 break-words text-[0.84rem] leading-relaxed [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.8em] [&_ol]:list-decimal [&_ol]:pl-4 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-code [&_pre]:p-2.5 [&_pre]:text-code-foreground [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_ul]:list-disc [&_ul]:pl-4">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.text}</ReactMarkdown>
                  </div>
                )}
              </div>
            ))}

            {busy && (
              <p className="flex items-center gap-2 px-1 text-xs text-muted-foreground">
                <Loader2 className="size-3.5 animate-spin" /> Thinking…
              </p>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="flex gap-2 border-t border-border p-3"
            onSubmit={(e) => {
              e.preventDefault()
              if (text.trim() && !busy) send(text, ctx)
            }}
          >
            <input
              aria-label="Your question"
              placeholder="Ask about code or a concept…"
              value={text}
              maxLength={2000}
              onChange={(e) => setText(e.target.value)}
              className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              disabled={busy || !text.trim()}
              aria-label="Send message"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground disabled:opacity-40"
            >
              <Send className="size-4" />
            </button>
          </form>
        </section>
      )}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:scale-105"
      >
        {open ? <X className="size-4" /> : <Sparkles className="size-4" />}
        {open ? 'Close' : 'Ask AI'}
      </button>
    </div>
  )
}
