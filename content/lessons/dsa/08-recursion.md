---
title: Recursion
level: intermediate
module: Recursion and Sorting
summary: Solve problems by reducing them to smaller copies of themselves.
minutes: 12
practice: fibonacci-sequence,climbing-stairs
---

A recursive function calls itself on a smaller input. Every recursive function needs:

1. **Base case**: the smallest input you can answer directly.
2. **Recursive case**: reduce the problem and trust the call to solve the smaller one.

```python
def factorial(n):
    if n <= 1:                 # base case
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

## The call stack

Each call gets a frame. Tracing helps you see what is happening:

```python
def trace(n, depth=0):
    print("  " * depth + f"enter {n}")
    if n == 0:
        return 0
    result = n + trace(n - 1, depth + 1)
    print("  " * depth + f"return {result}")
    return result

trace(3)
```

Python limits recursion depth (about 1000). Very deep recursion needs an iterative version.

```python
import sys
print(sys.getrecursionlimit())
```

## Thinking recursively

Sum a nested list, reverse a string, power by squaring:

```python
def reverse(s):
    return s if len(s) <= 1 else reverse(s[1:]) + s[0]

def fast_pow(x, n):
    if n == 0:
        return 1
    half = fast_pow(x, n // 2)
    return half * half * (x if n % 2 else 1)

def deep_sum(items):
    return sum(deep_sum(i) if isinstance(i, list) else i for i in items)

print(reverse("abc"), fast_pow(2, 30), deep_sum([1, [2, [3, 4]], 5]))
```

`fast_pow` makes one recursive call on half the size, so it is O(log n).

## The repeated-work problem

```python
calls = 0
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(20), calls)
```

Naive Fibonacci recomputes the same values exponentially. **Memoization** fixes that:

```python
from functools import lru_cache

@lru_cache(None)
def fib_fast(n):
    return n if n < 2 else fib_fast(n - 1) + fib_fast(n - 2)

print(fib_fast(90))
```

## Divide and conquer

Split the input, solve each half, combine. Merge sort, quick sort and binary search all follow this pattern.

```quiz
Q: What happens if a recursive function has no base case?
A: It returns None
A*: It recurses until a RecursionError
A: It runs once
A: Python adds one
E: Without termination the stack overflows.
---
Q: What is the time complexity of naive recursive Fibonacci?
A: O(n)
A: O(n²)
A*: O(2ⁿ)
A: O(log n)
E: Each call spawns two more calls.
---
Q: What makes fast_pow O(log n)?
A: It uses a loop
A*: Each step halves the exponent
A: It caches results
A: It uses multiplication
E: Halving n repeatedly takes log n steps.
```
