---
title: Merge Two Sorted Lists
track: dsa
level: beginner
topic: Two Pointers
fn: merge_sorted
lesson: two-pointers
---
Given two sorted lists `a` and `b`, merge them into a single sorted list in **O(len(a) + len(b))** time without calling `sort()`.

```starter
def merge_sorted(a, b):
    pass
```

```solution
def merge_sorted(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out
```

```tests
[1,3,5], [2,4,6] => [1,2,3,4,5,6]
[], [1,2] => [1,2]
[1,2,2], [2,3] => [1,2,2,2,3]
```

```hints
- Keep index `i` on `a` and `j` on `b`, always appending the smaller element.
- Append any leftover tail from whichever list isn't finished.
```
