import { CppIde } from '@/components/cpp/cpp-ide'
import { LanguageSwitch } from '@/components/cpp/language-switch'
import type { Metadata } from 'next'
import { Playground } from '@/components/playground/playground'

export const metadata: Metadata = {
  title: 'Python & C++ playground',
  description: 'A free online Python and C++20 editor that runs entirely in your browser. Supports stdin input, the standard library, and AI hints.',
}

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Playground</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
        Experiment in Python or C++20. Both run right in your browser with zero setup.
      </p>
      <div className="mt-8">
        <LanguageSwitch
          hideLabel
          cppView={<CppIde draftKey="playground-cpp" shareable minHeight="360px" maxHeight="640px" />}
        >
          <Playground />
        </LanguageSwitch>
      </div>
    </div>
  )
}
