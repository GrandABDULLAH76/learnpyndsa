---
title: Text & Readability Analyzer
language: python
level: beginner
summary: Count words, sentences, top keywords, and estimated reading time from any passage.
skills: strings, regex, Counter, formatting
---
## Milestones

1. Normalize text and extract words with `re.findall()`
2. Count total words, unique words, and sentences
3. Display the top 5 most frequent words using `collections.Counter` (skipping common stop words)
4. Estimate reading time at 200 words per minute
5. Stretch: compute average word length and highlight the longest word

```starter
import re
from collections import Counter

STOP_WORDS = {"the", "a", "an", "and", "or", "is", "to", "in", "of", "for", "it"}

def analyze(text):
    words = re.findall(r"[a-zA-Z]+", text.lower())
    sentences = max(1, len(re.findall(r"[.!?]+", text)))
    keywords = [w for w in words if w not in STOP_WORDS]
    top = Counter(keywords).most_common(5)
    return {
        "words": len(words),
        "unique": len(set(words)),
        "sentences": sentences,
        "read_mins": round(len(words) / 200, 2),
        "top_keywords": top,
    }

sample = """Python makes learning algorithms fun. Clean syntax lets you focus on ideas.
C++ gives you raw speed and deep control over memory. Mastering both helps you solve any problem!"""

for key, value in analyze(sample).items():
    print(f"{key}: {value}")
```
