---
title: Mini LRU Cache
level: advanced
summary: Build an O(1) Least Recently Used cache combining a hash map and OrderedDict (or doubly linked list).
skills: hash-maps, linked-lists, design, big-o
---
## Milestones

1. Implement `get(key)` returning `-1` on a miss and marking the key as most recently used
2. Implement `put(key, value)` evicting the least recently used key when over capacity
3. Guarantee **O(1)** time for both `get` and `put`
4. Stretch: replace `OrderedDict` with your own custom doubly linked list + dict

```starter
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key):
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key, value):
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)

lru = LRUCache(2)
lru.put("a", 1)
lru.put("b", 2)
print("get a:", lru.get("a"))   # 1 (now 'b' is oldest)
lru.put("c", 3)                 # evicts 'b'
print("get b:", lru.get("b"))   # -1
print("get c:", lru.get("c"))   # 3
```
