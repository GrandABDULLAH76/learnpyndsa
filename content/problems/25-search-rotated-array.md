---
title: Search in Rotated Sorted Array
track: dsa
level: advanced
topic: Binary Search
fn: search_rotated
lesson: binary-search
---
A sorted array of distinct integers was rotated at an unknown pivot. Return the index of `target`, or `-1` if missing, in **O(log n)** time.

```starter
def search_rotated(nums, target):
    pass
```

```solution
def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:  # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:  # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1
```

```tests
[4,5,6,7,0,1,2], 0 => 4
[4,5,6,7,0,1,2], 3 => -1
[1], 0 => -1
[6,7,1,2,3,4,5], 7 => 1
```

```hints
- At every midpoint `mid`, at least one half (`lo..mid` or `mid..hi`) is guaranteed to be sorted.
- Check if `target` lies inside the sorted half to decide which half to keep.
```
