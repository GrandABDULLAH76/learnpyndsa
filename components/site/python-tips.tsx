import { RunnableCode } from '@/components/learn/runnable-code'

const TIPS = [
 {
  "title": "Swap two values",
  "tip": "No temporary variable is needed.",
  "code": "a, b = 1, 2\na, b = b, a\nprint(a, b)"
 },
 {
  "title": "Debug with f-strings",
  "tip": "Add = to print the name with the value.",
  "code": "total = 42\nprint(f\"{total=}\")"
 },
 {
  "title": "Loop with a counter",
  "tip": "enumerate is cleaner than range(len(...)).",
  "code": "for i, name in enumerate([\"Ali\", \"Sara\"], start=1):\n    print(i, name)"
 },
 {
  "title": "Loop over two lists",
  "tip": "zip pairs items by position.",
  "code": "for n, m in zip([\"Ali\", \"Sara\"], [80, 92]):\n    print(n, m)"
 },
 {
  "title": "Count items",
  "tip": "Counter does the tallying for you.",
  "code": "from collections import Counter\nprint(Counter(\"banana\").most_common(2))"
 },
 {
  "title": "Sort by a field",
  "tip": "Give sorted a key function.",
  "code": "marks = {\"Ali\": 80, \"Sara\": 92}\nprint(sorted(marks, key=marks.get, reverse=True))"
 },
 {
  "title": "Safe dictionary lookup",
  "tip": "get returns a default instead of an error.",
  "code": "ages = {\"Ali\": 19}\nprint(ages.get(\"Sara\", \"unknown\"))"
 },
 {
  "title": "Fast queue for BFS",
  "tip": "deque removes from the left in constant time.",
  "code": "from collections import deque\nq = deque([1, 2, 3])\nprint(q.popleft(), list(q))"
 }
]

const GUIDES = [
  ['8 Python f-string tricks', 'https://www.codextron.dev/articles/python-f-string-tricks/'],
  ['Free resources to learn Python', 'https://www.codextron.dev/resources/learn-python-free/'],
  ['Python virtual environment commands', 'https://www.codextron.dev/snippets/python-venv/'],
  ['Read and write JSON files', 'https://www.codextron.dev/snippets/python-json-files/'],
]

export function PythonTips() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight">Python tips</h2>
      <p className="mt-2 text-muted-foreground">Open a tip, run it and change it.</p>
      <div className="mt-6 grid items-start gap-4 md:grid-cols-2">
        {TIPS.map((t) => (
          <details key={t.title} className="min-w-0 rounded-2xl border border-border bg-card p-5">
            <summary className="cursor-pointer font-semibold">{t.title}</summary>
            <p className="my-3 text-sm text-muted-foreground">{t.tip}</p>
            <RunnableCode initial={t.code} />
          </details>
        ))}
      </div>
      <p className="mt-6 text-sm">
        Further reading on Codextron:{' '}
        {GUIDES.map(([name, url]) => (
          <a key={url} href={url} target="_blank" rel="noreferrer" className="mr-3 text-python underline">{name}</a>
        ))}
      </p>
    </section>
  )
}
