'use client'

import { useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

const PY_KEYWORDS = new Set(
  'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case'.split(
    ' ',
  ),
)
const PY_BUILTINS = new Set(
  'print len range int str float bool list dict set tuple sum min max sorted enumerate zip map filter abs any all type isinstance input open reversed round super self cls'.split(
    ' ',
  ),
)

const CPP_KEYWORDS = new Set(
  'alignas alignof and auto bool break case catch char class const constexpr continue decltype default delete do double else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept nullptr operator override private protected public register return short signed sizeof static static_assert struct switch template this throw true try typedef typename union unsigned using virtual void volatile while'.split(
    ' ',
  ),
)
const CPP_TYPES = new Set(
  'std string vector map unordered_map set unordered_set stack queue deque priority_queue pair array tuple unique_ptr shared_ptr weak_ptr make_unique make_shared function cout cin cerr endl ostream istream fstream ifstream ofstream size_t exception runtime_error sort reverse lower_bound upper_bound binary_search count_if min max swap thread mutex lock_guard'.split(
    ' ',
  ),
)

const PY_TOKEN = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\\\n])*"|f?'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g
const CPP_TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(\s*#(?:include|define|ifdef|ifndef|endif|pragma)[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?[uUlLfF]?\b)|([A-Za-z_]\w*)/g

function highlightPython(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let key = 0
  for (const m of code.matchAll(PY_TOKEN)) {
    const index = m.index ?? 0
    if (index > last) out.push(code.slice(last, index))
    const [text, comment, string, number, word] = m
    let cls = ''
    if (comment) cls = 'text-slate-400 italic'
    else if (string) cls = 'text-lime-300'
    else if (number) cls = 'text-amber-300'
    else if (word && PY_KEYWORDS.has(word)) cls = 'text-fuchsia-300'
    else if (word && PY_BUILTINS.has(word)) cls = 'text-sky-300'
    out.push(cls ? <span key={key++} className={cls}>{text}</span> : text)
    last = index + text.length
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}

function highlightCpp(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let key = 0
  for (const m of code.matchAll(CPP_TOKEN)) {
    const index = m.index ?? 0
    if (index > last) out.push(code.slice(last, index))
    const [text, comment, preproc, string, number, word] = m
    let cls = ''
    if (comment) cls = 'text-slate-400 italic'
    else if (preproc) cls = 'text-cyan-300'
    else if (string) cls = 'text-lime-300'
    else if (number) cls = 'text-amber-300'
    else if (word && CPP_KEYWORDS.has(word)) cls = 'text-fuchsia-300'
    else if (word && CPP_TYPES.has(word)) cls = 'text-sky-300'
    out.push(cls ? <span key={key++} className={cls}>{text}</span> : text)
    last = index + text.length
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}

export function StaticCode({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false)
  const lang = language.toLowerCase()
  const isPython = lang === 'py' || lang === 'python'
  const isCpp = lang === 'cpp' || lang === 'c++' || lang === 'cc' || lang === 'c'

  function copy() {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="not-prose group relative my-4">
      <button
        type="button"
        onClick={copy}
        aria-label="Copy code snippet"
        className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/40 px-2 py-1 font-mono text-[0.7rem] text-white/75 opacity-80 transition hover:bg-black/60 hover:text-white group-hover:opacity-100"
      >
        {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre className="overflow-x-auto rounded-xl border border-border bg-code px-4 py-3.5 pr-20 font-mono text-[0.8125rem] leading-relaxed text-code-foreground shadow-sm">
        <code>{isPython ? highlightPython(code) : isCpp ? highlightCpp(code) : code}</code>
      </pre>
    </div>
  )
}
