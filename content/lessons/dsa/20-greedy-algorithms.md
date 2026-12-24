---
title: Greedy Algorithms
level: advanced
module: Advanced Patterns
summary: Make the locally best choice at each step — and know when that guarantees a global optimum.
minutes: 11
---

A **greedy** algorithm builds a solution step by step, always picking whichever choice looks best **right now** without looking back or revisiting previous decisions.

When the problem has the right mathematical structure, greedy algorithms are dramatically simpler and faster than dynamic programming (often **O(n log n)** for sorting, or **O(n)** for a single scan).

## Example 1: Activity Selection (Max Non-Overlapping Meetings)
Sort intervals by **earliest finish time** — finishing sooner always leaves the most room for remaining meetings!

```python
def max_meetings(intervals):
    intervals = sorted(intervals, key=lambda x: x[1])
    count = 0
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count

print(max_meetings([[1, 4], [2, 3], [3, 5], [0, 6], [5, 7]]))
```

## Example 2: Jump Game

```python
def can_jump(nums):
    farthest = 0
    for i, step in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + step)
    return True

print(can_jump([2, 3, 1, 1, 4]))  # True
print(can_jump([3, 2, 1, 0, 4]))  # False
```

> **When greedy FAILS:** Coin change with coins `[1, 3, 4]` and target `6`! Greedy picks `4 + 1 + 1` (3 coins), while the true optimum is `3 + 3` (2 coins). Always test counterexamples before trusting a greedy hunch — if a counterexample exists, switch to **dynamic programming**.

```quiz
Q: For selecting the maximum number of non-overlapping meetings, how should you sort the intervals?
A: By start time
A*: By earliest finish time
A: By longest duration
E: Choosing the meeting that ends earliest leaves the maximum remaining timeline for future meetings.
---
Q: Why does a greedy largest-coin-first strategy fail on coins `[1, 3, 4]` for amount `6`?
A: It runs in O(n^2) time
A*: It picks 4+1+1 (3 coins) instead of the optimal 3+3 (2 coins)
A: It enters an infinite loop
E: Local optimality doesn't guarantee global optimality here; Coin Change requires dynamic programming for arbitrary denominations.
```
