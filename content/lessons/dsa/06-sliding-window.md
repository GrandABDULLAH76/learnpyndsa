---
title: Sliding Window
level: intermediate
module: Core Techniques
summary: Maintain a moving range over an array or string to answer subarray questions in O(n).
minutes: 12
practice: longest-substring-no-repeat,best-time-to-buy-sell
---

When a question asks about a **contiguous** subarray or substring, think sliding window: expand the right edge, shrink the left edge when the window becomes invalid, and track the best answer.

## Fixed-size window

Maximum sum of any k consecutive numbers: slide by adding the new element and removing the old one.

```python
def max_sum_k(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]
        best = max(best, window)
    return best

print(max_sum_k([2, 1, 5, 1, 3, 2], 3))
```

## Variable-size window

Longest substring without repeating characters:

```python
def longest_unique(s):
    last_seen = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1       # shrink past the duplicate
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best

print(longest_unique("abcabcbb"), longest_unique("bbbb"), longest_unique(""))
```

## Template

```python
def window_template(nums):
    left = 0
    state = {}                 # counts, sum, etc.
    best = 0
    for right in range(len(nums)):
        # 1. add nums[right] to state
        while False:           # 2. while the window is invalid
            # remove nums[left] from state
            left += 1
        best = max(best, right - left + 1)   # 3. record answer
    return best
```

## Minimum window with a condition

Smallest subarray with sum at least `target` (positive numbers):

```python
def min_len(target, nums):
    left = total = 0
    best = float("inf")
    for right, x in enumerate(nums):
        total += x
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best == float("inf") else best

print(min_len(7, [2, 3, 1, 2, 4, 3]))
```

Although there is a `while` inside a `for`, each pointer only moves forward, so total work is O(n).

```quiz
Q: Which problems suit a sliding window?
A: Shortest path in a graph
A*: Contiguous subarray or substring questions
A: Sorting
A: Tree traversal
E: Windows are about contiguous ranges.
---
Q: What is the complexity of the variable window algorithms above?
A: O(n²)
A*: O(n)
A: O(n log n)
A: O(1)
E: Left and right each move at most n steps.
---
Q: In a fixed window of size k, how do you update the sum when sliding?
A: Recompute from scratch
A*: Add the entering element and subtract the leaving element
A: Sort the window
A: Multiply by k
E: That keeps each slide O(1).
```
