---
title: Count Vowels
track: python
level: beginner
topic: Strings
fn: count_vowels
lesson: strings
---
Count the vowels (a, e, i, o, u) in `s`, ignoring case.

```starter
def count_vowels(s):
    pass
```

```solution
def count_vowels(s):
    return sum(ch in "aeiou" for ch in s.lower())
```

```tests
"Hello" => 2
"AEIOU" => 5
"xyz" => 0
```

```hints
- Lowercase the string first.
```
