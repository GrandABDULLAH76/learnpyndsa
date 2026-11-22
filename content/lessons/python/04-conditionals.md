---
title: Conditionals
level: beginner
module: Control Flow
summary: Make decisions with if, elif, else and boolean logic.
minutes: 10
practice: fizzbuzz
---

Code blocks in Python are defined by **indentation** (4 spaces by convention), not braces.

```python
temperature = 28

if temperature > 30:
    print("Hot")
elif temperature > 20:
    print("Warm")
else:
    print("Cold")
```

## Comparison and logic

```python
x = 15
print(x > 10 and x < 20)
print(10 < x < 20)       # chained comparison
print(x == 15, x != 15)
print(not (x > 100))
print("a" in "banana", 3 in [1, 2, 3])
```

`and` / `or` short-circuit: Python stops as soon as the result is known.

```python
name = ""
display = name or "Anonymous"   # first truthy value
print(display)
```

## Ternary expression

```python
n = 7
label = "even" if n % 2 == 0 else "odd"
print(label)
```

## is vs ==

`==` compares values; `is` compares identity. Use `is` only for `None`.

```python
a = [1, 2]
b = [1, 2]
print(a == b, a is b)
print(None is None)
```

## match statement

```python
command = "stop"
match command:
    case "go":
        print("Going")
    case "stop" | "halt":
        print("Stopping")
    case _:
        print("Unknown")
```

```quiz
Q: What does 10 < x < 20 mean?
A: A syntax error
A*: x is greater than 10 and less than 20
A: Compare 10 < x first, then the boolean with 20
A: x equals 10 or 20
E: Python supports chained comparisons natively.
---
Q: What is the value of "" or "hi"?
A: ""
A*: "hi"
A: True
A: None
E: or returns the first truthy operand.
---
Q: When should you use `is`?
A: Comparing numbers
A: Comparing strings
A*: Checking whether something is None
A: Always instead of ==
E: is tests identity, which is what you want for the None singleton.
```
