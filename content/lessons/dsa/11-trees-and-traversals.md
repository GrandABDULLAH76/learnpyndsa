---
title: Trees and Traversals
level: intermediate
module: Linked Structures and Trees
summary: Hierarchical data, depth-first and breadth-first traversal, and recursive thinking on trees.
minutes: 15
practice: max-depth-binary-tree,level-order-traversal,invert-binary-tree
---

A **tree** is a connected structure with no cycles. A **binary tree** gives each node at most two children.

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

#        1
#       / \
#      2   3
#     / \
#    4   5
root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
```

Vocabulary: root, leaf, parent, child, depth (distance from root), height (distance to deepest leaf), subtree.

## Depth-first traversals

```python
# setup from earlier examples
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right
root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))

def preorder(n):   # root, left, right
    return [n.val] + preorder(n.left) + preorder(n.right) if n else []

def inorder(n):    # left, root, right
    return inorder(n.left) + [n.val] + inorder(n.right) if n else []

def postorder(n):  # left, right, root
    return postorder(n.left) + postorder(n.right) + [n.val] if n else []

print(preorder(root), inorder(root), postorder(root))
```

## Breadth-first (level order)

Use a queue and process one level at a time.

```python
# setup from earlier examples
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right
root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))

from collections import deque

def level_order(root):
    if not root:
        return []
    out, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        out.append(level)
    return out

print(level_order(root))
```

## The recursive recipe

Most tree problems follow one pattern: *answer for the node = combine(answer for left, answer for right)*.

```python
# setup from earlier examples
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right
root = TreeNode(1, TreeNode(2, TreeNode(4), TreeNode(5)), TreeNode(3))
def inorder(n):    # left, root, right
    return inorder(n.left) + [n.val] + inorder(n.right) if n else []

def height(n):
    return 0 if not n else 1 + max(height(n.left), height(n.right))

def count(n):
    return 0 if not n else 1 + count(n.left) + count(n.right)

def invert(n):
    if n:
        n.left, n.right = invert(n.right), invert(n.left)
    return n

def same(a, b):
    if not a and not b:
        return True
    if not a or not b or a.val != b.val:
        return False
    return same(a.left, b.left) and same(a.right, b.right)

print(height(root), count(root), inorder(invert(root)))
```

## Path sums with a helper

```python
# setup from earlier examples
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def has_path_sum(n, target):
    if not n:
        return False
    if not n.left and not n.right:
        return n.val == target
    return has_path_sum(n.left, target - n.val) or has_path_sum(n.right, target - n.val)

t = TreeNode(5, TreeNode(4, TreeNode(11)), TreeNode(8))
print(has_path_sum(t, 20), has_path_sum(t, 13))
```

Complexity: every traversal visits each node once, so O(n) time. Space is O(h) for recursion, where h is the height (log n if balanced, n if skewed).

```quiz
Q: Which traversal visits nodes level by level?
A: Preorder
A: Inorder
A*: Breadth-first using a queue
A: Postorder
E: BFS uses a queue to process nodes in order of depth.
---
Q: In postorder, when is the root visited?
A: First
A: Between children
A*: After both subtrees
A: Never
E: Left, right, then root.
---
Q: What is the recursion space for a skewed tree of n nodes?
A: O(1)
A: O(log n)
A*: O(n)
A: O(n²)
E: Height equals n, so the call stack holds n frames.
```
