---
title: Comprehensions
level: intermediate
module: Pythonic Code
summary: Build lists, dicts and sets in one expressive line.
minutes: 10
practice: flatten-list,transpose
---

A comprehension is a compact way to build a collection from another iterable.

```python
squares = [n * n for n in range(1, 6)]
evens = [n for n in range(10) if n % 2 == 0]
labels = ["even" if n % 2 == 0 else "odd" for n in range(4)]
print(squares, evens, labels)
```

Read it as: *"give me `n*n` for each `n` in the range"*, optionally *"if the condition holds"*.

## Dict and set comprehensions

```python
words = ["apple", "fig", "banana"]
lengths = {w: len(w) for w in words}
unique_first = {w[0] for w in words}
print(lengths, unique_first)
```

## Nested loops

```python
matrix = [[1, 2, 3], [4, 5, 6]]
flat = [x for row in matrix for x in row]
transposed = [[row[i] for row in matrix] for i in range(3)]
print(flat)
print(transposed)
```

## Generator expressions

Use parentheses to compute lazily, without building the whole list.

```python
total = sum(n * n for n in range(1_000_000))
print(total)
print(any(n > 5 for n in [1, 3, 9]), all(n > 0 for n in [1, 2]))
```

## When to stop

If a comprehension needs more than one condition and a nested loop, a normal `for` loop is more readable. Clear beats clever.

```quiz
Q: What does [x for x in range(6) if x % 3 == 0] produce?
A: [0, 3, 6]
A*: [0, 3]
A: [3]
A: [0, 1, 2]
E: range(6) is 0..5, and 0 and 3 are divisible by 3.
---
Q: What is the difference between [..] and (..) comprehensions?
A: None
A*: Parentheses make a lazy generator instead of a list
A: Parentheses make a tuple
A: Brackets are faster always
E: (x for x in ...) is a generator expression.
---
Q: What does {c: ord(c) for c in "ab"} create?
A: A set
A: A list
A*: A dict
A: A tuple
E: key: value pairs make a dict comprehension.
```
