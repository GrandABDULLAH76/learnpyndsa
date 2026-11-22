---
title: Strings
level: beginner
module: Basics
summary: Index, slice, format and transform text.
minutes: 12
practice: count-vowels,is-palindrome
---

Strings are **immutable** sequences of characters: you can read them but never change one in place; methods return new strings.

## Indexing and slicing

```python
s = "Python"
print(s[0], s[-1])      # P n
print(s[1:4])           # yth  (start inclusive, stop exclusive)
print(s[:2], s[2:])     # Py thon
print(s[::-1])          # nohtyP  (reverse)
print(len(s))
```

## Useful methods

```python
text = "  Hello, World  "
print(text.strip())
print(text.lower().strip())
print("a,b,c".split(","))
print("-".join(["x", "y", "z"]))
print("banana".count("a"), "banana".find("n"), "banana".replace("a", "o"))
print("Python".startswith("Py"), "abc".isalpha(), "123".isdigit())
```

## f-strings

Put an `f` before the quote and expressions inside `{}` are evaluated.

```python
name, score = "Ada", 93.456
print(f"{name} scored {score:.1f}")
print(f"{1_000_000:,}")
print(f"{7:03d} | {'left':<8}| {'right':>8}")
print(f"{name=}")
```

## Looping over characters

```python
word = "level"
for ch in word:
    print(ch, end=" ")
print()
print(word == word[::-1])  # palindrome check
```

## Strings are immutable

```python
s = "cat"
# s[0] = "b"   # TypeError
s = "b" + s[1:]
print(s)
```

Building a long string in a loop with `+=` is slow; collect pieces in a list and `"".join()` them.

```quiz
Q: What is "hello"[1:3]?
A: he
A*: el
A: ell
A: hel
E: The slice includes index 1 and excludes index 3.
---
Q: Which expression reverses a string s?
A: s.reverse()
A: s[-1]
A*: s[::-1]
A: reversed(s)
E: A step of -1 walks backwards. reversed(s) returns an iterator, not a string.
---
Q: What does "a-b-c".split("-") return?
A: "abc"
A*: ['a', 'b', 'c']
A: ('a', 'b', 'c')
A: a b c
E: split returns a list of the pieces.
```
