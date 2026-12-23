import { CppPractice } from '@/components/cpp/cpp-practice'

export const metadata = { title: 'C++ practice' }

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="mb-6 text-4xl font-semibold tracking-tight">C++ practice</h1>
      <CppPractice />
    </div>
  )
}
