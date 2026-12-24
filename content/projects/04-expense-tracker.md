---
title: Personal Expense Tracker
level: intermediate
summary: Record expenses by category, summarize monthly spending, and save reports as JSON.
skills: classes, dictionaries, json, exceptions
---
## Milestones

1. Model each expense with a dataclass (`amount`, `category`, `note`)
2. Store expenses in a tracker class with `add()`, `total()`, and `by_category()`
3. Reject negative or zero amounts with clear `ValueError` messages
4. Export and reload the ledger using Python's `json` module
5. Stretch: add a monthly budget limit and print a warning when exceeded

```starter
from dataclasses import dataclass, asdict
import json

@dataclass
class Expense:
    amount: float
    category: str
    note: str = ""

class ExpenseTracker:
    def __init__(self):
        self.items = []

    def add(self, amount, category, note=""):
        if amount <= 0:
            raise ValueError("Amount must be positive")
        self.items.append(Expense(amount, category.lower(), note))

    def by_category(self):
        totals = {}
        for item in self.items:
            totals[item.category] = totals.get(item.category, 0) + item.amount
        return totals

tracker = ExpenseTracker()
tracker.add(12.50, "Food", "Lunch")
tracker.add(4.00, "Transport", "Bus")
tracker.add(8.25, "Food", "Coffee & snack")
print("By category:", tracker.by_category())
print("JSON:", json.dumps([asdict(x) for x in tracker.items], indent=2))
```
