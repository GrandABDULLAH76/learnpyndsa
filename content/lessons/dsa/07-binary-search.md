---
title: Binary Search
level: intermediate
module: Core Techniques
summary: Halve the search space every step, including on answers rather than arrays.
minutes: 12
practice: binary-search,search-insert-position,koko-eating-bananas
---

On sorted data, compare with the middle element and discard half. That is O(log n): a billion items need about 30 comparisons.

## Classic version

```python
def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([1, 3, 5, 7, 9, 11], 7), binary_search([1, 3], 2))
```

Common bugs: using `<` instead of `<=`, forgetting `+1` / `-1` (infinite loop), and off-by-one at the boundaries.

## Lower bound (first position >= target)

This version is more general: it tells you where `target` *would be inserted*.

```python
def lower_bound(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo

nums = [1, 3, 3, 3, 5]
print(lower_bound(nums, 3), lower_bound(nums, 4), lower_bound(nums, 9))

import bisect
print(bisect.bisect_left(nums, 3), bisect.bisect_right(nums, 3))
```

## Binary search on the answer

If you can ask *"is this answer feasible?"* and feasibility is monotonic (false...false, true...true), binary search the answer.

```python
def min_capacity(weights, days):
    def can_ship(cap):
        needed, load = 1, 0
        for w in weights:
            if load + w > cap:
                needed += 1
                load = 0
            load += w
        return needed <= days

    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_ship(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo

print(min_capacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5))
```

## Rotated sorted array

At least one half is always sorted; decide which half the target is in.

```python
def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:               # left half sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                                   # right half sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1

print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))
```

```quiz
Q: What is the time complexity of binary search?
A: O(n)
A*: O(log n)
A: O(1)
A: O(n log n)
E: The search space halves each iteration.
---
Q: What must be true to binary search on the answer?
A: The array is sorted
A*: Feasibility is monotonic: once true, always true as the answer grows
A: The answer is prime
A: n is a power of two
E: Monotonic predicates allow discarding half the range.
---
Q: What does bisect_left return?
A: The last matching index
A*: The leftmost insertion point keeping the list sorted
A: -1 if missing
A: The median
E: It is the same as our lower_bound.
```
