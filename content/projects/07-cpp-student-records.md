---
title: Student Records Manager
language: cpp
level: beginner
summary: Store students with structs and vectors, rank them by GPA, and compute class stats.
skills: structs, vector, sort, lambdas
---
## Milestones

1. Define a `Student` struct holding `name`, `id`, and `gpa`
2. Store records inside a `vector<Student>`
3. Sort students from highest GPA to lowest using `std::sort` and a lambda
4. Compute average GPA and print the top performer
5. Stretch: support filtering students above a target GPA read from `cin`

```starter
#include <algorithm>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student {
    int id;
    string name;
    double gpa;
};

int main() {
    vector<Student> roster = {
        {101, "Ali", 3.4},
        {102, "Sara", 3.9},
        {103, "Bilal", 3.1},
        {104, "Zara", 3.7},
    };

    sort(roster.begin(), roster.end(), [](const Student& a, const Student& b) {
        return a.gpa > b.gpa;
    });

    double sum = 0.0;
    cout << fixed << setprecision(2);
    for (const auto& s : roster) {
        cout << "#" << s.id << " " << s.name << " - GPA " << s.gpa << "\\n";
        sum += s.gpa;
    }
    cout << "Class average: " << (sum / roster.size()) << "\\n";
    cout << "Top student: " << roster.front().name << "\\n";
    return 0;
}
```
