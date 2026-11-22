---
title: Lists
level: beginner
module: Data Collections
summary: Ordered, mutable sequences and the operations you will use every day.
minutes: 12
practice: second-largest,reverse-words
---

A list is an ordered, **mutable** collection. It can hold anything, including other lists.

```python
nums = [5, 2, 9, 1]
nums.append(7)
nums.insert(0, 100)
print(nums)
print(nums[0], nums[-1], nums[1:3], len(nums))
```

## Modifying

```python
a = [3, 1, 2]
a.extend([9, 8])
a.remove(1)          # removes first matching value
last = a.pop()       # removes and returns last item
a.sort(reverse=True) # in place
print(a, last)
print(sorted([3, 1, 2]))   # returns a new list
```

## Copies and aliases

Assignment copies the *reference*, not the list.

```python
x = [1, 2, 3]
y = x
y.append(4)
print(x)          # [1, 2, 3, 4]

z = x.copy()      # or x[:] or list(x)
z.append(5)
print(x, z)
```

## Nested lists

```python
grid = [[0] * 3 for _ in range(3)]   # correct
grid[0][0] = 1
print(grid)

bad = [[0] * 3] * 3                  # three references to ONE row
bad[0][0] = 1
print(bad)
```

## Sorting with key

```python
words = ["pear", "fig", "banana"]
print(sorted(words, key=len))
people = [("Ada", 36), ("Linus", 28)]
print(sorted(people, key=lambda p: p[1]))
```

## Complexity notes

`append` and `pop()` are O(1). `insert(0, x)`, `pop(0)` and `x in list` are O(n). Keep this in mind; it comes back in the DSA track.

```quiz
Q: After y = x for a list x, what does y.append(1) do?
A: Only changes y
A*: Changes the same list x refers to
A: Raises an error
A: Copies the list first
E: Both names refer to one list object.
---
Q: What does [[0] * 3] * 3 create?
A: Three independent rows
A*: Three references to the same row
A: A 1x9 list
A: An error
E: Use a list comprehension to make independent rows.
---
Q: Which is O(1)?
A: insert(0, x)
A: pop(0)
A*: append(x)
A: x in list
E: append adds to the end in amortised constant time.
```
