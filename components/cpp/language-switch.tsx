'use client'

import { useEffect, useState } from 'react'
import { CppIde } from './cpp-ide'

export function LanguageSwitch({ children, code, cppView }: { children: React.ReactNode; code?: string; cppView?: React.ReactNode }) {
  const [cpp, setCpp] = useState(false)

  useEffect(() => {
    try {
      setCpp(localStorage.getItem('dsaLang') === 'cpp')
    } catch {}
  }, [])

  function choose(v: boolean) {
    setCpp(v)
    try {
      localStorage.setItem('dsaLang', v ? 'cpp' : 'python')
    } catch {}
  }
  return (
    <>
      <div className="mb-4 flex gap-2">
        {[false, true].map((v) => (
          <button key={String(v)} type="button" aria-pressed={cpp === v} onClick={() => choose(v)} className={`rounded-lg border px-4 py-2 font-medium ${cpp === v ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>
            {v ? 'C++' : 'Python'}
          </button>
        ))}
      </div>
      {cpp && (
        <div className="mb-8">
          {cppView ?? (
            <>
              <p className="mb-2 text-sm text-muted-foreground">Try the idea in C++ here. Lesson snippets below are in Python.</p>
              <CppIde initial={code} />
            </>
          )}
        </div>
      )}
      {(!cpp || !cppView) && children}
    </>
  )
}
