---
title: Valid Parentheses
track: dsa
level: beginner
topic: Stacks
fn: is_valid
lesson: stacks-and-queues
---
`s` contains only brackets. Return `True` if they close in the correct order.

```starter
def is_valid(s):
    pass
```

```solution
def is_valid(s):
    st = []
    pairs = {")":"(", "]":"[", "}":"{"}
    for c in s:
        if c not in pairs:
            st.append(c)
        elif not st or st.pop() != pairs[c]:
            return False
    return not st
```

```tests
"()[]{}" => True
"(]" => False
"(" => False
"]" => False
```

```hints
- Use a stack.
```
