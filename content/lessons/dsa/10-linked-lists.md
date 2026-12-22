---
title: Linked Lists
level: intermediate
module: Linked Structures and Trees
summary: Nodes pointing to nodes: pointer manipulation, reversal and cycle detection.
minutes: 14
practice: reverse-linked-list,merge-two-sorted-lists
---

A linked list stores each item in a **node** that points to the next one.

| Operation | Array | Linked list |
| --- | --- | --- |
| Access by index | O(1) | O(n) |
| Insert at head | O(n) | O(1) |
| Insert after a known node | O(n) | O(1) |
| Search | O(n) | O(n) |

```python
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

head = build([1, 2, 3])
print(to_list(head))
```

## Reverse a list

Re-point each `next` backwards while walking forwards, holding three references.

```python
# setup from earlier examples
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next
def build(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head
def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out
head = build([1, 2, 3])

def reverse(head):
    prev = None
    while head:
        nxt = head.next
        head.next = prev
        prev = head
        head = nxt
    return prev

print(to_list(reverse(build([1, 2, 3, 4]))))
```

## Dummy head trick

A dummy node removes special cases when the head might change.

```python
# setup from earlier examples
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next
def build(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head
def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def merge(a, b):
    dummy = tail = Node(0)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next

print(to_list(merge(build([1, 3, 5]), build([2, 4, 6]))))
```

## Middle and cycle detection

```python
# setup from earlier examples
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next
def build(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head
head = build([1, 2, 3])

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow.val

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False

h = build([1, 2, 3, 4, 5])
print(middle(h), has_cycle(h))
h.next.next.next.next.next = h.next       # create a cycle
print(has_cycle(h))
```

## Remove the n-th node from the end

Use two pointers n apart: when the front reaches the end, the back is at the target.

```python
# setup from earlier examples
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next
def build(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head
def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out
head = build([1, 2, 3])

def remove_nth_from_end(head, n):
    dummy = Node(0, head)
    fast = slow = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        fast, slow = fast.next, slow.next
    slow.next = slow.next.next
    return dummy.next

print(to_list(remove_nth_from_end(build([1, 2, 3, 4, 5]), 2)))
```

```quiz
Q: What is the cost of inserting at the head of a linked list?
A*: O(1)
A: O(n)
A: O(log n)
A: O(n²)
E: Only the new node and head pointer change.
---
Q: Why use a dummy head node?
A: To speed up traversal
A*: To avoid special-casing changes to the real head
A: To count nodes
A: Linked lists require it
E: Operations on the head become the same as on any other node.
---
Q: How do fast and slow pointers find the middle?
A: Fast moves 2 steps, slow 1; when fast ends, slow is at the middle
A: Count nodes twice
A: Reverse first
A: Sort values
E: Fast covers twice the distance, so slow stands halfway.
```
