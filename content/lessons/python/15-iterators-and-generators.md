---
title: Iterators and Generators
level: advanced
module: Advanced Python
summary: Produce values lazily and process huge streams with constant memory.
minutes: 14
practice: fibonacci-sequence,flatten-deep
---

An **iterable** can be looped over. An **iterator** produces values one at a time via `next()`.

```python
it = iter([10, 20, 30])
print(next(it), next(it), next(it))
try:
    next(it)
except StopIteration:
    print("exhausted")
```

## Generators

A function with `yield` becomes a generator: it pauses and resumes, remembering its state.

```python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(5)))

def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

from itertools import islice
print(list(islice(fib(), 10)))
```

The Fibonacci generator is **infinite** yet uses almost no memory because values are produced on demand.

## Pipelines

```python
def numbers():
    for i in range(1, 20):
        yield i

def evens(it):
    return (n for n in it if n % 2 == 0)

def squared(it):
    return (n * n for n in it)

print(list(squared(evens(numbers()))))
```

## yield from and send

```python
def flatten(items):
    for item in items:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item

print(list(flatten([1, [2, [3, 4]], 5])))
```

## Writing an iterator class

```python
class Range2:
    def __init__(self, stop):
        self.i, self.stop = 0, stop
    def __iter__(self):
        return self
    def __next__(self):
        if self.i >= self.stop:
            raise StopIteration
        self.i += 2
        return self.i - 2

print(list(Range2(9)))
```

Generators are single-use. Once exhausted, create a new one.

```quiz
Q: What does `yield` do?
A: Ends the function
A*: Produces a value and pauses the function until the next request
A: Returns a list
A: Imports a module
E: State is preserved between yields.
---
Q: Why use a generator for a huge file?
A: It is faster at everything
A*: It processes one item at a time with constant memory
A: It sorts automatically
A: It caches the file
E: Lazy evaluation avoids loading everything at once.
---
Q: What happens when you iterate a generator twice?
A: It restarts
A*: The second pass is empty because it is exhausted
A: Error always
A: It doubles values
E: Generators are one-shot iterators.
```
