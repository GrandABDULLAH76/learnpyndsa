'use client'

import dynamic from 'next/dynamic'
import './studio.css'

const StudioApp = dynamic(
  () => import('./StudioApp').then((m) => m.StudioApp),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-[#1d1d1d] text-[#e6e6e6]">
        <div className="size-8 animate-spin rounded-full border-2 border-[#4772b3] border-t-transparent" />
        <p className="font-mono text-xs tracking-wider text-[#b8b8b8]">Loading Axon 3D DSA Studio…</p>
      </div>
    ),
  },
)

export function StudioLoader() {
  return <StudioApp />
}
