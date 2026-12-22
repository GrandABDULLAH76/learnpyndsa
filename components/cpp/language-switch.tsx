'use client'

import { useState } from 'react'
import { CppIde } from './cpp-ide'

export function LanguageSwitch({ children, code }: { children: React.ReactNode; code?: string }) {
  const [cpp, setCpp] = useState(false)
  return (
    <>
      <div className="mb-4 flex gap-2">
        {[false, true].map((v) => (
          <button key={String(v)} type="button" aria-pressed={cpp === v} onClick={() => setCpp(v)} className={`rounded-lg border px-4 py-2 font-medium ${cpp === v ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>
            {v ? 'C++' : 'Python'}
          </button>
        ))}
      </div>
      {cpp ? (
        <div>
          <CppIde initial={code} />
        </div>
      ) : (
        children
      )}
    </>
  )
}
