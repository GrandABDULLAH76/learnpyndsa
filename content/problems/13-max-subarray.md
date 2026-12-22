---
title: Maximum Subarray
track: dsa
level: intermediate
topic: Dynamic Programming
fn: max_subarray
lesson: arrays-and-strings
---
Return the largest sum of any non-empty contiguous subarray.

```starter
def max_subarray(nums):
    pass
```

```solution
def max_subarray(nums):
    best = cur = nums[0]
    for n in nums[1:]:
        cur = max(n, cur+n)
        best = max(best, cur)
    return best
```

```tests
[-2,1,-3,4,-1,2,1,-5,4] => 6
[-3,-1] => -1
[5] => 5
```

```hints
- Extend the current run or start a new one.
```
