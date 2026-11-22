---
title: Context Managers
level: advanced
module: Advanced Python
summary: Guarantee setup and cleanup with the with statement.
minutes: 8
practice: longest-common-prefix
---

A context manager runs setup code on entering a `with` block and cleanup on exiting it, even if an error occurs.

## Writing one as a class

```python
class Timer:
    def __enter__(self):
        import time
        self.start = time.perf_counter()
        return self

    def __exit__(self, exc_type, exc, tb):
        import time
        self.elapsed = time.perf_counter() - self.start
        print(f"elapsed: {self.elapsed:.4f}s")
        return False      # False means: do not swallow exceptions

with Timer() as t:
    total = sum(i * i for i in range(500_000))
print(total)
```

## With contextlib

The `@contextmanager` decorator turns a generator into a context manager. Code before `yield` is setup, code after is cleanup.

```python
from contextlib import contextmanager

@contextmanager
def tag(name):
    print(f"<{name}>", end="")
    try:
        yield
    finally:
        print(f"</{name}>")

with tag("b"):
    print("bold text", end="")
```

## Suppressing errors

```python
from contextlib import suppress

with suppress(ZeroDivisionError):
    print(1 / 0)
print("continues")
```

Real uses: files, database transactions, locks, temporary directories, changing settings and restoring them.

```quiz
Q: Which two methods define a context manager class?
A: __open__ and __close__
A*: __enter__ and __exit__
A: __start__ and __stop__
A: __init__ and __del__
E: with calls __enter__ first and __exit__ last.
---
Q: When does code after yield in a @contextmanager function run?
A: Never
A*: When the with block exits, even on error if inside try/finally
A: Before the block
A: Only on success
E: Put cleanup in finally so it always runs.
---
Q: What does contextlib.suppress do?
A: Hides print output
A*: Ignores the listed exception types inside the block
A: Stops the program
A: Logs errors
E: It is a concise try/except/pass.
```
