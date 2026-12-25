import type { Metadata } from 'next'
import { StaticCode } from '@/components/learn/static-code'
import { RosettaStone } from '@/components/site/rosetta-stone'
import { PrintCheatsheetButton } from '@/components/site/print-button'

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
    title: 'C++20 essentials',
    language: 'cpp',
    code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int n = 5; long long big = 10000000000LL; double d = 3.14;
    char ch = 'A'; bool ok = true; string name = "Axon";
    cin >> n;
    cout << name << " " << n << "\\n";

    // Control flow
    if (n > 0) { /* ... */ } else if (n == 0) { /* ... */ } else { /* ... */ }
    for (int i = 0; i < n; i++) { /* ... */ }
    for (const auto& x : name) { /* ... */ }
    while (n > 0) n--;
    return 0;
}`,
  },
  {
    title: 'C++20 STL containers & algorithms',
    language: 'cpp',
    code: `#include <algorithm>
#include <map>
#include <numeric>
#include <queue>
#include <set>
#include <stack>
#include <unordered_map>
#include <unordered_set>
#include <vector>

// Dynamic array & sorting
vector<int> v = {3, 1, 2};
v.push_back(4);
sort(v.begin(), v.end());
reverse(v.begin(), v.end());
auto it = lower_bound(v.begin(), v.end(), 2);
int sum = accumulate(v.begin(), v.end(), 0);

// Hashing (O(1) avg) vs ordered BST (O(log n))
unordered_map<string, int> freq; freq.contains("py");
unordered_set<int> seen;
map<int, int> orderedMap;
set<int> orderedSet;

// Adapters
stack<int> st;
queue<int> q;
priority_queue<int> maxHeap;
priority_queue<int, vector<int>, greater<int>> minHeap;`,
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Cheatsheets</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">Quick reminders. Use them to jog your memory, not to replace understanding.</p>
        </div>
        <PrintCheatsheetButton />
      </div>
      <div className="mt-10">
        <RosettaStone />
      </div>
      <div className="mt-12 space-y-12">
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
    </div>
  )
}
