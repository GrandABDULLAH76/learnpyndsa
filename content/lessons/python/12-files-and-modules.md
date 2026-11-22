---
title: Files, Modules and the Standard Library
level: intermediate
module: Pythonic Code
summary: Read and write files, import modules and use batteries-included libraries.
minutes: 12
practice: caesar-cipher
---

## Reading and writing files

Always use `with`; it closes the file for you. (In this browser sandbox files live in temporary memory, but the code is identical on your computer.)

```python
with open("notes.txt", "w") as f:
    f.write("first line\n")
    f.write("second line\n")

with open("notes.txt") as f:
    for line in f:
        print(line.rstrip())

with open("notes.txt", "a") as f:   # append
    f.write("third line\n")

print(open("notes.txt").read().splitlines())
```

## JSON and CSV

```python
import json, csv, io

record = {"name": "Ada", "langs": ["python", "c"]}
text = json.dumps(record, indent=2)
print(text)
print(json.loads(text)["langs"])

rows = io.StringIO("name,score\nAda,90\nLinus,85\n")
for row in csv.DictReader(rows):
    print(row["name"], int(row["score"]))
```

## Imports

```python
import math
from random import randint, choice
from collections import Counter as C

print(math.sqrt(16), math.pi)
print(C("hello").most_common(1))
```

Any `.py` file is a module. Guard script code so imports do not trigger it:

```python
def main():
    print("running as script")

if __name__ == "__main__":
    main()
```

## Worth knowing

| Module | Use |
| --- | --- |
| `datetime` | Dates and times |
| `pathlib` | File paths as objects |
| `re` | Regular expressions |
| `itertools` | Combinatorics and iterator tools |
| `functools` | `lru_cache`, `reduce`, `partial` |
| `collections` | `deque`, `Counter`, `defaultdict` |

```python
from datetime import date, timedelta
print(date(2025, 1, 31) + timedelta(days=30))

import re
print(re.findall(r"\d+", "a1b22c333"))
```

```quiz
Q: Why use `with open(...)`?
A: It makes reading faster
A*: It closes the file automatically, even on errors
A: It is required for text files
A: It creates the file
E: Context managers guarantee cleanup.
---
Q: What does if __name__ == "__main__" do?
A: Runs tests
A*: Runs code only when the file is executed directly, not imported
A: Declares main
A: Imports the module
E: It keeps import side effects out of reusable modules.
---
Q: Which module gives you deque and Counter?
A: itertools
A: functools
A*: collections
A: heapq
E: collections holds specialised container types.
```
