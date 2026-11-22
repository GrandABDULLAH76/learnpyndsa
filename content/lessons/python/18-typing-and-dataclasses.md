---
title: Type Hints and Dataclasses
level: advanced
module: Professional Python
summary: Document intent with types and cut boilerplate with dataclasses.
minutes: 12
practice: matrix-spiral
---

## Type hints

Hints do not change runtime behaviour; they help editors and tools like `mypy` catch bugs before you run the code.

```python
def average(values: list[float]) -> float:
    return sum(values) / len(values)

def find(items: list[str], target: str) -> int | None:
    for i, item in enumerate(items):
        if item == target:
            return i
    return None

print(average([1, 2, 3.5]), find(["a", "b"], "b"), find([], "z"))
```

Common hints: `list[int]`, `dict[str, int]`, `tuple[int, ...]`, `set[str]`, `X | None`, `Callable[[int], str]`.

## Dataclasses

`@dataclass` writes `__init__`, `__repr__` and `__eq__` for you.

```python
from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    grades: list[int] = field(default_factory=list)

    def average(self) -> float:
        return sum(self.grades) / len(self.grades) if self.grades else 0.0

s = Student("Ada", [90, 100])
print(s, s.average(), s == Student("Ada", [90, 100]))
```

Options: `@dataclass(frozen=True)` makes instances immutable and hashable; `order=True` adds comparisons.

```python
from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Version:
    major: int
    minor: int = 0

print(Version(1, 2) < Version(1, 10))
print({Version(1): "first"})
```

## Enums and NamedTuple

```python
from enum import Enum
from typing import NamedTuple

class Color(Enum):
    RED = 1
    GREEN = 2

class Point(NamedTuple):
    x: int
    y: int

print(Color.RED, Color(2).name, Point(1, 2).x)
```

## Professional habits

- Write small functions that do one thing.
- Name things well; add docstrings to public functions.
- Format with `ruff`/`black` and lint before committing.
- Use virtual environments and pin dependencies.

```quiz
Q: What do type hints do at runtime?
A: Enforce types strictly
A*: Nothing; they are metadata for tools and readers
A: Speed up code
A: Raise TypeError
E: Use mypy or pyright to check them statically.
---
Q: What does @dataclass generate?
A: Only __init__
A*: __init__, __repr__, __eq__ and more from field annotations
A: A database table
A: JSON serialisation
E: It removes repetitive boilerplate.
---
Q: Why default_factory=list instead of = []?
A: It is shorter
A*: A shared mutable default would be reused by all instances
A: Lists are not allowed
A: It is faster
E: Dataclasses reject mutable defaults for exactly this reason.
```
