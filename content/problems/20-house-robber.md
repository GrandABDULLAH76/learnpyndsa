---
title: House Robber
track: dsa
level: advanced
topic: Dynamic Programming
fn: rob
lesson: dynamic-programming
---
Given non-negative integers `nums` representing money in each house along a street, return the maximum sum you can take without picking two adjacent houses.

```starter
def rob(nums):
    pass
```

```solution
def rob(nums):
    prev2, prev1 = 0, 0
    for money in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + money)
    return prev1
```

```tests
[1,2,3,1] => 4
[2,7,9,3,1] => 12
[5] => 5
[] => 0
```

```hints
- At each house `i`, you either skip it (`dp[i-1]`) or take it (`dp[i-2] + nums[i]`).
- You only need the previous two states, so space drops to O(1).
```
