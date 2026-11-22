---
title: Classes and Objects
level: intermediate
module: Object-Oriented Python
summary: Bundle data and behaviour together with classes.
minutes: 14
practice: group-anagrams
---

A **class** is a blueprint; an **object** is an instance of it.

```python
class Account:
    interest_rate = 0.02              # class attribute (shared)

    def __init__(self, owner, balance=0):
        self.owner = owner            # instance attributes
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount

    def __repr__(self):
        return f"Account({self.owner!r}, {self.balance})"

acct = Account("Ada", 100)
acct.deposit(50)
print(acct, acct.balance)
```

`self` is the instance the method was called on. Python passes it automatically.

## Encapsulation by convention

A leading underscore signals "internal"; Python does not enforce privacy.

```python
class Temperature:
    def __init__(self, celsius):
        self._celsius = celsius

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("below absolute zero")
        self._celsius = value

t = Temperature(100)
print(t.fahrenheit)
t.celsius = 0
print(t.fahrenheit)
```

## Static and class methods

```python
class Circle:
    def __init__(self, r):
        self.r = r

    @classmethod
    def from_diameter(cls, d):
        return cls(d / 2)

    @staticmethod
    def is_valid_radius(r):
        return r > 0

print(Circle.from_diameter(10).r, Circle.is_valid_radius(-1))
```

## Composition

Prefer "has a" to "is a" when in doubt: give a `Car` an `Engine` object rather than inheriting from it.

```quiz
Q: What is `self`?
A: The class itself
A*: The instance the method is called on
A: A reserved keyword
A: The parent class
E: self is an ordinary parameter name by convention that receives the instance.
---
Q: What does @property allow?
A: Faster attributes
A*: Accessing a method like an attribute, with validation in the setter
A: Private variables
A: Class-level attributes
E: Properties let you add logic without changing how callers use the attribute.
---
Q: Which is shared by all instances?
A: self.x
A*: A class attribute
A: A local variable
A: A property
E: Class attributes live on the class itself.
```
