---
title: Union-Find (Disjoint Set Union)
level: advanced
module: Advanced Patterns
summary: Track connected groups and merge them in near-constant O(α(n)) time.
minutes: 12
---

**Union-Find** (Disjoint Set Union, or DSU) maintains a partition of elements into non-overlapping groups. It supports two operations extremely fast:
- **`find(x)`**: return the representative (root) of `x`'s group.
- **`union(a, b)`**: merge the groups containing `a` and `b`.

Two classic optimizations — **path compression** and **union by rank/size** — make every operation effectively **O(1)** amortized (formally O(α(n)), the inverse Ackermann function).

## Implementation

```python
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        self.components = n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # path compression
        return self.parent[x]

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False  # already connected (cycle detected!)
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        self.components -= 1
        return True

uf = UnionFind(5)
for u, v in [(0, 1), (1, 2), (3, 4)]:
    uf.union(u, v)

print("Components:", uf.components)
print("0 and 2 connected?", uf.find(0) == uf.find(2))
print("Cycle when adding (0, 2)?", not uf.union(0, 2))
```

## Real-world & interview uses
- Detecting cycles in **undirected** graphs
- Counting connected components dynamically as edges arrive
- **Kruskal's algorithm** for Minimum Spanning Trees

```quiz
Q: What does it mean if `union(a, b)` finds that `find(a) == find(b)`?
A: The graph has no edges
A*: Adding edge (a, b) creates a cycle because they are already connected
A: One node is isolated
E: If two vertices already share a root, a path between them exists, so connecting them again forms a cycle.
---
Q: Which two optimizations keep Union-Find nearly O(1)?
A: Sorting and hashing
A*: Path compression and union by rank/size
A: Memoization and binary search
E: Path compression flattens trees during find(), while union by rank attaches the shorter tree under the taller one.
```
