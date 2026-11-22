---
title: Inheritance and Dunder Methods
level: intermediate
module: Object-Oriented Python
summary: Reuse behaviour with inheritance and make your objects feel built-in.
minutes: 14
practice: unique-in-order
---

## Inheritance

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def intro(self):
        return f"{self.name} says {self.speak()}"

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    def __init__(self, name, indoor=True):
        super().__init__(name)
        self.indoor = indoor

    def speak(self):
        return "Meow"

for pet in [Dog("Rex"), Cat("Tom"), Animal("Thing")]:
    print(pet.intro())
print(isinstance(Dog("a"), Animal))
```

Calling the same method on different types and getting type-specific behaviour is **polymorphism**.

## Dunder (magic) methods

Special methods let your classes work with operators and built-ins.

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)

    def __len__(self):
        return 2

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __iter__(self):
        yield self.x
        yield self.y

v = Vector(1, 2) + Vector(3, 4)
print(v, v == Vector(4, 6), len(v), list(v))
```

| Method | Triggered by |
| --- | --- |
| `__init__` | Creating an object |
| `__repr__` / `__str__` | `repr()` / `print()` |
| `__len__` | `len(obj)` |
| `__getitem__` | `obj[i]` |
| `__lt__` etc. | `<`, sorting |
| `__contains__` | `x in obj` |

## Abstract base classes

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, s):
        self.s = s
    def area(self):
        return self.s ** 2

print(Square(3).area())
# Shape()  # TypeError: can't instantiate abstract class
```

```quiz
Q: What does super().__init__(name) do?
A: Creates a new class
A*: Calls the parent class initializer
A: Deletes the parent
A: Copies attributes
E: super() gives access to the parent class's methods.
---
Q: Which dunder makes `a + b` work?
A: __plus__
A: __sum__
A*: __add__
A: __append__
E: Operators map to specific dunder methods.
---
Q: What is polymorphism?
A: Many classes in one file
A*: Different types responding to the same method call in their own way
A: Copying a class
A: Private attributes
E: Dog and Cat both have speak() with different behaviour.
```
