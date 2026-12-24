---
title: Longest Increasing Subsequence
track: dsa
level: advanced
topic: Dynamic Programming
fn: length_of_lis
lesson: dynamic-programming
---
Return the length of the longest strictly increasing subsequence in `nums`.

```starter
def length_of_lis(nums):
    pass
```

```solution
def length_of_lis(nums):
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)
```

```tests
[10,9,2,5,3,7,101,18] => 4
[0,1,0,3,2,3] => 4
[7,7,7,7] => 1
[] => 0
```

```hints
- Let `dp[i]` be the length of the longest increasing subsequence ending at index `i`.
- Check every earlier index `j < i` where `nums[j] < nums[i]`.
```
