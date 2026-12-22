'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Replays an entrance animation every time an element scrolls into view.
export function Reveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      let order = 0
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.animate(
          [
            { opacity: 0, transform: 'translateY(40px) scale(0.96)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 600, delay: Math.min(order++, 8) * 80, easing: 'ease-out', fill: 'backwards' },
        )
      }
    })
    document
      .querySelectorAll('main h1, main h2, main section, main li, main a.border')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return null
}
