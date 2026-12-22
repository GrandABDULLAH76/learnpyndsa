---
title: Valid Anagram
track: dsa
level: beginner
topic: Hashing
fn: is_anagram
lesson: hash-maps-and-sets
---
Return `True` if `t` uses exactly the same letters as `s`.

```starter
def is_anagram(s, t):
    pass
```

```solution
def is_anagram(s, t):
    return sorted(s) == sorted(t)
```

```tests
"listen", "silent" => True
"rat", "car" => False
"a", "aa" => False
```

```hints
- Compare letter counts.
```
