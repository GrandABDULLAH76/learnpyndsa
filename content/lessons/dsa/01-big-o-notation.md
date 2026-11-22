---
title: Big-O Notation
level: beginner
module: Foundations
summary: Measure how running time and memory grow with input size.
minutes: 14
practice: contains-duplicate
---

Big-O describes how the cost of an algorithm **grows** as the input size `n` grows. It ignores constants and small terms because we care about scale.

| Notation | Name | Example |
| --- | --- | --- |
| O(1) | Constant | Dict lookup, array index |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Scan a list |
| O(n log n) | Linearithmic | Merge sort, `sorted()` |
| O(n²) | Quadratic | Nested loops over the same data |
| O(2ⁿ) | Exponential | Naive subsets, naive Fibonacci |
| O(n!) | Factorial | All permutations |

## Counting operations

```python
def constant(items):
    return items[0]                 # O(1)

def linear(items):
    total = 0
    for x in items:                 # n steps
        total += x
    return total                    # O(n)

def quadratic(items):
    pairs = 0
    for a in items:                 # n * n steps
        for b in items:
            pairs += 1
    return pairs                    # O(n^2)

print(constant([5, 6]), linear([1, 2, 3]), quadratic([1, 2, 3]))
```

## Watch it grow

```python
import math
print(f"{'n':>8} {'log n':>8} {'n log n':>12} {'n^2':>14}")
for n in [10, 100, 1000, 10000]:
    print(f"{n:>8} {math.log2(n):>8.1f} {n * math.log2(n):>12.0f} {n * n:>14}")
```

At n = 10,000 a quadratic algorithm needs 100 million steps while a linear one needs 10,000. That is the difference between instant and unusable.

## Rules for simplifying

1. Drop constants: O(3n) becomes O(n).
2. Drop lower terms: O(n² + n) becomes O(n²).
3. Sequential steps add; nested steps multiply.
4. Different inputs use different variables: O(a + b), not O(n).

## Space complexity

Space counts the **extra** memory you allocate, not the input itself. Building a set of n items is O(n) space; swapping two variables is O(1).

```python
def has_duplicate_slow(items):       # O(n^2) time, O(1) space
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicate_fast(items):       # O(n) time, O(n) space
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False

print(has_duplicate_slow([1, 2, 3, 1]), has_duplicate_fast([1, 2, 3]))
```

This is the most common trade-off in DSA: **spend memory to save time**.

## Best, average, worst

Big-O usually describes the worst case. Quick sort is O(n log n) on average but O(n²) in the worst case; hash lookups are O(1) on average.

```quiz
Q: What is the time complexity of two sequential loops, each over n items?
A: O(n²)
A*: O(n)
A: O(2n²)
A: O(log n)
E: n + n = 2n, and constants are dropped.
---
Q: Which complexity grows fastest?
A: O(n log n)
A: O(n²)
A*: O(2ⁿ)
A: O(n)
E: Exponential growth overtakes polynomial growth.
---
Q: What is the space complexity of the has_duplicate_fast above?
A: O(1)
A*: O(n)
A: O(n²)
A: O(log n)
E: The set can store up to n items.
```
