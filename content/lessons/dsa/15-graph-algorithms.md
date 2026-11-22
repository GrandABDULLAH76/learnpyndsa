---
title: Topological Sort, Union-Find and Dijkstra
level: advanced
module: Graphs
summary: Order dependencies, merge groups efficiently and find weighted shortest paths.
minutes: 18
practice: course-schedule,network-delay-time
---

## Topological sort

For a **directed acyclic graph** (DAG), produce an order where every edge `a -> b` has `a` before `b`. Used for build systems and course prerequisites.

**Kahn's algorithm**: repeatedly remove nodes with no incoming edges.

```python
from collections import deque, defaultdict

def topo_sort(n, edges):
    graph = defaultdict(list)
    indegree = [0] * n
    for a, b in edges:
        graph[a].append(b)
        indegree[b] += 1
    q = deque(i for i in range(n) if indegree[i] == 0)
    order = []
    while q:
        node = q.popleft()
        order.append(node)
        for nxt in graph[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                q.append(nxt)
    return order if len(order) == n else []      # empty means a cycle

print(topo_sort(4, [(0, 1), (0, 2), (1, 3), (2, 3)]))
print(topo_sort(2, [(0, 1), (1, 0)]))
```

## Union-Find (disjoint set union)

Track which items belong to the same group with near-O(1) operations.

```python
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]   # path compression
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True

uf = UnionFind(6)
uf.union(0, 1); uf.union(1, 2); uf.union(3, 4)
print(uf.find(0) == uf.find(2), uf.find(0) == uf.find(3))
print(len({uf.find(i) for i in range(6)}), "groups")
```

If `union` returns False the edge forms a cycle, which is how Kruskal's minimum spanning tree algorithm works.

## Dijkstra's shortest path

Shortest paths in a graph with **non-negative weights**. Always expand the closest unvisited vertex using a min-heap.

```python
import heapq

def dijkstra(graph, source):
    dist = {source: 0}
    heap = [(0, source)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist.get(node, float("inf")):
            continue                              # stale entry
        for nxt, w in graph[node]:
            nd = d + w
            if nd < dist.get(nxt, float("inf")):
                dist[nxt] = nd
                heapq.heappush(heap, (nd, nxt))
    return dist

g = {
    "A": [("B", 1), ("C", 4)],
    "B": [("C", 2), ("D", 5)],
    "C": [("D", 1)],
    "D": [],
}
print(dijkstra(g, "A"))
```

Complexity: O((V + E) log V). With negative weights use Bellman-Ford (O(V·E)).

## Choosing a shortest-path algorithm

| Graph | Algorithm |
| --- | --- |
| Unweighted | BFS |
| Non-negative weights | Dijkstra |
| Negative weights | Bellman-Ford |
| All pairs, small V | Floyd-Warshall |

```quiz
Q: When is a topological ordering impossible?
A: The graph is large
A*: The graph contains a directed cycle
A: There are isolated nodes
A: The graph is a tree
E: Cycles make a consistent ordering impossible.
---
Q: What does path compression do in union-find?
A: Deletes nodes
A*: Flattens trees so future finds are faster
A: Sorts parents
A: Merges all groups
E: Pointing nodes directly at the root makes the structure nearly flat.
---
Q: Why can't Dijkstra handle negative edges?
A: It is too slow
A*: A finalised node might later be reachable more cheaply through a negative edge
A: Heaps reject negatives
A: It only works on trees
E: Its greedy choice relies on distances never decreasing.
```
