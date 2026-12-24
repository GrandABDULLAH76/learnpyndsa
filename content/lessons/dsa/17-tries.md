---
title: Tries (Prefix Trees)
level: advanced
module: Advanced Patterns
summary: Store words character by character for instant prefix search and autocomplete.
minutes: 12
---

A **Trie** (prefix tree) stores strings so words sharing a prefix share the same path from the root. Looking up a word or checking a prefix takes **O(L)** time, where `L` is the word length — independent of how many thousands of words are stored!

## Building a Trie in Python

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word):
        node = self._walk(word)
        return bool(node and node.is_end)

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

    def _walk(self, text):
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

trie = Trie()
for w in ["cat", "car", "card", "dog"]:
    trie.insert(w)

print("search('car'):", trie.search("car"))
print("search('ca'):", trie.search("ca"))
print("starts_with('ca'):", trie.starts_with("ca"))
```

## When to reach for a Trie
- Search autocomplete and typeahead suggestions
- Spell checkers and dictionary prefix lookups
- Solving word-search grid puzzles by pruning dead prefixes early

| Operation | Time Complexity |
| --- | --- |
| Insert word of length L | O(L) |
| Search exact word | O(L) |
| Check prefix existence | O(L) |

```quiz
Q: What is the time complexity of searching a word of length L in a Trie with N words?
A: O(N)
A*: O(L)
A: O(log N)
E: A Trie walks one node per character of the query word, independent of how many total words are stored.
---
Q: Why do we need an `is_end` boolean on each TrieNode?
A: To sort the words alphabetically
A*: To tell complete inserted words apart from mere prefixes
A: To limit memory usage
E: After inserting "card", the path "car" exists — is_end distinguishes whether "car" itself was inserted.
```
