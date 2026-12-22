---
title: Climbing Stairs
track: dsa
level: beginner
topic: Dynamic Programming
fn: climb_stairs
lesson: recursion
---
You climb 1 or 2 steps at a time. How many ways are there to reach step `n`?

```starter
def climb_stairs(n):
    pass
```

```solution
def climb_stairs(n):
    a, b = 1, 1
    for _ in range(n-1):
        a, b = b, a+b
    return b
```

```tests
1 => 1
2 => 2
5 => 8
```

```hints
- It follows the Fibonacci pattern.
```
