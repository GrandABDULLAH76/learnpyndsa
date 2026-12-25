---
title: Prefix Sums
level: intermediate
module: Core Patterns
summary: Precompute cumulative totals to answer any subarray range-sum query in O(1) time.
minutes: 10
---

When you need to sum many subarrays repeatedly, scanning from `L` to `R` every time wastes **O(n)** per query. A **prefix sum** array stores running totals once in **O(n)**, turning every future range query into a single subtraction: **O(1)**!

## Range sums in O(1)

```python
nums = [3, 1, 4, 2, 5, 2]
prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)

def range_sum(left, right):
    return prefix[right + 1] - prefix[left]

print("prefix:", prefix)
print("sum(1..4):", range_sum(1, 4))  # 1+4+2+5 = 12
print("sum(0..2):", range_sum(0, 2))  # 3+1+4 = 8
```

## Subarray Sum Equals K (Prefix + Hash Map)
By combining prefix sums with a hash map of counts, you can count subarrays summing to `k` in **O(n)** even with **negative numbers** (where sliding window fails!):

```python
def subarray_sum_k(nums, k):
    seen = {0: 1}
    total = 0
    count = 0
    for x in nums:
        total += x
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count

print("Subarrays summing to 3:", subarray_sum_k([1, 2, 1, 2, 1], 3))
```

```quiz
Q: Once `prefix` is built with `prefix[0] = 0`, what is the sum of `nums[L..R]` inclusive?
A: prefix[R] - prefix[L]
A*: prefix[R + 1] - prefix[L]
A: prefix[R + 1] + prefix[L]
E: Because prefix[i] stores the sum of the first i elements, indices L..R correspond to prefix[R + 1] - prefix[L].
---
Q: Why use Prefix Sum + Hash Map instead of Sliding Window for Subarray Sum Equals K with negative numbers?
A: Hash maps use less memory
A*: Negative numbers break the monotonic window property, so shrinking left doesn't guarantee a smaller sum
A: Sliding window only works on strings
E: Prefix Sum + Hash Map handles positive, zero, and negative integers cleanly in O(n).
```
