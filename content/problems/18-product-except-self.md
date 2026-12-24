---
title: Product of Array Except Self
track: dsa
level: intermediate
topic: Prefix & Suffix
fn: product_except_self
lesson: arrays-and-strings
---
Return an array `answer` such that `answer[i]` equals the product of all elements of `nums` except `nums[i]`. Do it in **O(n)** time without using division.

```starter
def product_except_self(nums):
    pass
```

```solution
def product_except_self(nums):
    n = len(nums)
    ans = [1] * n
    prefix = 1
    for i in range(n):
        ans[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        ans[i] *= suffix
        suffix *= nums[i]
    return ans
```

```tests
[1,2,3,4] => [24,12,8,6]
[-1,1,0,-3,3] => [0,0,9,0,0]
[2,3] => [3,2]
```

```hints
- Make one left-to-right pass storing the running product of elements before index `i`.
- Make a second right-to-left pass multiplying by the running product after index `i`.
```
