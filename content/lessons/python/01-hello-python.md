---
title: Hello, Python
level: beginner
module: Basics
summary: Run your first program and learn how print, comments and errors work.
minutes: 8
practice: celsius-to-fahrenheit
---

Python is a general-purpose language known for readable code. It is used for web backends, data science, automation, AI and, importantly for us, solving algorithmic problems quickly.

## Your first program

Every code block in this course is live. Press **Run** (or Ctrl/Cmd + Enter) and edit the code to experiment.

```python
print("Hello, world!")
print("Python is fun")
```

`print()` is a **function** that shows values on screen. Text in quotes is a **string**.

## Printing several things

```python
print("Total:", 3 + 4)
print("a", "b", "c", sep="-")
print("no newline", end=" ")
print("same line")
```

`sep` changes what goes between values, and `end` changes what is printed at the end (a newline by default).

## Comments

Lines starting with `#` are ignored by Python. Use them to explain *why*, not *what*.

```python
# This is a comment
print(10 / 4)   # true division gives 2.5
print(10 // 4)  # floor division gives 2
print(10 % 4)   # remainder gives 2
print(2 ** 10)  # power gives 1024
```

## Reading errors

Errors are not failures; they are feedback. Run this and read the last line.

```python
print("before")
print(1 / 0)
```

Python names the error (`ZeroDivisionError`) and the line it happened on. Reading the last line of an error message first will fix most bugs.

## Try it

Change the first example to print your name, then print the result of `7 * 8`.

```quiz
Q: What does print("a", "b", sep="-") display?
A: a b
A*: a-b
A: ab
A: a, b
E: sep replaces the default space between values.
---
Q: Which operator gives the remainder of a division?
A: //
A: /
A*: %
A: **
E: 10 % 4 is 2 because 10 = 2 * 4 + 2.
---
Q: What character starts a comment?
A: //
A*: #
A: --
A: /*
E: Everything after # on a line is ignored by Python.
```
