---
title: Word Frequency
track: python
level: beginner
topic: Dictionaries
fn: word_frequency
lesson: dictionaries
---
Return a dict counting each word in `text`, ignoring case. Words are separated by spaces.

```starter
def word_frequency(text):
    pass
```

```solution
def word_frequency(text):
    d = {}
    for w in text.lower().split():
        d[w] = d.get(w, 0) + 1
    return d
```

```tests
"a b a" => {"a":2,"b":1}
"Hi hi" => {"hi":2}
"" => {}
```

```hints
- Use dict.get with a default of 0.
```
