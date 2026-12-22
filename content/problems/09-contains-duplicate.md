---
title: Contains Duplicate
track: dsa
level: beginner
topic: Hashing
fn: contains_duplicate
lesson: big-o-notation
---
Return `True` if any value appears twice.

```starter
def contains_duplicate(nums):
    pass
```

```solution
def contains_duplicate(nums):
    return len(set(nums)) != len(nums)
```

```tests
[1,2,3,1] => True
[1,2,3] => False
[] => False
```

```hints
- What does a set remove?
```
