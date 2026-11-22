---
title: Tuples and Sets
level: beginner
module: Data Collections
summary: Immutable tuples for fixed records and sets for fast membership and uniqueness.
minutes: 10
practice: contains-duplicate
---

## Tuples

A tuple is an ordered, **immutable** sequence. Use it for fixed groups of values, like coordinates.

```python
point = (3, 4)
x, y = point            # unpacking
print(x, y, point[0])

single = (5,)           # the comma makes it a tuple
print(type(single))

first, *rest = [1, 2, 3, 4]
print(first, rest)

def min_max(values):
    return min(values), max(values)   # returns a tuple

lo, hi = min_max([4, 9, 1])
print(lo, hi)
```

Because tuples are immutable (and hashable when their contents are), they can be dictionary keys.

## Sets

A set stores **unique** items with no order and O(1) average membership tests.

```python
s = {1, 2, 3, 3, 3}
print(s, len(s))
s.add(10)
s.discard(2)
print(s)

print(list(set([1, 1, 2, 2, 3])))   # deduplicate
print(5 in {1, 5, 9})               # fast lookup
```

## Set algebra

```python
a = {1, 2, 3, 4}
b = {3, 4, 5}
print(a | b)   # union
print(a & b)   # intersection
print(a - b)   # difference
print(a ^ b)   # symmetric difference
print({1, 2} <= a)  # subset
```

`{}` creates an empty **dict**; use `set()` for an empty set.

```quiz
Q: How do you create a one-item tuple?
A: (5)
A*: (5,)
A: [5]
A: tuple(5)
E: The trailing comma is what makes it a tuple.
---
Q: What does {1, 2, 3} & {2, 3, 4} give?
A: {1, 2, 3, 4}
A: {1}
A*: {2, 3}
A: {4}
E: & is intersection: elements in both sets.
---
Q: Why is `x in my_set` fast?
A: Sets are sorted
A*: Sets use hashing for O(1) average lookup
A: Sets are small
A: Python caches results
E: Hash tables find items without scanning.
```
