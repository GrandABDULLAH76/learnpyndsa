---
title: Longest Common Prefix
track: python
level: beginner
topic: Strings
fn: longest_common_prefix
lesson: strings
---
Given a list of strings `words`, return the longest common prefix shared by all strings, or `""` if none exists.

```starter
def longest_common_prefix(words):
    pass
```

```solution
def longest_common_prefix(words):
    if not words:
        return ""
    prefix = words[0]
    for word in words[1:]:
        while not word.startswith(prefix):
            prefix = prefix[:-1]
            if not prefix:
                return ""
    return prefix
```

```tests
["flower","flow","flight"] => "fl"
["dog","racecar","car"] => ""
["forge","format","for"] => "for"
```

```hints
- Start by assuming the first word is the prefix.
- Shrink the prefix from the right until every other word starts with it.
```
