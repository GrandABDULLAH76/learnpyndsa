'use client'

import { useProgress } from '@/lib/progress'

export function DoneMark({ slug }: { slug: string }) {
  return useProgress().lessons[slug] ? <span className="ml-2 text-success">✓ Done</span> : null
}
