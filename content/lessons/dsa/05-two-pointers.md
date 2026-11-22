---
title: Two Pointers
level: intermediate
module: Core Techniques
summary: Walk an array from both ends or at two speeds to turn O(n²) into O(n).
minutes: 12
practice: three-sum,container-with-most-water,move-zeroes
---

Instead of checking every pair, keep two indices and move them intelligently.

## Opposite ends (sorted input)

When the array is sorted, the sum tells you which pointer to move.

```python
def pair_with_sum(sorted_nums, target):
    lo, hi = 0, len(sorted_nums) - 1
    while lo < hi:
        s = sorted_nums[lo] + sorted_nums[hi]
        if s == target:
            return (lo, hi)
        if s < target:
            lo += 1      # need a bigger sum
        else:
            hi -= 1      # need a smaller sum
    return None

print(pair_with_sum([1, 3, 4, 6, 8, 11], 10))
```

Why it works: if the sum is too small, the left value paired with *any* smaller right value would be smaller still, so the left pointer can safely advance.

## Same direction (read / write pointers)

Remove duplicates from a sorted array in place:

```python
def dedupe(nums):
    if not nums:
        return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]
            write += 1
    return write

arr = [1, 1, 2, 2, 2, 3]
k = dedupe(arr)
print(k, arr[:k])
```

## Fast and slow pointers

Detect a cycle, or find the middle of a sequence, by moving at different speeds.

```python
def has_cycle(next_of, start):
    slow = fast = start
    while fast is not None and next_of.get(fast) is not None:
        slow = next_of[slow]
        fast = next_of[next_of[fast]]
        if slow == fast:
            return True
    return False

print(has_cycle({1: 2, 2: 3, 3: 1}, 1), has_cycle({1: 2, 2: None}, 1))
```

## Three Sum recipe

Sort, fix one number, then run opposite-end pointers on the rest: O(n²) overall.

```python
def three_sum(nums):
    nums.sort()
    out = []
    for i in range(len(nums) - 2):
        if i and nums[i] == nums[i - 1]:
            continue
        lo, hi = i + 1, len(nums) - 1
        while lo < hi:
            s = nums[i] + nums[lo] + nums[hi]
            if s < 0:
                lo += 1
            elif s > 0:
                hi -= 1
            else:
                out.append([nums[i], nums[lo], nums[hi]])
                lo += 1
                while lo < hi and nums[lo] == nums[lo - 1]:
                    lo += 1
    return out

print(three_sum([-1, 0, 1, 2, -1, -4]))
```

```quiz
Q: When do opposite-end pointers work well?
A: Unsorted data with no structure
A*: When sorted order tells you which pointer to move
A: Only for strings
A: Only for linked lists
E: Sortedness lets you discard candidates safely.
---
Q: What is the complexity of Three Sum with sorting + two pointers?
A: O(n)
A: O(n log n)
A*: O(n²)
A: O(n³)
E: An outer loop of n times an O(n) pointer sweep.
---
Q: Fast and slow pointers are used to detect what?
A: Duplicates
A*: Cycles and midpoints
A: Palindromes only
A: Sorting
E: In a cycle, the fast pointer eventually catches the slow one.
```
