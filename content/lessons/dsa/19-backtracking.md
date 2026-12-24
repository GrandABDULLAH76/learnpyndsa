---
title: Backtracking
level: advanced
module: Advanced Patterns
summary: Explore all valid choices systematically using choose, explore, and un-choose.
minutes: 14
---

**Backtracking** is controlled brute force: you build a candidate solution step by step, **prune** dead ends immediately, and **undo** your last choice when returning so you can try the next branch.

## The universal template
1. **Base case:** if the current path is a complete answer, record a **copy**.
2. **Loop** over available choices.
3. **Choose** -> **Explore** (recurse) -> **Un-choose** (undo).

## Generating all subsets

```python
def subsets(nums):
    result = []
    path = []

    def backtrack(start):
        result.append(path[:])  # copy current path
        for i in range(start, len(nums)):
            path.append(nums[i])     # choose
            backtrack(i + 1)         # explore
            path.pop()               # un-choose

    backtrack(0)
    return result

print(subsets([1, 2, 3]))
```

## Generating permutations

```python
def permutations(nums):
    result = []
    used = [False] * len(nums)
    path = []

    def backtrack():
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result

print(permutations([1, 2, 3]))
```

> **Classic bug:** Always append `path[:]` (a copy), never `path` directly — otherwise every entry in `result` points to the same empty list at the end!

```quiz
Q: Why must we append `path[:]` instead of `path` inside a backtracking base case?
A: Lists cannot be appended to lists
A*: path is mutated in place later, so without copying every saved result would change too
A: It makes recursion O(n)
E: Python lists are stored by reference; copying freezes a snapshot of the current solution.
---
Q: How many subsets exist for a set of 3 distinct elements?
A: 6
A*: 8
A: 9
E: Each element has 2 choices (include or skip), giving 2^3 = 8 subsets including the empty subset.
```
