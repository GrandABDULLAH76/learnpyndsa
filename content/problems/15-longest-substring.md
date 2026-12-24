---
title: Longest Substring Without Repeating Characters
track: dsa
level: intermediate
topic: Sliding Window
fn: length_of_longest_substring
lesson: sliding-window
---
Given a string `s`, return the length of the longest substring without duplicate characters.

```starter
def length_of_longest_substring(s):
    pass
```

```solution
def length_of_longest_substring(s):
    seen = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in seen and seen[ch] >= left:
            left = seen[ch] + 1
        seen[ch] = right
        best = max(best, right - left + 1)
    return best
```

```tests
"abcabcbb" => 3
"bbbbb" => 1
"pwwkew" => 3
"" => 0
```

```hints
- Expand a sliding window with a `right` pointer and shrink `left` when a character repeats.
- Store each character's latest index in a dict so `left` can jump forward in O(1).
```
