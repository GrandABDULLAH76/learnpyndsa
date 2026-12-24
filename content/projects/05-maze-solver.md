---
title: Maze Shortest-Path Solver
level: intermediate
summary: Represent a 2D grid maze and find the shortest exit path using Breadth-First Search.
skills: bfs, deque, grids, path-reconstruction
---
## Milestones

1. Parse a grid where `S` is start, `E` is end, `#` is a wall, and `.` is open
2. Run BFS with `collections.deque` to guarantee the shortest path
3. Store each cell's `parent` so you can reconstruct and draw the route with `*`
4. Handle unsolvable mazes gracefully
5. Stretch: compare how many cells DFS visits versus BFS on the same maze

```starter
from collections import deque

MAZE = [
    "S..#...",
    ".#.#.#.",
    ".#...#.",
    ".###.#E",
]

def solve_maze(grid):
    rows, cols = len(grid), len(grid[0])
    start = next((r, c) for r in range(rows) for c in range(cols) if grid[r][c] == "S")
    goal = next((r, c) for r in range(rows) for c in range(cols) if grid[r][c] == "E")

    q = deque([start])
    parent = {start: None}

    while q:
        r, c = q.popleft()
        if (r, c) == goal:
            break
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != "#" and (nr, nc) not in parent:
                parent[(nr, nc)] = (r, c)
                q.append((nr, nc))

    # Reconstruct path from goal back to start
    path = []
    cur = goal if goal in parent else None
    while cur:
        path.append(cur)
        cur = parent[cur]
    return list(reversed(path))

path = solve_maze(MAZE)
print(f"Shortest path length: {len(path) - 1} steps")
print("Coords:", path)
```
