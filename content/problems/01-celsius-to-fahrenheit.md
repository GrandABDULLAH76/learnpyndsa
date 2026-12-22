---
title: Celsius to Fahrenheit
track: python
level: beginner
topic: Basics
fn: to_fahrenheit
lesson: hello-python
---
Return the temperature `c` (Celsius) in Fahrenheit.

```starter
def to_fahrenheit(c):
    pass
```

```solution
def to_fahrenheit(c):
    return c * 9 / 5 + 32
```

```tests
0 => 32.0
100 => 212.0
-40 => -40.0
```

```hints
- Multiply by 9/5, then add 32.
```
