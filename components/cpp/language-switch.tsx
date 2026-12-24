'use client'

import { useEffect, useState } from 'react'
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
          <span className="text-xs text-muted-foreground">Try the C++20 version below — lesson explanations apply to both languages.</span>
        )}
      </div>

      {cpp && (
        <div className="mb-8">
          {cppView ?? (
            <div className="rounded-2xl border border-cpp/30 bg-cpp/5 p-4">
              <p className="mb-3 text-sm font-medium text-cpp">Runnable C++20 example</p>
              <CppIde initial={code} minHeight="220px" showStdin={false} />
            </div>
          )}
        </div>
      )}

      {(!cpp || !cppView) && children}
    </>
  )
}
