---
title: Factorial
track: python
level: beginner
topic: Recursion
fn: factorial
lesson: functions
---
Return `n!` for `n >= 0`.

```starter
def factorial(n):
    pass
```

```solution
def factorial(n):
    return 1 if n < 2 else n * factorial(n-1)
```

```tests
0 => 1
1 => 1
5 => 120
```

```hints
- What is the base case?
```
