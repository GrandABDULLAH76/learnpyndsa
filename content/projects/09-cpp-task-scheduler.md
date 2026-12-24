---
title: Priority Task Scheduler
language: cpp
level: advanced
summary: Implement a min-heap scheduler using std::priority_queue and custom comparators to run urgent jobs first.
skills: priority_queue, structs, comparators, heaps
---
## Milestones

1. Define a `Task` struct with `name`, `priority` (lower = more urgent), and `duration`
2. Configure a min-heap `priority_queue<Task, vector<Task>, Compare>`
3. Pop and execute tasks in priority order while tracking total elapsed minutes
4. Stretch: add a `tie-breaker` so equal-priority tasks run shortest-duration first

```starter
#include <iostream>
#include <queue>
#include <string>
#include <vector>
using namespace std;

struct Task {
    string name;
    int priority; // 1 = highest urgency
    int minutes;
};

struct ByUrgency {
    bool operator()(const Task& a, const Task& b) const {
        if (a.priority != b.priority) return a.priority > b.priority;
        return a.minutes > b.minutes;
    }
};

int main() {
    priority_queue<Task, vector<Task>, ByUrgency> pq;
    pq.push({"Write docs", 3, 25});
    pq.push({"Fix crash bug", 1, 15});
    pq.push({"Run tests", 2, 10});
    pq.push({"Deploy patch", 1, 5});

    int elapsed = 0;
    while (!pq.empty()) {
        Task t = pq.top();
        pq.pop();
        elapsed += t.minutes;
        cout << "[P" << t.priority << "] " << t.name
             << " (" << t.minutes << "m) -> done at t=" << elapsed << "m\\n";
    }
    return 0;
}
```
