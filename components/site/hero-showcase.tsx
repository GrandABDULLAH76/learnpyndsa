'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { ensureAudio, playKeyClick } from '@/lib/typing-sound'

interface Snippet {
  id: 'python' | 'cpp' | 'dsa'
  label: string
  filename: string
  badge: string
  accent: string
  dot: string
  code: string
}

const SNIPPETS: Snippet[] = [
  {
    id: 'python',
    label: 'Python',
    filename: 'two_sum.py',
    badge: 'O(n) Hash Map',
    accent: 'text-python',
    dot: 'bg-python',
    code: `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]`,
  },
  {
    id: 'cpp',
    label: 'C++20',
    filename: 'two_sum.cpp',
    badge: 'STL unordered_map',
    accent: 'text-cpp',
    dot: 'bg-cpp',
    code: `#include <unordered_map>
#include <vector>
using namespace std;

vector<int> twoSum(vector<int>& nums, int t) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); i++) {
        if (seen.contains(t - nums[i]))
            return {seen[t - nums[i]], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
  },
  {
    id: 'dsa',
    label: 'DSA',
    filename: 'binary_search.py',
    badge: 'O(log n) Search',
    accent: 'text-dsa',
    dot: 'bg-dsa',
    code: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
  },
]

const SUBHEADINGS = [
  'Write real Python 3, C++20, and DSA code right inside your browser.',
  'Step through 13 interactive visualizers for trees, graphs, sorting & DP.',
  'Solve 42 graded problems with instant tests, hints & dual-language switching.',
  'Ask the built-in AI coding tutor whenever you get stuck on a bug.',
]

const PY_KEYWORDS = new Set('def for in if return while else elif import from and or not True False None'.split(' '))
const PY_BUILTINS = new Set('print len enumerate range dict set list'.split(' '))
const CPP_KEYWORDS = new Set('using namespace int for if return const auto void while else'.split(' '))
const CPP_TYPES = new Set('vector unordered_map std string'.split(' '))
const TOKEN_RE = /(\/\/[^\n]*|#[^\n]*)|(\s*#include[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(<[^>]+>)|(\b\d+\b)|([A-Za-z_]\w*)/g

function highlightLine(text: string, lang: 'python' | 'cpp' | 'dsa') {
  const isCpp = lang === 'cpp'
  const out: React.ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of text.matchAll(TOKEN_RE)) {
    const idx = m.index ?? 0
    if (idx > last) out.push(text.slice(last, idx))
    const [tok, comment, preproc, str, angle, num, word] = m
    let cls = ''
    if (comment) cls = 'text-slate-400 italic'
    else if (preproc) cls = 'text-cyan-300'
    else if (str) cls = 'text-lime-300'
    else if (isCpp && angle && text.trimStart().startsWith('#include')) cls = 'text-lime-300'
    else if (num) cls = 'text-amber-300'
    else if (word && (isCpp ? CPP_KEYWORDS.has(word) : PY_KEYWORDS.has(word))) cls = 'text-fuchsia-300'
    else if (word && (isCpp ? CPP_TYPES.has(word) : PY_BUILTINS.has(word))) cls = 'text-sky-300'
    out.push(cls ? <span key={k++} className={cls}>{tok}</span> : tok)
    last = idx + tok.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

export function HeroTypingText({ soundOn }: { soundOn: boolean }) {
  const [idx, setIdx] = useState(0)
  const [len, setLen] = useState(SUBHEADINGS[0].length)
  const [phase, setPhase] = useState<'pause' | 'erasing' | 'typing'>('pause')
  const soundRef = useRef(soundOn)
  soundRef.current = soundOn

  useEffect(() => {
    const current = SUBHEADINGS[idx]
    let timer: ReturnType<typeof setTimeout>

    if (phase === 'pause') {
      timer = setTimeout(() => setPhase('erasing'), 2400)
    } else if (phase === 'erasing') {
      if (len > 0) {
        timer = setTimeout(() => {
          setLen((l) => l - 1)
          if (soundRef.current && len % 3 === 0) playKeyClick(true)
        }, 16)
      } else {
        setIdx((i) => (i + 1) % SUBHEADINGS.length)
        setPhase('typing')
      }
    } else {
      if (len < current.length) {
        timer = setTimeout(() => {
          setLen((l) => l + 1)
          if (soundRef.current && len % 2 === 0) playKeyClick(false)
        }, 28)
      } else {
        setPhase('pause')
      }
    }
    return () => clearTimeout(timer)
  }, [idx, len, phase])

  return (
    <p className="mt-5 min-h-[3.5rem] max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
      {SUBHEADINGS[idx].slice(0, len)}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.18em] animate-pulse bg-python align-baseline"
      />
    </p>
  )
}

export function HeroCodeShowcase({
  soundOn,
  onToggleSound,
}: {
  soundOn: boolean
  onToggleSound: () => void
}) {
  const [snipIdx, setSnipIdx] = useState(0)
  const [len, setLen] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'pause' | 'erasing'>('typing')
  const [paused, setPaused] = useState(false)
  const [copied, setCopied] = useState(false)
  const soundRef = useRef(soundOn)
  soundRef.current = soundOn

  const snippet = SNIPPETS[snipIdx]

  useEffect(() => {
    if (paused) return
    const target = snippet.code
    let timer: ReturnType<typeof setTimeout>

    if (phase === 'typing') {
      if (len < target.length) {
        const ch = target[len]
        const delay = ch === '\n' ? 75 : ch === ' ' ? 14 : 22 + Math.random() * 14
        timer = setTimeout(() => {
          setLen((l) => l + 1)
          if (soundRef.current && ch !== ' ' && ch !== '\n') playKeyClick(false)
        }, delay)
      } else {
        setPhase('pause')
      }
    } else if (phase === 'pause') {
      timer = setTimeout(() => setPhase('erasing'), 2100)
    } else {
      if (len > 0) {
        timer = setTimeout(() => {
          setLen((l) => Math.max(0, l - 4))
          if (soundRef.current && len % 12 < 4) playKeyClick(true)
        }, 12)
      } else {
        setSnipIdx((i) => (i + 1) % SNIPPETS.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timer)
  }, [snipIdx, len, phase, paused, snippet.code])

  function selectSnippet(i: number) {
    setSnipIdx(i)
    setLen(0)
    setPhase('typing')
    setPaused(false)
  }

  function copy() {
    navigator.clipboard?.writeText(snippet.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="min-w-0 rounded-2xl border border-border bg-card/90 p-3 shadow-2xl backdrop-blur lg:rotate-1">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-1.5">
          <div className="mr-1.5 flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-destructive" />
            <span className="size-2.5 rounded-full bg-dsa" />
            <span className="size-2.5 rounded-full bg-success" />
          </div>
          {SNIPPETS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => selectSnippet(i)}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.7rem] font-medium transition ${
                i === snipIdx ? 'bg-secondary text-foreground ring-1 ring-border' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className={`size-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute typing sound' : 'Enable typing sound'}
            title={soundOn ? 'Mute typing sound' : 'Enable typing sound'}
            className={`inline-flex size-7 items-center justify-center rounded-md border transition ${
              soundOn ? 'border-python/50 bg-python/15 text-python' : 'border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {soundOn ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume typing animation' : 'Pause typing animation'}
            title={paused ? 'Resume' : 'Pause'}
            className="inline-flex size-7 items-center justify-center rounded-md border border-border text-muted-foreground transition hover:text-foreground"
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-border bg-code">
        <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-1.5 font-mono text-[0.7rem]">
          <span className="text-white/60">{snippet.filename}</span>
          <div className="flex items-center gap-2">
            <span className={snippet.accent}>{snippet.badge}</span>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy snippet"
              className="inline-flex items-center gap-1 rounded border border-white/15 bg-black/30 px-1.5 py-0.5 text-white/70 transition hover:text-white"
            >
              {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <pre className="h-[19rem] overflow-x-auto px-4 py-3.5 font-mono text-[0.8rem] leading-relaxed text-code-foreground">
          <code>
            {highlightLine(snippet.code.slice(0, len), snippet.id)}
            <span aria-hidden="true" className="ml-0.5 inline-block h-[1.1em] w-[7px] translate-y-[0.18em] animate-pulse bg-emerald-400/90 align-baseline" />
          </code>
        </pre>
      </div>
    </div>
  )
}

export function HeroShowcase({ children }: { children?: React.ReactNode }) {
  const [soundOn, setSoundOn] = useState(false)

  function toggleSound() {
    ensureAudio()
    setSoundOn((s) => !s)
  }

  return (
    <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.08fr_1fr] lg:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium">
            ✨ Free · No signup · Runs in your browser
          </p>
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              soundOn
                ? 'border-python/50 bg-python/15 text-python'
                : 'border-border bg-card text-muted-foreground hover:text-foreground'
            }`}
          >
            {soundOn ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
            {soundOn ? 'Typing sound on' : 'Sound off'}
          </button>
        </div>

        <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-6xl">
          Learn <span className="text-python">Python</span>, <span className="text-cpp">C++</span> and <span className="text-dsa">DSA</span> by writing code.
        </h1>

        <HeroTypingText soundOn={soundOn} />

        {children}
      </div>

      <HeroCodeShowcase soundOn={soundOn} onToggleSound={toggleSound} />
    </div>
  )
}
