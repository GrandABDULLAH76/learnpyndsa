---
title: Hash Maps and Sets
level: beginner
module: Foundations
summary: Trade memory for speed with O(1) lookups: the most useful trick in interviews.
minutes: 12
practice: two-sum,valid-anagram,group-anagrams
---

A hash map turns a key into an index with a **hash function**, giving average O(1) insert, lookup and delete. Python's `dict` and `set` are hash tables.

```python
print(hash("abc") == hash("abc"))   # same input, same hash
print({1: "a"}[1])
```

Two keys can hash to the same slot (a **collision**); the table handles it internally. Worst case is O(n) but that is very rare with a good hash.

## Pattern 1: Seen set

```python
def first_repeat(items):
    seen = set()
    for x in items:
        if x in seen:
            return x
        seen.add(x)
    return None

print(first_repeat([3, 1, 4, 1, 5]))
```

## Pattern 2: Frequency counting

```python
from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)

print(is_anagram("listen", "silent"), is_anagram("a", "b"))
```

## Pattern 3: Complement lookup (Two Sum)

Brute force checks every pair in O(n²). With a map from value to index we need one pass.

```python
def two_sum(nums, target):
    index_of = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in index_of:
            return [index_of[need], i]
        index_of[x] = i
    return []

print(two_sum([2, 7, 11, 15], 9))
```

## Pattern 4: Grouping by a canonical key

```python
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())

print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
```

## Pattern 5: Prefix sums with a map

Count subarrays summing to `k` by remembering how many times each prefix sum has occurred.

```python
def subarray_sum(nums, k):
    count, total = 0, 0
    seen = {0: 1}
    for x in nums:
        total += x
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count

print(subarray_sum([1, 2, 3, -3, 3], 3))
```

```quiz
Q: What is the average time to look up a key in a dict?
A: O(n)
A: O(log n)
A*: O(1)
A: O(n²)
E: Hashing jumps straight to the bucket.
---
Q: In Two Sum with a map, what do we store?
A: Indices only
A*: Each value seen so far mapped to its index
A: The sorted array
A: Target minus the sum
E: We check whether target - x was already seen.
---
Q: What is a hash collision?
A: A program crash
A*: Two different keys mapping to the same bucket
A: Deleting a key
A: A type error
E: Hash tables resolve collisions internally.
```
