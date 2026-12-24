'use client'

import { useState } from 'react'
import { StaticCode } from '@/components/learn/static-code'

const TOPICS = [
  {
    id: 'arrays',
    label: 'Lists & Vectors',
    py: `nums = [3, 1, 4]
nums.append(5)
nums.pop()
nums.sort()
n = len(nums)
sub = nums[1:3]`,
    cpp: `vector<int> nums = {3, 1, 4};
nums.push_back(5);
nums.pop_back();
sort(nums.begin(), nums.end());
int n = nums.size();
vector<int> sub(nums.begin() + 1, nums.begin() + 3);`,
  },
  {
    id: 'maps',
    label: 'Dicts & Hash Maps',
    py: `freq = {}
for ch in "banana":
    freq[ch] = freq.get(ch, 0) + 1

if "a" in freq:
    print(freq["a"])`,
    cpp: `unordered_map<char, int> freq;
for (char ch : string("banana")) {
    freq[ch]++;
}
if (freq.contains('a')) {
    cout << freq['a'] << "\\n";
}`,
  },
  {
    id: 'sets',
    label: 'Sets',
    py: `seen = {1, 2, 3}
seen.add(4)
seen.discard(2)
exists = 3 in seen`,
    cpp: `unordered_set<int> seen = {1, 2, 3};
seen.insert(4);
seen.erase(2);
bool exists = seen.contains(3);`,
  },
  {
    id: 'heaps',
    label: 'Heaps & Priority Queues',
    py: `import heapq
h = []
heapq.heappush(h, 5)
heapq.heappush(h, 1)
smallest = heapq.heappop(h)`,
    cpp: `#include <queue>
priority_queue<int, vector<int>, greater<int>> minH;
minH.push(5);
minH.push(1);
int smallest = minH.top();
minH.pop();`,
  },
  {
    id: 'sorting',
    label: 'Custom Sorting',
    py: `pairs = [(1, 5), (2, 3), (3, 4)]
pairs.sort(key=lambda p: p[1])`,
    cpp: `vector<pair<int, int>> pairs = {{1, 5}, {2, 3}, {3, 4}};
sort(pairs.begin(), pairs.end(), [](const auto& a, const auto& b) {
    return a.second < b.second;
});`,
  },
  {
    id: 'loops',
    label: 'Loops & Enumeration',
    py: `for i, val in enumerate(nums):
    print(i, val)

for x in reversed(nums):
    print(x)`,
    cpp: `for (int i = 0; i < (int)nums.size(); i++) {
    cout << i << " " << nums[i] << "\\n";
}
for (int i = (int)nums.size() - 1; i >= 0; i--) {
    cout << nums[i] << "\\n";
}`,
  },
] as const

export function RosettaStone() {
  const [active, setActive] = useState<string>(TOPICS[0].id)
  const topic = TOPICS.find((t) => t.id === active) ?? TOPICS[0]

  return (
    <section aria-labelledby="rosetta-heading" className="rounded-3xl border border-border bg-card p-6">
      <p className="font-mono text-xs uppercase tracking-wider text-cpp">Side-by-Side Translator</p>
      <h2 id="rosetta-heading" className="mt-1 text-2xl font-semibold tracking-tight">
        Python ↔ C++20 Rosetta Stone
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Compare everyday data structures and idioms side by side when switching between Python and C++.
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Select Rosetta Stone topic">
        {TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={active === t.id}
            onClick={() => setActive(t.id)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
              active === t.id ? 'border-foreground bg-foreground text-background' : 'border-border hover:bg-muted'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="min-w-0">
          <p className="mb-1 font-mono text-xs font-semibold text-python">Python 3</p>
          <StaticCode code={topic.py} language="python" />
        </div>
        <div className="min-w-0">
          <p className="mb-1 font-mono text-xs font-semibold text-cpp">C++20</p>
          <StaticCode code={topic.cpp} language="cpp" />
        </div>
      </div>
    </section>
  )
}
