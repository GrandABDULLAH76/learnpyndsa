---
title: Stacks and Queues
level: beginner
module: Foundations
summary: LIFO and FIFO structures, with monotonic stacks as a bonus.
minutes: 12
practice: valid-parentheses,next-greater-element
---

## Stack: last in, first out

Think of a stack of plates. A Python list works perfectly: `append` pushes, `pop` pops, both O(1).

```python
stack = []
stack.append(1)
stack.append(2)
stack.append(3)
print(stack.pop(), stack[-1], len(stack))
```

Stacks power undo, the call stack, expression evaluation and backtracking.

### Matching brackets

```python
def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack

print(is_valid("({[]})"), is_valid("(]"), is_valid("(("))
```

## Queue: first in, first out

A line at a shop. Do **not** use `list.pop(0)` (O(n)); use `collections.deque`.

```python
from collections import deque

q = deque()
q.append("a")
q.append("b")
q.append("c")
print(q.popleft(), q.popleft(), list(q))
```

Queues drive breadth-first search, task scheduling and buffering.

## Monotonic stack

Keep the stack in sorted order to find the **next greater element** for every item in O(n).

```python
def next_greater(nums):
    result = [-1] * len(nums)
    stack = []                      # indices waiting for a greater value
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            result[stack.pop()] = x
        stack.append(i)
    return result

print(next_greater([2, 1, 2, 4, 3]))
```

Each index is pushed once and popped once, so the total work is O(n) even though there is a nested loop.

## Min stack

```python
class MinStack:
    def __init__(self):
        self.items = []
        self.mins = []

    def push(self, x):
        self.items.append(x)
        self.mins.append(min(x, self.mins[-1]) if self.mins else x)

    def pop(self):
        self.mins.pop()
        return self.items.pop()

    def get_min(self):
        return self.mins[-1]

m = MinStack()
for v in [5, 3, 7, 2]:
    m.push(v)
print(m.get_min()); m.pop(); print(m.get_min())
```

```quiz
Q: Which structure is LIFO?
A: Queue
A*: Stack
A: Set
A: Heap
E: Last in, first out.
---
Q: Why use deque instead of list for a queue?
A: deque is sorted
A*: popleft is O(1) while list.pop(0) is O(n)
A: deque uses less memory always
A: list cannot append
E: deque is a doubly ended queue designed for this.
---
Q: What is the time complexity of the monotonic stack next-greater algorithm?
A: O(n²)
A: O(log n)
A*: O(n)
A: O(n log n)
E: Every element is pushed and popped at most once.
```
