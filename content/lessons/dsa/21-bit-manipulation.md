---
title: Bit Manipulation
level: intermediate
module: Core Patterns
summary: Solve problems in O(1) space using XOR, bitmasks, shifts, and power-of-two tricks.
minutes: 10
---

Bitwise operators work directly on the binary representation of integers. They're blazing fast and unlock clean O(1)-space solutions for classic interview questions.

## Core bitwise tricks

```python
# Check odd / even
print("7 is odd?", bool(7 & 1))

# Multiply / divide by 2^k
print("5 << 2 =", 5 << 2)   # 20
print("20 >> 2 =", 20 >> 2) # 5

# Find the single unique number when all others appear twice
nums = [4, 1, 2, 1, 2]
single = 0
for x in nums:
    single ^= x
print("Single number:", single)

# Check power of two (n > 0 and n & (n - 1) == 0)
for n in [1, 2, 6, 8, 12, 16]:
    print(f"{n}: power of 2? {n > 0 and (n & (n - 1)) == 0}")
```

## Essential identities
- `x ^ x == 0` and `x ^ 0 == x` (XOR is its own inverse!)
- `n & (n - 1)` clears the **lowest set bit** (Brian Kernighan's trick for counting 1-bits).
- `1 << i` creates a mask with only bit `i` set.

```quiz
Q: What does `n & (n - 1)` do to a positive integer `n`?
A: Doubles n
A*: Clears the lowest set (1) bit
A: Flips all bits
E: Subtracting 1 flips the rightmost 1 to 0 and trailing 0s to 1; ANDing with n clears just that rightmost 1.
---
Q: Why does XORing every number in `[4, 1, 2, 1, 2]` leave `4`?
A: Because 4 is the largest value
A*: Because duplicate pairs cancel out (x ^ x == 0) and 4 ^ 0 == 4
A: Because XOR adds odd numbers
E: XOR is commutative and associative, so every pair cancels to 0 leaving the unique element.
```
