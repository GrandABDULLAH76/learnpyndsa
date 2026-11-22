---
title: Concurrency and asyncio
level: advanced
module: Professional Python
summary: Do many I/O-bound things at once with async/await.
minutes: 12
practice: fibonacci-sequence
---

## Three models

| Model | Best for | Notes |
| --- | --- | --- |
| `asyncio` | Many network or I/O waits | One thread, cooperative |
| `threading` | Blocking I/O libraries | The GIL limits CPU parallelism |
| `multiprocessing` | CPU-heavy work | Separate processes |

## async and await

An `async def` function is a **coroutine**. `await` pauses it while something slow happens, letting other coroutines run.

```python
import asyncio

async def fetch(name, delay):
    print(f"start {name}")
    await asyncio.sleep(delay)
    print(f"done {name}")
    return name.upper()

async def main():
    results = await asyncio.gather(
        fetch("a", 1), fetch("b", 0.5), fetch("c", 0.2)
    )
    print(results)

await main()
```

All three run concurrently, so the total time is about 1 second, not 1.7. (In a normal script you would call `asyncio.run(main())` instead of using top-level `await`.)

## Tasks and timeouts

```python
import asyncio

async def slow():
    await asyncio.sleep(5)

async def main():
    try:
        await asyncio.wait_for(slow(), timeout=0.3)
    except asyncio.TimeoutError:
        print("timed out")

await main()
```

## Producer and consumer

```python
import asyncio

async def producer(q):
    for i in range(4):
        await q.put(i)
        await asyncio.sleep(0.05)
    await q.put(None)

async def consumer(q):
    while (item := await q.get()) is not None:
        print("got", item)

async def main():
    q = asyncio.Queue()
    await asyncio.gather(producer(q), consumer(q))

await main()
```

## Rules of thumb

- Never call blocking code like `time.sleep` inside a coroutine; use `await asyncio.sleep`.
- `async` helps with waiting, not computing. For CPU-bound work use processes.

```quiz
Q: What does await do?
A: Blocks the whole program
A*: Pauses this coroutine so others can run until the result is ready
A: Creates a thread
A: Runs code in parallel on all cores
E: Concurrency in asyncio is cooperative.
---
Q: What does asyncio.gather do?
A: Collects garbage
A*: Runs awaitables concurrently and returns their results in order
A: Cancels tasks
A: Sorts results
E: The result list matches the input order.
---
Q: Which workload benefits most from asyncio?
A: Matrix multiplication
A*: Thousands of simultaneous network requests
A: Sorting a big list
A: Image processing
E: Async shines when you spend most of the time waiting.
```
