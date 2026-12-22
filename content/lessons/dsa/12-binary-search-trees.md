---
title: Binary Search Trees
level: intermediate
module: Linked Structures and Trees
summary: Ordered trees with fast search, insert and delete, and why balance matters.
minutes: 12
practice: validate-bst,lowest-common-ancestor-bst
---

A **binary search tree** (BST) keeps this invariant for every node: everything in the left subtree is smaller, everything in the right subtree is larger.

That makes search a binary search:

```python
class Node:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None

class BST:
    def __init__(self):
        self.root = None

    def insert(self, val):
        if not self.root:
            self.root = Node(val)
            return
        cur = self.root
        while True:
            if val < cur.val:
                if cur.left is None:
                    cur.left = Node(val)
                    return
                cur = cur.left
            else:
                if cur.right is None:
                    cur.right = Node(val)
                    return
                cur = cur.right

    def contains(self, val):
        cur = self.root
        while cur:
            if val == cur.val:
                return True
            cur = cur.left if val < cur.val else cur.right
        return False

    def inorder(self):
        out = []
        def walk(n):
            if n:
                walk(n.left); out.append(n.val); walk(n.right)
        walk(self.root)
        return out

t = BST()
for v in [8, 3, 10, 1, 6, 14, 4]:
    t.insert(v)
print(t.inorder(), t.contains(6), t.contains(7))
```

**Inorder traversal of a BST yields sorted order.** This fact solves many problems.

## Complexity

| Operation | Balanced | Skewed (worst) |
| --- | --- | --- |
| Search / insert / delete | O(log n) | O(n) |

Inserting sorted data into a plain BST creates a linked list. **Self-balancing** trees (AVL, red-black) keep height O(log n) by rotating nodes.

## Validating a BST

Checking only each node's immediate children is wrong. Pass down valid bounds:

```python
# setup from earlier examples
class Node:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None
class BST:
    def __init__(self):
        self.root = None

    def insert(self, val):
        if not self.root:
            self.root = Node(val)
            return
        cur = self.root
        while True:
            if val < cur.val:
                if cur.left is None:
                    cur.left = Node(val)
                    return
                cur = cur.left
            else:
                if cur.right is None:
                    cur.right = Node(val)
                    return
                cur = cur.right

    def contains(self, val):
        cur = self.root
        while cur:
            if val == cur.val:
                return True
            cur = cur.left if val < cur.val else cur.right
        return False

    def inorder(self):
        out = []
        def walk(n):
            if n:
                walk(n.left); out.append(n.val); walk(n.right)
        walk(self.root)
        return out
t = BST()
for v in [8, 3, 10, 1, 6, 14, 4]:
    t.insert(v)

def is_valid(node, lo=float("-inf"), hi=float("inf")):
    if not node:
        return True
    if not (lo < node.val < hi):
        return False
    return is_valid(node.left, lo, node.val) and is_valid(node.right, node.val, hi)

print(is_valid(t.root))
t.root.left.right.val = 100      # break the invariant
print(is_valid(t.root))
```

## Lowest common ancestor in a BST

Walk down: if both values are smaller go left, if both larger go right, otherwise this is the split point.

```python
# setup from earlier examples
class Node:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None
class BST:
    def __init__(self):
        self.root = None

    def insert(self, val):
        if not self.root:
            self.root = Node(val)
            return
        cur = self.root
        while True:
            if val < cur.val:
                if cur.left is None:
                    cur.left = Node(val)
                    return
                cur = cur.left
            else:
                if cur.right is None:
                    cur.right = Node(val)
                    return
                cur = cur.right

    def contains(self, val):
        cur = self.root
        while cur:
            if val == cur.val:
                return True
            cur = cur.left if val < cur.val else cur.right
        return False

    def inorder(self):
        out = []
        def walk(n):
            if n:
                walk(n.left); out.append(n.val); walk(n.right)
        walk(self.root)
        return out

def lca(root, p, q):
    while root:
        if p < root.val and q < root.val:
            root = root.left
        elif p > root.val and q > root.val:
            root = root.right
        else:
            return root.val

t2 = BST()
for v in [6, 2, 8, 0, 4, 7, 9, 3, 5]:
    t2.insert(v)
print(lca(t2.root, 2, 8), lca(t2.root, 3, 5))
```

## Kth smallest

Run inorder and stop at the k-th value, or use sorted order directly:

```python
# setup from earlier examples
class Node:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None
class BST:
    def __init__(self):
        self.root = None

    def insert(self, val):
        if not self.root:
            self.root = Node(val)
            return
        cur = self.root
        while True:
            if val < cur.val:
                if cur.left is None:
                    cur.left = Node(val)
                    return
                cur = cur.left
            else:
                if cur.right is None:
                    cur.right = Node(val)
                    return
                cur = cur.right

    def contains(self, val):
        cur = self.root
        while cur:
            if val == cur.val:
                return True
            cur = cur.left if val < cur.val else cur.right
        return False

    def inorder(self):
        out = []
        def walk(n):
            if n:
                walk(n.left); out.append(n.val); walk(n.right)
        walk(self.root)
        return out
t2 = BST()
for v in [6, 2, 8, 0, 4, 7, 9, 3, 5]:
    t2.insert(v)

print(t2.inorder()[3 - 1])
```

```quiz
Q: What does inorder traversal of a BST produce?
A: Level order
A*: Values in ascending order
A: Random order
A: Reverse order
E: Left, root, right visits smaller values first.
---
Q: What is the worst-case search time in a BST?
A: O(1)
A: O(log n)
A*: O(n)
A: O(n log n)
E: A skewed tree degenerates to a linked list.
---
Q: Why is checking only node.left.val < node.val < node.right.val insufficient to validate a BST?
A: It is too slow
A*: A deeper node could violate an ancestor's bound
A: Duplicates are allowed
A: Trees have no ordering
E: You must carry min and max bounds down the tree.
```
