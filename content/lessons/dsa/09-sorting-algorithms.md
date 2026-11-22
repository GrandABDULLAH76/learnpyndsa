---
title: Sorting Algorithms
level: intermediate
module: Recursion and Sorting
summary: Bubble, insertion, merge and quick sort, plus when to use the built-in.
minutes: 15
practice: merge-intervals,sort-colors
---

| Algorithm | Best | Average | Worst | Space | Stable |
| --- | --- | --- | --- | --- | --- |
| Bubble | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting | O(n + k) | O(n + k) | O(n + k) | O(k) | Yes |

A sort is **stable** if equal items keep their original relative order.

## Insertion sort

Great for small or nearly sorted data.

```python
def insertion_sort(a):
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return a

print(insertion_sort([5, 2, 4, 6, 1, 3]))
```

## Merge sort

Divide in half, sort each half, merge the sorted halves.

```python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
```

The recursion is log n levels deep and each level merges n items: O(n log n).

## Quick sort

Pick a pivot, partition into smaller and larger, recurse.

```python
import random

def quick_sort(a):
    if len(a) <= 1:
        return a
    pivot = random.choice(a)
    less = [x for x in a if x < pivot]
    equal = [x for x in a if x == pivot]
    more = [x for x in a if x > pivot]
    return quick_sort(less) + equal + quick_sort(more)

print(quick_sort([10, 7, 8, 9, 1, 5, 7]))
```

A random pivot makes the O(n²) worst case extremely unlikely.

## Counting sort

When values are small integers, skip comparisons entirely.

```python
def counting_sort(a, max_value):
    counts = [0] * (max_value + 1)
    for x in a:
        counts[x] += 1
    out = []
    for value, c in enumerate(counts):
        out.extend([value] * c)
    return out

print(counting_sort([3, 1, 2, 3, 0, 1], 3))
```

## In practice

Use `sorted()` / `.sort()`: it is Timsort, stable, O(n log n), and highly optimised. Learn the algorithms to understand trade-offs and for interviews.

```python
people = [("Ada", 30), ("Bob", 25), ("Cy", 30)]
print(sorted(people, key=lambda p: (-p[1], p[0])))
```

```quiz
Q: Which sort guarantees O(n log n) in the worst case and is stable?
A: Quick sort
A: Bubble sort
A*: Merge sort
A: Counting sort
E: Merge sort always splits evenly and keeps equal items in order.
---
Q: What algorithm does Python's sorted() use?
A: Quick sort
A: Heap sort
A*: Timsort
A: Bubble sort
E: Timsort is a hybrid of merge and insertion sort.
---
Q: When can you beat O(n log n)?
A: Never
A*: For small-range integers using counting or radix sort
A: With recursion
A: With a bigger list
E: Comparison sorts have an n log n lower bound; non-comparison sorts do not.
```
