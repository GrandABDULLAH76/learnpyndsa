import { LanguageSwitch } from '@/components/cpp/language-switch'
import type { Metadata } from 'next'
import { Playground } from '@/components/playground/playground'

export const metadata: Metadata = {
  title: 'Python playground',
  description: 'A free online Python editor that runs entirely in your browser. Supports input(), the standard library and long scripts.',
}

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Playground</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Experiment in Python or C++. Python runs in your browser. C++ runs on an online compiler.
      </p>
      <div className="mt-8">
        <LanguageSwitch><Playground /></LanguageSwitch>
      </div>
    </div>
  )
}
