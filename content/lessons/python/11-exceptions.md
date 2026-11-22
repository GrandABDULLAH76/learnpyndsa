---
title: Exceptions and Error Handling
level: intermediate
module: Pythonic Code
summary: Catch, raise and define errors so programs fail gracefully.
minutes: 10
practice: run-length-encode
---

An **exception** interrupts normal flow when something goes wrong. Handle the ones you can recover from.

```python
def parse_age(text):
    try:
        age = int(text)
    except ValueError:
        return None
    else:
        return age if age >= 0 else None
    finally:
        print("parsed", repr(text))

print(parse_age("42"))
print(parse_age("abc"))
```

- `try` holds risky code.
- `except` handles a specific error type.
- `else` runs only when no error occurred.
- `finally` always runs, useful for cleanup.

## Catch specific errors

Never write a bare `except:`; it hides bugs, even typos.

```python
data = {"a": 1}
for key in ["a", "b"]:
    try:
        print(data[key] / (1 if key == "a" else 0))
    except KeyError:
        print("missing key", key)
    except ZeroDivisionError as e:
        print("math problem:", e)
```

## Raising and custom exceptions

```python
class InsufficientFunds(Exception):
    def __init__(self, needed):
        super().__init__(f"Need {needed} more")
        self.needed = needed

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFunds(amount - balance)
    return balance - amount

try:
    withdraw(50, 80)
except InsufficientFunds as e:
    print("Error:", e, "| needed:", e.needed)
```

## EAFP vs LBYL

Python favours *"easier to ask forgiveness than permission"*: try the operation and handle failure, instead of checking every precondition first.

```quiz
Q: Which block runs whether or not an error happened?
A: else
A: except
A*: finally
A: try
E: finally is for cleanup that must always happen.
---
Q: Why avoid a bare `except:`?
A: It is a syntax error
A*: It hides unrelated bugs, including typos
A: It is slower
A: It only catches ValueError
E: Catch the narrowest exception type you can handle.
---
Q: How do you define a custom exception?
A: def MyError()
A*: Subclass Exception
A: Use the error keyword
A: Raise a string
E: Custom errors are classes that inherit from Exception.
```
