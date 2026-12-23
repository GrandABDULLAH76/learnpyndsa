import type { Metadata } from 'next'
import { StaticCode } from '@/components/learn/static-code'

export const metadata: Metadata = {
  title: 'Cheatsheets',
  description: 'Quick reference for Python syntax, built-in data structures, Big-O complexity and common DSA patterns.',
}

const SHEETS: { title: string; note?: string; language: string; code: string }[] = [
  {
    title: 'Python essentials',
    language: 'python',
    code: `# Types and conversion
int("7"), float("2.5"), str(10), bool(0), list("abc"), tuple([1, 2]), set([1, 1, 2])

# Strings
s.strip(); s.split(","); ",".join(parts); s.replace("a", "b")
s.lower(); s.upper(); s.startswith("x"); s.find("y"); f"{name}: {n:.2f}"

# Lists
a.append(x); a.extend(b); a.insert(i, x); a.pop(); a.pop(0); a.remove(x)
a.sort(key=len, reverse=True); sorted(a); a[::-1]; a[1:4]

# Dicts and sets
d.get(k, default); d.setdefault(k, []); d.items(); {k: v for k, v in pairs}
s.add(x); s.discard(x); a | b; a & b; a - b; a ^ b

# Control flow
for i, x in enumerate(items, start=1): ...
for a, b in zip(xs, ys): ...
while cond: ...
x = y if cond else z

# Functions
def f(a, b=1, *args, **kwargs): ...
lambda x: x * 2
try: ... except ValueError as e: ... else: ... finally: ...
with open("f.txt") as fh: ...`,
  },
  {
    title: 'Handy standard library',
    language: 'python',
    code: `from collections import Counter, defaultdict, deque, OrderedDict
Counter("banana").most_common(2)      # [('a', 3), ('n', 2)]
defaultdict(list)["k"].append(1)
q = deque([1, 2]); q.appendleft(0); q.popleft()

import heapq
h = []; heapq.heappush(h, 3); heapq.heappop(h)   # min-heap
heapq.nlargest(3, nums); heapq.heapify(nums)

import bisect
bisect.bisect_left(sorted_list, x); bisect.insort(sorted_list, x)

from itertools import permutations, combinations, product, accumulate
from functools import lru_cache, reduce
@lru_cache(maxsize=None)
def fib(n): return n if n < 2 else fib(n - 1) + fib(n - 2)

import math
math.gcd(a, b); math.isqrt(n); math.inf; math.comb(n, k)`,
  },
  {
    title: 'Big-O at a glance',
    note: 'Average case unless noted.',
    language: 'text',
    code: `Structure        Access   Search   Insert    Delete
list (array)     O(1)     O(n)     O(n)      O(n)      append is amortised O(1)
dict / set       -        O(1)     O(1)      O(1)      worst case O(n)
deque            O(n)     O(n)     O(1) ends O(1) ends
heap             -        O(n)     O(log n)  O(log n)  peek min is O(1)
balanced BST     O(log n) O(log n) O(log n)  O(log n)
linked list      O(n)     O(n)     O(1)*     O(1)*     *given the node

Algorithm            Time             Space
binary search        O(log n)         O(1)
merge sort           O(n log n)       O(n)
quick sort           O(n log n) avg   O(log n)
Python sorted()      O(n log n)       O(n)
BFS / DFS            O(V + E)         O(V)
Dijkstra (heap)      O((V + E) log V) O(V)
Typical DP table     O(states x work) O(states)`,
  },
  {
    title: 'Problem-solving patterns',
    language: 'text',
    code: `Sorted array, pair or range      -> two pointers
Contiguous subarray / substring  -> sliding window
Count / lookup / duplicates      -> hash map or set
Next greater / matching brackets -> monotonic stack / stack
Shortest path, levels            -> BFS (unweighted), Dijkstra (weighted)
All combinations / permutations  -> backtracking
Optimal substructure + overlap   -> dynamic programming
Top-k / running median           -> heap
Search on answer or sorted data  -> binary search
Connected groups                 -> union-find or DFS
Local choice is provably optimal -> greedy`,
  },
]

export default function CheatsheetsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Cheatsheets</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">Quick reminders. Use them to jog your memory, not to replace understanding.</p>
      <div className="mt-10 space-y-12">
        {SHEETS.map((s) => (
          <section key={s.title} aria-labelledby={s.title.replace(/\s+/g, '-')}>
            <h2 id={s.title.replace(/\s+/g, '-')} className="text-2xl font-semibold tracking-tight">
              {s.title}
            </h2>
            {s.note && <p className="mt-1 text-sm text-muted-foreground">{s.note}</p>}
            <div className="mt-4">
              <StaticCode code={s.code} language={s.language} />
            </div>
          </section>
        ))}
      </div>
      <section className="mt-12 rounded-3xl border border-border bg-python/10 p-6">
        <h2 className="text-2xl font-semibold">C++ cheatsheet</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="min-w-0 rounded-xl border border-border bg-card p-4">
            <h3 className="font-semibold">Basics</h3>
            <pre className="mt-2 overflow-x-auto text-sm">{"#include <iostream>\nusing namespace std;\nint x = 5;\ncin >> x;\ncout << x << endl;"}</pre>
          </div>
          <div className="min-w-0 rounded-xl border border-border bg-card p-4">
            <h3 className="font-semibold">Control flow</h3>
            <pre className="mt-2 overflow-x-auto text-sm">{"if (x > 0) { } else { }\nfor (int i = 0; i < 5; i++) { }\nwhile (x > 0) x--;"}</pre>
          </div>
          <div className="min-w-0 rounded-xl border border-border bg-card p-4">
            <h3 className="font-semibold">Containers</h3>
            <pre className="mt-2 overflow-x-auto text-sm">{"vector<int> v = {1, 2};\nv.push_back(3);\nmap<string, int> m;\nset<int> s;\nstack<int> st;\nqueue<int> q;"}</pre>
          </div>
          <div className="min-w-0 rounded-xl border border-border bg-card p-4">
            <h3 className="font-semibold">Algorithms</h3>
            <pre className="mt-2 overflow-x-auto text-sm">{"sort(v.begin(), v.end());\nreverse(v.begin(), v.end());\nbinary_search(v.begin(), v.end(), 2);"}</pre>
          </div>
        </div>
      </section>
    </div>
  )
}
