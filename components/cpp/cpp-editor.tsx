'use client'

import { useState } from 'react'
import { CppIde } from './cpp-ide'

export type Example = { title: string; about: string; code: string }

export function CppEditor({ examples = [] }: { examples?: Example[] }) {
  const [active, setActive] = useState<Example | null>(null)
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        {examples.map((ex) => (
          <button key={ex.title} type="button" onClick={() => setActive(ex)} className={`rounded-lg border px-3 py-1.5 text-sm ${active === ex ? 'border-python bg-python/10' : 'border-border bg-card'}`}>
            {ex.title}
          </button>
        ))}
      </div>
      {active && <p className="mb-3 text-muted-foreground">{active.about}</p>}
      <CppIde key={active?.title ?? 'blank'} initial={active?.code} />
    </div>
  )
}
