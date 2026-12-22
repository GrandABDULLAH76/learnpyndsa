---
title: Move Zeroes
track: dsa
level: beginner
topic: Arrays
fn: move_zeroes
lesson: two-pointers
---
Return a list with all zeroes moved to the end, keeping the other values in order.

```starter
def move_zeroes(nums):
    pass
```

```solution
def move_zeroes(nums):
    r = [n for n in nums if n != 0]
    return r + [0]*(len(nums)-len(r))
```

```tests
[0,1,0,3] => [1,3,0,0]
[0] => [0]
[1,2] => [1,2]
```

```hints
- Collect the non-zero values first.
```
