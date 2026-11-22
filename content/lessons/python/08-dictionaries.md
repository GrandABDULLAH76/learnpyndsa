---
title: Dictionaries
level: beginner
module: Data Collections
summary: Key-value storage, the most useful data structure in Python.
minutes: 12
practice: word-frequency,two-sum
---

A dictionary maps **keys** to **values** with O(1) average lookup. Insertion order is preserved.

```python
user = {"name": "Ada", "age": 36}
user["city"] = "London"
print(user["name"], user.get("email", "n/a"))
print(len(user), "age" in user)
del user["age"]
print(user)
```

## Iterating

```python
prices = {"apple": 1.2, "pear": 0.8}
for key in prices:
    print(key)
for key, value in prices.items():
    print(f"{key} costs {value}")
print(list(prices.keys()), list(prices.values()))
```

## Counting pattern

```python
text = "mississippi"
counts = {}
for ch in text:
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
```

## defaultdict and Counter

```python
from collections import defaultdict, Counter

groups = defaultdict(list)
for word in ["ant", "bee", "ape", "bat"]:
    groups[word[0]].append(word)
print(dict(groups))

print(Counter("mississippi").most_common(2))
```

## Dictionary comprehension and merging

```python
squares = {n: n * n for n in range(5)}
print(squares)

a = {"x": 1}
b = {"y": 2}
print(a | b)
inverted = {v: k for k, v in squares.items()}
print(inverted)
```

Keys must be **hashable**: strings, numbers and tuples work; lists and dicts do not.

```quiz
Q: What does d.get("k", 0) do when "k" is missing?
A: Raises KeyError
A*: Returns 0
A: Returns None
A: Adds the key
E: get returns the default instead of raising.
---
Q: Which can be a dictionary key?
A: [1, 2]
A: {"a": 1}
A*: (1, 2)
A: {1, 2}
E: Keys must be hashable, so immutable types like tuples are allowed.
---
Q: What is the average-case cost of a dict lookup?
A: O(n)
A: O(log n)
A*: O(1)
A: O(n log n)
E: Dictionaries are hash tables.
```
