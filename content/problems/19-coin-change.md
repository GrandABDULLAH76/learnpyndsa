---
title: Coin Change
track: dsa
level: advanced
topic: Dynamic Programming
fn: coin_change
lesson: dynamic-programming
---
Given coin denominations `coins` and a target `amount`, return the fewest coins needed to make `amount`, or `-1` if it cannot be formed.

```starter
def coin_change(coins, amount):
    pass
```

```solution
def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] <= amount else -1
```

```tests
[1,2,5], 11 => 3
[2], 3 => -1
[1,3,4], 6 => 2
[1], 0 => 0
```

```hints
- Greedy (always taking the biggest coin) fails on `[1, 3, 4]` with amount `6`!
- Let `dp[a]` be the minimum coins needed to make amount `a`, building from `0` up to `amount`.
```
