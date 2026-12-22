---
title: Two Sum
track: dsa
level: beginner
topic: Hashing
fn: two_sum
lesson: hash-maps-and-sets
---
Return the indices of the two numbers that add to `target`. Exactly one answer exists.

```starter
def two_sum(nums, target):
    pass
```

```solution
def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        if target-n in seen:
            return [seen[target-n], i]
        seen[n] = i
```

```tests
[2,7,11,15], 9 => [0,1]
[3,2,4], 6 => [1,2]
[3,3], 6 => [0,1]
```

```hints
- Remember each number's index in a dict.
```
