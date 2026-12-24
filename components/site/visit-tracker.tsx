'use client'

import { useEffect } from 'react'
import { recordVisit, type LastVisited } from '@/lib/progress'

export function VisitTracker({ href, title, track }: Omit<LastVisited, 'at'>) {
  useEffect(() => {
    recordVisit({ href, title, track })
  }, [href, title, track])
  return null
}
