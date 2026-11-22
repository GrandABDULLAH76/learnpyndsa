---
title: Functions
level: beginner
module: Functions
summary: Define reusable code with parameters, defaults, *args, **kwargs and lambdas.
minutes: 14
practice: is-palindrome,factorial
---

Functions let you name a piece of logic and reuse it.

```python
def greet(name):
    return f"Hello, {name}!"

print(greet("Ada"))
```

## Parameters

```python
def power(base, exponent=2):
    return base ** exponent

print(power(3))              # 9
print(power(2, 10))          # 1024
print(power(exponent=3, base=2))   # keyword arguments
```

## *args and **kwargs

```python
def total(*numbers):
    return sum(numbers)

def describe(**info):
    return ", ".join(f"{k}={v}" for k, v in info.items())

print(total(1, 2, 3, 4))
print(describe(name="Ada", age=36))

nums = [1, 2, 3]
print(total(*nums))          # unpack a list into arguments
```

## Return values

A function without `return` gives back `None`. Return several values as a tuple.

```python
def divmod_safe(a, b):
    if b == 0:
        return None
    return a // b, a % b

print(divmod_safe(17, 5))
print(divmod_safe(1, 0))
```

## Scope

Variables assigned in a function are local.

```python
count = 0

def increment():
    global count    # avoid when you can
    count += 1

increment(); increment()
print(count)
```

## Mutable default trap

```python
def bad(item, bucket=[]):
    bucket.append(item)
    return bucket

print(bad(1), bad(2))   # the SAME list is reused!

def good(item, bucket=None):
    bucket = [] if bucket is None else bucket
    bucket.append(item)
    return bucket

print(good(1), good(2))
```

## Lambdas and higher-order functions

```python
square = lambda x: x * x
print(list(map(square, [1, 2, 3])))
print(list(filter(lambda x: x % 2 == 0, range(10))))
print(sorted(["bb", "a", "ccc"], key=lambda s: -len(s)))
```

```quiz
Q: What does a function without a return statement return?
A: 0
A: ""
A*: None
A: It raises an error
E: Falling off the end returns None.
---
Q: Why is `def f(x, items=[])` risky?
A: Lists cannot be defaults
A*: The default list is created once and shared between calls
A: It is slower
A: It is a syntax error
E: Use None as the default and create a new list inside.
---
Q: What does f(*[1, 2, 3]) do?
A: Passes one list argument
A*: Passes 1, 2, 3 as separate arguments
A: Multiplies the list
A: Raises an error
E: The star unpacks an iterable into positional arguments.
```
