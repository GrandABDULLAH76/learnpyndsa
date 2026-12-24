'use client'

import { useEffect, useState } from 'react'
import { decodeShare } from '@/lib/share'
import { CppIde } from './cpp-ide'

export function LanguageSwitch({
  children,
  code,
  cppView,
  hideLabel = false,
}: {
  children: React.ReactNode
  code?: string
  cppView?: React.ReactNode
  hideLabel?: boolean
}) {
  const [cpp, setCpp] = useState(false)

  useEffect(() => {
    try {
      const shared = decodeShare(window.location.hash)
      if (shared) {
        setCpp(shared.lang === 'cpp')
        return
      }
      setCpp(localStorage.getItem('dsaLang') === 'cpp')
    } catch { }
  }, [])

  function choose(v: boolean) {
    setCpp(v)
    try {
      localStorage.setItem('dsaLang', v ? 'cpp' : 'python')
    } catch { }
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-xl border border-border bg-card p-1" role="group" aria-label="Choose language">
          {[
            { v: false, label: 'Python', activeCls: 'bg-python text-white shadow-sm' },
            { v: true, label: 'C++', activeCls: 'bg-cpp text-white shadow-sm' },
          ].map(({ v, label, activeCls }) => (
            <button
              key={label}
              type="button"
              aria-pressed={cpp === v}
              onClick={() => choose(v)}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${cpp === v ? activeCls : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              {label}
            </button>
          ))}
        </div>
        {!hideLabel && code && cpp && (
          <span className="text-xs text-muted-foreground">
            Runnable C++20 implementation — explanations below apply to both Python and C++.
          </span>
        )}
      </div>

      {cpp && (
        <div className="mb-8">
          {cppView ?? <CppIde initial={code} minHeight="220px" showStdin={false} />}
        </div>
      )}

      {(!cpp || !cppView) && children}
    </>
  )
}
