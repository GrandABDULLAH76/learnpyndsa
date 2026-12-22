---
title: Heaps and Priority Queues
level: intermediate
module: Linked Structures and Trees
summary: Get the smallest or largest element fast, and solve top-k problems.
minutes: 12
practice: kth-largest-element,top-k-frequent
---

A **heap** is a tree stored in an array where each parent is smaller (min-heap) or larger (max-heap) than its children. The root is always the extreme value.

| Operation | Cost |
| --- | --- |
| Peek min | O(1) |
| Push | O(log n) |
| Pop min | O(log n) |
| Build from list (`heapify`) | O(n) |

Python's `heapq` is a **min**-heap on a plain list.

```python
import heapq

h = []
for x in [5, 1, 8, 3, 2]:
    heapq.heappush(h, x)
print(h[0])                                   # smallest
print([heapq.heappop(h) for _ in range(len(h))])

nums = [9, 4, 7, 1]
heapq.heapify(nums)
print(nums[0])
```

## Max-heap trick

Negate values.

```python
import heapq
h = []
for x in [5, 1, 8]:
    heapq.heappush(h, -x)
print(-heapq.heappop(h))
```

## Priority with tuples

Tuples compare element by element, so `(priority, item)` works.

```python
import heapq
tasks = []
heapq.heappush(tasks, (2, "write"))
heapq.heappush(tasks, (1, "plan"))
heapq.heappush(tasks, (3, "ship"))
while tasks:
    print(heapq.heappop(tasks))
```

## Top-K with a size-k heap

Keeping a min-heap of size k and evicting the smallest leaves the k largest in O(n log k).

```python
import heapq
def kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]

print(kth_largest([3, 2, 1, 5, 6, 4], 2))
print(heapq.nlargest(3, [3, 2, 1, 5, 6, 4]))
```

## Merge k sorted lists

```python
import heapq
def merge_k(lists):
    heap = [(l[0], i, 0) for i, l in enumerate(lists) if l]
    heapq.heapify(heap)
    out = []
    while heap:
        val, i, j = heapq.heappop(heap)
        out.append(val)
        if j + 1 < len(lists[i]):
            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))
    return out

print(merge_k([[1, 4, 7], [2, 5], [3, 6, 8]]))
```

## Running median: two heaps

A max-heap for the lower half and a min-heap for the upper half keep the median at the tops.

```python
import heapq
class Median:
    def __init__(self):
        self.lo, self.hi = [], []     # lo is a max-heap (negated)

    def add(self, x):
        heapq.heappush(self.lo, -x)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))

    def median(self):
        if len(self.lo) > len(self.hi):
            return -self.lo[0]
        return (-self.lo[0] + self.hi[0]) / 2

m = Median()
for x in [5, 2, 8, 1]:
    m.add(x)
    print(m.median())
```

```quiz
Q: Which heapq call returns the smallest element without removing it?
A: heapq.heappop(h)
A*: h[0]
A: h[-1]
A: heapq.peek(h)
E: The root of the min-heap is at index 0.
---
Q: How do you make a max-heap with heapq?
A: heapq.maxheap()
A*: Push negated values
A: Reverse the list
A: Use sorted
E: Negate on push and negate again on pop.
---
Q: Complexity of finding the k largest of n numbers using a size-k heap?
A: O(n)
A*: O(n log k)
A: O(n²)
A: O(k log n)
E: Each of the n items costs at most log k.
```
