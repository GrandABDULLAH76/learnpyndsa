---
title: Variables and Types
level: beginner
module: Basics
summary: Store values in names and understand int, float, str, bool and None.
minutes: 10
practice: sum-of-digits
---

A **variable** is a name that refers to a value. You create one by assigning with `=`.

```python
age = 25
price = 19.99
name = "Ada"
is_student = True
nothing = None

print(name, age, price, is_student, nothing)
```

## Core types

| Type | Example | Notes |
| --- | --- | --- |
| `int` | `42` | Whole numbers of any size |
| `float` | `3.14` | Decimal numbers, with rounding quirks |
| `str` | `"hi"` | Text |
| `bool` | `True` | `True` or `False` |
| `NoneType` | `None` | Means "no value" |

Use `type()` to check, and `int()`, `float()`, `str()` to convert.

```python
x = "42"
print(type(x), type(int(x)))
print(int(x) + 8)
print(int(3.9), round(3.9), float("2.5"))
print(0.1 + 0.2)  # floats are approximate
print(2 ** 100)   # ints never overflow
```

## Naming rules

Use `snake_case`, start with a letter or underscore, and pick descriptive names: `total_price` beats `tp`.

## Multiple assignment and swapping

```python
a, b = 1, 2
a, b = b, a   # swap without a temp variable
print(a, b)

x = y = 0
x += 5        # same as x = x + 5
print(x, y)
```

## Truthiness

Empty or zero values count as `False` in conditions: `0`, `0.0`, `""`, `[]`, `{}`, `None`. Everything else is `True`.

```python
print(bool(0), bool(""), bool([]), bool("0"), bool([0]))
```

```quiz
Q: What is type(3 / 2)?
A: int
A*: float
A: str
A: decimal
E: The / operator always returns a float in Python 3.
---
Q: What does a, b = b, a do?
A: Raises an error
A: Sets both to a
A*: Swaps the two values
A: Sets both to b
E: Python evaluates the right side first, then unpacks into the left.
---
Q: Which value is falsy?
A: "0"
A: [0]
A*: ""
A: -1
E: Empty strings are falsy, but "0" is a non-empty string and so truthy.
```
