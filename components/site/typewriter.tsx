'use client'

import { useEffect, useState } from 'react'

const PHRASES = [
  'Write your first Python program today.',
  'Master arrays, trees and graphs.',
  'Practise C++ with instant tests.',
  'Keep your streak alive.',
]

export function Typewriter() {
  const [i, setI] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const full = PHRASES[i]

  useEffect(() => {
    const done = !deleting && length === full.length
    const timer = setTimeout(
      () => {
        if (done) setDeleting(true)
        else if (deleting && length === 0) {
          setDeleting(false)
          setI((i + 1) % PHRASES.length)
        } else setLength(length + (deleting ? -1 : 1))
      },
      done ? 1800 : deleting ? 30 : 60,
    )
    return () => clearTimeout(timer)
  }, [i, length, deleting, full])

  return (
    <p className="mt-4 min-h-16 font-mono text-lg font-semibold text-python sm:min-h-8 sm:text-xl">
      <span className="sr-only">{PHRASES.join(' ')}</span>
      <span aria-hidden="true">
        {full.slice(0, length)}
        <span className="animate-pulse">|</span>
      </span>
    </p>
  )
}
