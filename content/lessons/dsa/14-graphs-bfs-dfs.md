---
title: Graphs: BFS and DFS
level: advanced
module: Graphs
summary: Model relationships, represent graphs and explore them breadth-first and depth-first.
minutes: 16
practice: number-of-islands,clone-graph,course-schedule
---

A **graph** is a set of **vertices** connected by **edges**. Edges can be directed or undirected, weighted or not. Graphs model maps, social networks, dependencies and grids.

## Representation

An **adjacency list** is the usual choice: O(V + E) space.

```python
from collections import defaultdict

edges = [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4)]
graph = defaultdict(list)
for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)          # undirected
print(dict(graph))
```

## Breadth-first search

Explores layer by layer using a queue, so it finds **shortest paths in unweighted graphs**.

```python
# setup from earlier examples
from collections import defaultdict
graph = defaultdict(list)

from collections import deque

def bfs(graph, start):
    dist = {start: 0}
    q = deque([start])
    while q:
        node = q.popleft()
        for nxt in graph[node]:
            if nxt not in dist:
                dist[nxt] = dist[node] + 1
                q.append(nxt)
    return dist

print(bfs(graph, 0))
```

## Depth-first search

Goes as deep as possible, then backtracks. Use recursion or an explicit stack.

```python
# setup from earlier examples
from collections import defaultdict
graph = defaultdict(list)

def dfs(graph, start):
    seen, order = set(), []
    def visit(n):
        seen.add(n)
        order.append(n)
        for nxt in graph[n]:
            if nxt not in seen:
                visit(nxt)
    visit(start)
    return order

print(dfs(graph, 0))
```

Both run in O(V + E).

## Grids are graphs

Each cell is a vertex; neighbours are up, down, left, right. Counting islands:

```python
def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()

    def sink(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != "1" or (r, c) in seen:
            return
        seen.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            sink(r + dr, c + dc)

    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and (r, c) not in seen:
                sink(r, c)
                count += 1
    return count

print(num_islands([list("11000"), list("11000"), list("00100"), list("00011")]))
```

## Connected components and cycles

```python
from collections import defaultdict
def components(n, edges):
    g = defaultdict(list)
    for a, b in edges:
        g[a].append(b); g[b].append(a)
    seen, count = set(), 0
    for start in range(n):
        if start in seen:
            continue
        count += 1
        stack = [start]
        while stack:
            node = stack.pop()
            if node in seen:
                continue
            seen.add(node)
            stack.extend(g[node])
    return count

print(components(6, [(0, 1), (1, 2), (3, 4)]))
```

## Choosing between them

| Need | Use |
| --- | --- |
| Shortest path, fewest steps | BFS |
| Explore everything, backtracking, components | DFS |
| Detect a cycle, ordering | DFS (see next lesson) |

```quiz
Q: Which traversal finds the shortest path in an unweighted graph?
A: DFS
A*: BFS
A: Inorder
A: Binary search
E: BFS reaches nodes in order of distance.
---
Q: What is the time complexity of BFS or DFS with an adjacency list?
A: O(V)
A: O(E)
A*: O(V + E)
A: O(V × E)
E: Each vertex and edge is processed once.
---
Q: Why track visited nodes?
A: To save memory
A*: To avoid infinite loops on cycles and repeated work
A: To sort the graph
A: Graphs require it syntactically
E: Without it, cycles would loop forever.
```
