---
title: Testing, Debugging and Performance
level: advanced
module: Professional Python
summary: Prove code works, find bugs fast and measure before optimising.
minutes: 12
practice: longest-common-prefix
---

## Tests with assert

The simplest test is an `assert`. Frameworks like `pytest` build on the same idea.

```python
def slugify(text):
    return "-".join(text.lower().split())

assert slugify("Hello World") == "hello-world"
assert slugify("  A  B ") == "a-b"
assert slugify("") == ""
print("all tests passed")
```

With pytest on your computer you would write `def test_slugify(): ...` in `test_*.py` files and run `pytest`. Useful features: fixtures, `@pytest.mark.parametrize`, and `pytest.raises`.

## Table-driven tests

```python
cases = [
    ("racecar", True),
    ("hello", False),
    ("", True),
]

def is_pal(s):
    return s == s[::-1]

for text, expected in cases:
    got = is_pal(text)
    status = "ok" if got == expected else "FAIL"
    print(f"{status}: is_pal({text!r}) -> {got}")
```

## Debugging

- Read the traceback from the bottom up.
- Print or log intermediate values; use `repr()` to see hidden whitespace.
- In a real environment run `python -m pdb script.py` or use `breakpoint()`.
- Reduce the bug to the smallest failing input.

## Measure, then optimise

```python
import timeit

def with_list(n):
    items = list(range(n))
    return [x for x in range(n) if x in items][:1]

def with_set(n):
    items = set(range(n))
    return [x for x in range(n) if x in items][:1]

print("list:", timeit.timeit(lambda: with_list(2000), number=5))
print("set :", timeit.timeit(lambda: with_set(2000), number=5))
```

The set version wins because membership is O(1) instead of O(n): choosing the right data structure beats micro-optimisation almost every time.

## Profiling

```python
import cProfile, pstats, io

def work():
    return sorted(str(i) for i in range(50000))

pr = cProfile.Profile()
pr.enable(); work(); pr.disable()
out = io.StringIO()
pstats.Stats(pr, stream=out).sort_stats("cumulative").print_stats(4)
print(out.getvalue()[:600])
```

```quiz
Q: When should you optimise code?
A: Always upfront
A*: After measuring and finding a real bottleneck
A: Never
A: Only in loops
E: Premature optimisation wastes effort and hurts readability.
---
Q: Which tool measures small code snippets?
A: pdb
A: cProfile
A*: timeit
A: assert
E: timeit runs code repeatedly for reliable timings.
---
Q: What is usually the biggest speed win?
A: Shorter variable names
A: Using lambdas
A*: Choosing a better algorithm or data structure
A: Removing comments
E: Big-O improvements dwarf constant-factor tweaks.
```
