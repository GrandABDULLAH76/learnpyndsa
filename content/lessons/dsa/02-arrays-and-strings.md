---
title: Arrays and Strings
level: beginner
module: Foundations
summary: The workhorse structures, with in-place tricks and common patterns.
minutes: 12
practice: move-zeroes,max-subarray
---

A Python `list` is a **dynamic array**: contiguous slots with O(1) index access and amortised O(1) append.

| Operation | Cost |
| --- | --- |
| `a[i]` | O(1) |
| `a.append(x)` / `a.pop()` | O(1) amortised |
| `a.insert(i, x)` / `a.pop(i)` | O(n) |
| `x in a` | O(n) |
| slice `a[i:j]` | O(j − i) |
| `a.sort()` | O(n log n) |

## Traversal patterns

```python
nums = [4, 1, 7, 3]

# find max manually
best = nums[0]
for x in nums[1:]:
    if x > best:
        best = x
print(best)

# prefix running totals
running = []
total = 0
for x in nums:
    total += x
    running.append(total)
print(running)
```

## In-place modification

Interview problems often ask for O(1) extra space. A classic is **reverse in place** using two indices:

```python
def reverse(arr):
    i, j = 0, len(arr) - 1
    while i < j:
        arr[i], arr[j] = arr[j], arr[i]
        i += 1
        j -= 1

data = [1, 2, 3, 4, 5]
reverse(data)
print(data)
```

## Kadane's algorithm

The maximum sum of a contiguous subarray in one pass:

```python
def max_subarray(nums):
    best = current = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)   # extend or restart
        best = max(best, current)
    return best

print(max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
```

## 2D arrays

```python
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print([row[1] for row in grid])        # a column
print([grid[i][i] for i in range(3)])  # diagonal
for r in range(3):
    for c in range(3):
        if (r + c) % 2 == 0:
            print(grid[r][c], end=" ")
```

## String problems are array problems

Strings are arrays of characters. Convert to a list when you need to mutate, then `"".join()` back.

```python
s = list("hello")
s[0] = "J"
print("".join(s))
```

```quiz
Q: What is the cost of inserting at the front of a list?
A: O(1)
A: O(log n)
A*: O(n)
A: O(n²)
E: Every existing element must shift one position.
---
Q: What does Kadane's algorithm compute?
A: Longest increasing subsequence
A*: Maximum sum contiguous subarray
A: Median
A: Shortest path
E: It decides at each step whether to extend or restart the running subarray.
---
Q: How do you modify a string "in place" in Python?
A: s[i] = c
A*: You cannot; convert to a list, modify and join
A: s.replace in place
A: Use del
E: Strings are immutable.
```
