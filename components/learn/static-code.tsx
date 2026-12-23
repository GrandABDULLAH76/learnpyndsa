import type { ReactNode } from 'react'

const KEYWORDS = new Set(
  'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(
    ' ',
  ),
)
const BUILTINS = new Set(
  'print len range int str float bool list dict set tuple sum min max sorted enumerate zip map filter abs any all type isinstance input open reversed round super self cls'.split(
    ' ',
  ),
)

const TOKEN = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\\\n])*"|f?'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let key = 0
  for (const m of code.matchAll(TOKEN)) {
    const index = m.index ?? 0
    if (index > last) out.push(code.slice(last, index))
    const [text, comment, string, number, word] = m
    let cls = ''
    if (comment) cls = 'text-slate-400 italic'
    else if (string) cls = 'text-lime-300'
    else if (number) cls = 'text-amber-300'
    else if (word && KEYWORDS.has(word)) cls = 'text-fuchsia-300'
    else if (word && BUILTINS.has(word)) cls = 'text-sky-300'
    out.push(
      cls ? (
        <span key={key++} className={cls}>
          {text}
        </span>
      ) : (
        text
      ),
    )
    last = index + text.length
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}

export function StaticCode({ code, language }: { code: string; language: string }) {
  const isPython = language === 'py' || language === 'python'
  return (
    <pre className="not-prose my-6 overflow-x-auto rounded-xl border border-border bg-code px-4 py-3.5 font-mono text-[0.8125rem] leading-relaxed text-code-foreground shadow-sm">
      <code>{isPython ? highlight(code) : code}</code>
    </pre>
  )
}
