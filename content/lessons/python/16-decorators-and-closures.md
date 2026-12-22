---
title: Closures and Decorators
level: advanced
module: Advanced Python
summary: Functions that return functions, and how decorators wrap behaviour around them.
minutes: 14
practice: compose-functions
---

Functions are **first-class objects**: you can pass them around, return them and store them.

## Closures

An inner function can remember variables from the function that created it.

```python
def make_multiplier(factor):
    def multiply(x):
        return x * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(10), triple(10))

def counter():
    count = 0
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

c = counter()
print(c(), c(), c())
```

## Decorators

A decorator takes a function and returns a new function with extra behaviour.

```python
import time
from functools import wraps

def timed(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(f"{fn.__name__} took {time.perf_counter() - start:.6f}s")
        return result
    return wrapper

@timed
def slow_sum(n):
    return sum(range(n))

print(slow_sum(1_000_000))
```

`@timed` above `def` is shorthand for `slow_sum = timed(slow_sum)`.

## Decorators with arguments

```python
from functools import wraps
def repeat(times):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*a, **kw):
            for _ in range(times):
                result = fn(*a, **kw)
            return result
        return wrapper
    return decorator

@repeat(3)
def hello():
    print("hello")

hello()
```

## Memoization

Cache results of expensive pure functions.

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
print(fib.cache_info())
```

Without the cache `fib(80)` would take longer than the age of the universe; with it, it takes microseconds. This idea is exactly dynamic programming.

```quiz
Q: What is a closure?
A: A function with no arguments
A*: An inner function that remembers variables from its enclosing scope
A: A class method
A: A way to close files
E: make_multiplier(2) returns a function that still knows factor=2.
---
Q: What does @decorator above def f mean?
A: f = decorator
A*: f = decorator(f)
A: decorator = f
A: f is called twice
E: Decoration is syntactic sugar for reassigning the name.
---
Q: Why use @wraps(fn)?
A: To speed up the wrapper
A*: To preserve the original function's name and docstring
A: To catch errors
A: To make it async
E: Without it, introspection shows the wrapper instead.
```
