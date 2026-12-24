---
title: Group Anagrams
track: dsa
level: intermediate
topic: Hashing
fn: group_anagrams
lesson: hash-maps-and-sets
---
Group words that are anagrams of each other. Return the groups sorted alphabetically inside each group and ordered by each group's first word.

```starter
def group_anagrams(words):
    pass
```

```solution
def group_anagrams(words):
    groups = {}
    for w in words:
        key = "".join(sorted(w))
        groups.setdefault(key, []).append(w)
    result = [sorted(g) for g in groups.values()]
    return sorted(result, key=lambda g: g[0])
```

```tests
["eat","tea","tan","ate","nat","bat"] => [["ate","eat","tea"],["bat"],["nat","tan"]]
["a"] => [["a"]]
["ab","ba","cd"] => [["ab","ba"],["cd"]]
```

```hints
- Two words are anagrams if and only if their sorted characters match.
- Use `"".join(sorted(word))` as the dictionary key.
```
