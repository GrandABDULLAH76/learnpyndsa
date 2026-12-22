---
title: Dynamic Programming
level: advanced
module: Dynamic Programming
summary: Solve overlapping subproblems once and reuse the answers.
minutes: 20
practice: climbing-stairs,max-subarray
---
Use dynamic programming when a problem breaks into smaller problems that repeat.

## Memoization (top down)

Write the recursion, then cache each answer.

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))
```

## Tabulation (bottom up)

Build answers from the smallest case. Here we find the fewest coins for an amount.

```python
def min_coins(coins, amount):
    best = [0] + [float("inf")] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                best[a] = min(best[a], best[a - c] + 1)
    return best[amount] if best[amount] != float("inf") else -1

print(min_coins([1, 3, 4], 6))  # 2
```

## How to approach it

1. Define what one state means.
2. Write how it depends on smaller states.
3. Set the base cases.

```quiz
Q: What does memoization do?
A*: Caches results of repeated calls
A: Sorts the input first
E: Each subproblem is then solved only once.
```
