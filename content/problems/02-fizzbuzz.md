---
title: FizzBuzz
track: python
level: beginner
topic: Loops
fn: fizzbuzz
lesson: conditionals
---
Return a list for 1 to `n`: "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both, else the number.

```starter
def fizzbuzz(n):
    pass
```

```solution
def fizzbuzz(n):
    return ["FizzBuzz" if i%15==0 else "Fizz" if i%3==0 else "Buzz" if i%5==0 else i for i in range(1,n+1)]
```

```tests
3 => [1,2,"Fizz"]
5 => [1,2,"Fizz",4,"Buzz"]
0 => []
```

```hints
- Check 15 first.
```
