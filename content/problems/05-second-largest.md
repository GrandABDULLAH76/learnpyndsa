---
title: Second Largest
track: python
level: beginner
topic: Lists
fn: second_largest
lesson: lists
---
Return the second largest **distinct** value, or `None` if there is none.

```starter
def second_largest(nums):
    pass
```

```solution
def second_largest(nums):
    u = sorted(set(nums))
    return u[-2] if len(u) > 1 else None
```

```tests
[1,3,2] => 2
[5,5,4] => 4
[7,7] => None
```

```hints
- Remove duplicates first.
```
