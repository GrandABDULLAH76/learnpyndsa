---
title: Loops
level: beginner
module: Control Flow
summary: Repeat work with for, while, range, break and continue.
minutes: 12
practice: factorial,second-largest
---

## for loops

A `for` loop walks over anything iterable: lists, strings, ranges, dictionaries.

```python
for fruit in ["apple", "banana", "cherry"]:
    print(fruit.upper())

for i in range(5):        # 0..4
    print(i, end=" ")
print()

for i in range(2, 10, 3): # start, stop, step
    print(i, end=" ")
```

## enumerate and zip

```python
names = ["Ada", "Linus", "Grace"]
for i, name in enumerate(names, start=1):
    print(i, name)

scores = [90, 85, 99]
for name, score in zip(names, scores):
    print(f"{name}: {score}")
```

## while loops

Use `while` when you do not know in advance how many iterations you need.

```python
n = 27
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print("Collatz steps:", steps)
```

## break, continue, else

```python
for n in range(2, 20):
    if n % 2 == 0:
        continue          # skip even numbers
    if n > 11:
        break             # stop the loop entirely
    print(n, end=" ")
print()

for n in [3, 5, 7]:
    if n % 2 == 0:
        print("found even")
        break
else:
    print("no even number")  # runs only if no break happened
```

## Nested loops

```python
for row in range(1, 4):
    print(" ".join(str(row * col) for col in range(1, 4)))
```

Each additional nested loop usually multiplies the work, which is exactly what Big-O describes later in the DSA track.

```quiz
Q: What does list(range(3, 10, 3)) produce?
A: [3, 6, 9, 12]
A*: [3, 6, 9]
A: [3, 6]
A: [4, 7]
E: Start 3, step 3, stop 10 (exclusive): 3, 6, 9.
---
Q: When does the else clause of a for loop run?
A: Always
A: When the loop errors
A*: When the loop finishes without hitting break
A: When the list is empty only
E: for-else runs if the loop was never broken out of.
---
Q: Which built-in gives you both index and value?
A: range
A: zip
A*: enumerate
A: items
E: enumerate yields (index, value) pairs.
```
