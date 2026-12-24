---
title: Daily Temperatures
track: dsa
level: intermediate
topic: Monotonic Stack
fn: daily_temperatures
lesson: stacks-and-queues
---
Given daily temperatures `temps`, return a list where `ans[i]` is how many days you must wait after day `i` for a warmer temperature (or `0` if none comes).

```starter
def daily_temperatures(temps):
    pass
```

```solution
def daily_temperatures(temps):
    ans = [0] * len(temps)
    stack = []  # indices with decreasing temperatures
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)
    return ans
```

```tests
[73,74,75,71,69,72,76,73] => [1,1,4,2,1,1,0,0]
[30,40,50,60] => [1,1,1,0]
[30,20,10] => [0,0,0]
```

```hints
- Keep a stack of **indices** whose temperatures are still waiting for a warmer day.
- When today's temperature is higher than the stack top, pop and record `i - prev`.
```
