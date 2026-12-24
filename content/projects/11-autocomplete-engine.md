---
title: Trie Autocomplete Engine
language: python
level: advanced
summary: Build a frequency-ranked autocomplete engine using a Trie prefix tree.
skills: trie, recursion, sorting, design
---
## Milestones

1. Build `TrieNode` holding `children` and a `freq` counter for completed words
2. Implement `insert(word, count=1)` to index phrases and track popularity
3. Implement `suggest(prefix, limit=5)` returning the most popular matching words
4. Stretch: support case-insensitive search and highlight the matching prefix

```starter
class TrieNode:
    def __init__(self):
        self.children = {}
        self.freq = 0

class Autocomplete:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word, count=1):
        node = self.root
        for ch in word.lower():
            node = node.children.setdefault(ch, TrieNode())
        node.freq += count

    def suggest(self, prefix, limit=5):
        node = self.root
        prefix = prefix.lower()
        for ch in prefix:
            if ch not in node.children:
                return []
            node = node.children[ch]

        matches = []
        def dfs(curr, path):
            if curr.freq > 0:
                matches.append((curr.freq, path))
            for ch, nxt in curr.children.items():
                dfs(nxt, path + ch)

        dfs(node, prefix)
        matches.sort(key=lambda item: (-item[0], item[1]))
        return [word for _, word in matches[:limit]]

engine = Autocomplete()
for word, hits in [("python", 90), ("pytest", 40), ("pyodide", 25), ("pointer", 60), ("priority queue", 50)]:
    engine.insert(word, hits)

print("Query 'py':", engine.suggest("py"))
print("Query 'p':", engine.suggest("p", limit=4))
```
