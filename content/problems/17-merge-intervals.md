---
title: Merge Overlapping Intervals
track: dsa
level: intermediate
topic: Sorting & Intervals
fn: merge_intervals
lesson: sorting-algorithms
---
Given a list of `[start, end]` intervals, merge all overlapping intervals and return the sorted result.

```starter
def merge_intervals(intervals):
    pass
```

```solution
def merge_intervals(intervals):
    if not intervals:
        return []
    intervals = sorted(intervals)
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
```

```tests
[[1,3],[2,6],[8,10],[15,18]] => [[1,6],[8,10],[15,18]]
[[1,4],[4,5]] => [[1,5]]
[[5,7],[1,3],[2,4]] => [[1,4],[5,7]]
```

```hints
- Sort the intervals by start time first.
- Compare each interval's start with the end of the last interval in `merged`.
```
