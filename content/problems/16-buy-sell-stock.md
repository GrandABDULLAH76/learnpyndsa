---
title: Best Time to Buy and Sell Stock
track: dsa
level: beginner
topic: Arrays & Greedy
fn: max_profit
lesson: arrays-and-strings
---
You are given `prices`, where `prices[i]` is the price of a stock on day `i`. Return the maximum profit from one buy followed by one sell on a later day (or `0` if no profit is possible).

```starter
def max_profit(prices):
    pass
```

```solution
def max_profit(prices):
    min_price = float("inf")
    best = 0
    for price in prices:
        min_price = min(min_price, price)
        best = max(best, price - min_price)
    return best
```

```tests
[7,1,5,3,6,4] => 5
[7,6,4,3,1] => 0
[2,4,1,7] => 6
```

```hints
- Track the lowest price seen so far as you scan left to right.
- At each day, check whether selling today beats your best profit so far.
```
