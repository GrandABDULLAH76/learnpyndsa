import type { Metadata } from 'next'
import { StudioLoader } from '@/components/studio/StudioLoader'

export const metadata: Metadata = {
  title: '3D DSA Studio',
  description: 'Interactive 3D Data Structures & Algorithms visualizer with live in-browser C++ execution tracing and 31 reference C++ programs.',
}

export default function StudioPage() {
  return <StudioLoader />
}
