---
title: Binary Search
track: dsa
level: beginner
topic: Binary Search
fn: search
lesson: binary-search
---
Return the index of `target` in the sorted list, or `-1`.

```starter
def search(nums, target):
    pass
```

```solution
def search(nums, target):
    lo, hi = 0, len(nums)-1
    while lo <= hi:
        mid = (lo+hi)//2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid+1
        else:
            hi = mid-1
    return -1
```

```tests
[1,3,5,7], 5 => 2
[1,3,5,7], 2 => -1
[], 1 => -1
```

```hints
- Halve the range each step.
```
