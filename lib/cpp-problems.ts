import type { Level } from './types'

export interface CppProblem {
  slug: string
  title: string
  level: Level
  topic: string
  task: string
  starter: string
  tests: { input: string; output: string }[]
  hints: string[]
  solution: string
}

export const CPP_STARTER = `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    // Read input from cin and print result to cout
    return 0;
}
`

export const CPP_PROBLEMS: CppProblem[] = [
  {
    slug: 'sum',
    title: 'Sum two numbers',
    level: 'beginner',
    topic: 'Basics & I/O',
    task: 'Read two integers from cin and print their sum.',
    starter: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    // Print the sum
    return 0;
}
`,
    tests: [
      { input: '2 3', output: '5' },
      { input: '-4 4', output: '0' },
      { input: '100 -25', output: '75' },
    ],
    hints: ['Use `cin >> a >> b;` to read both integers.', 'Print `a + b` with `cout << a + b;`.'],
    solution: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b;
    return 0;
}
`,
  },
  {
    slug: 'even-odd',
    title: 'Even or odd',
    level: 'beginner',
    topic: 'Conditionals',
    task: 'Read an integer and print `even` if it is divisible by 2, otherwise `odd`.',
    starter: CPP_STARTER,
    tests: [
      { input: '4', output: 'even' },
      { input: '-3', output: 'odd' },
      { input: '0', output: 'even' },
    ],
    hints: ['Use the modulo operator `%`.', 'In C++, `-3 % 2` is `-1` (non-zero), so check `n % 2 == 0`.'],
    solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    cout << (n % 2 == 0 ? "even" : "odd");
    return 0;
}
`,
  },
  {
    slug: 'factorial',
    title: 'Factorial',
    level: 'beginner',
    topic: 'Loops',
    task: 'Read a non-negative integer n (0 <= n <= 20) and print n!. Note: use `long long` so 20! does not overflow.',
    starter: CPP_STARTER,
    tests: [
      { input: '0', output: '1' },
      { input: '5', output: '120' },
      { input: '12', output: '479001600' },
    ],
    hints: ['Start with `long long ans = 1;`.', 'Multiply `ans` by every integer from `2` to `n`.'],
    solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long ans = 1;
    for (int i = 2; i <= n; i++) ans *= i;
    cout << ans;
    return 0;
}
`,
  },
  {
    slug: 'reverse',
    title: 'Reverse a word',
    level: 'beginner',
    topic: 'Strings',
    task: 'Read one word and print it reversed.',
    starter: CPP_STARTER,
    tests: [
      { input: 'code', output: 'edoc' },
      { input: 'a', output: 'a' },
      { input: 'forge', output: 'egrof' },
    ],
    hints: ['Include `<algorithm>` and call `reverse(s.begin(), s.end());`.'],
    solution: `#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    reverse(s.begin(), s.end());
    cout << s;
    return 0;
}
`,
  },
  {
    slug: 'largest',
    title: 'Largest value',
    level: 'beginner',
    topic: 'Vectors',
    task: 'Read n, then n integers. Print the largest integer.',
    starter: CPP_STARTER,
    tests: [
      { input: '3 1 9 4', output: '9' },
      { input: '2 -5 -2', output: '-2' },
      { input: '1 42', output: '42' },
    ],
    hints: ['Do not initialize `best` to `0` — all inputs might be negative!', 'Initialize `best` with the first number read.'],
    solution: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n, x, best;
    cin >> n >> best;
    for (int i = 1; i < n; i++) {
        cin >> x;
        best = max(best, x);
    }
    cout << best;
    return 0;
}
`,
  },
  {
    slug: 'count-distinct',
    title: 'Count distinct numbers',
    level: 'intermediate',
    topic: 'Sets & Hashing',
    task: 'Read n, then n integers. Print how many distinct integers appear.',
    starter: CPP_STARTER,
    tests: [
      { input: '5 1 2 2 3 1', output: '3' },
      { input: '4 7 7 7 7', output: '1' },
      { input: '3 -1 0 1', output: '3' },
    ],
    hints: ['Insert each value into an `unordered_set<int>`.', 'Print `seen.size()` at the end.'],
    solution: `#include <iostream>
#include <unordered_set>
using namespace std;

int main() {
    int n, x;
    cin >> n;
    unordered_set<int> seen;
    for (int i = 0; i < n; i++) {
        cin >> x;
        seen.insert(x);
    }
    cout << seen.size();
    return 0;
}
`,
  },
  {
    slug: 'valid-palindrome',
    title: 'Valid palindrome',
    level: 'intermediate',
    topic: 'Two Pointers',
    task: 'Read one lowercase word and print `yes` if it is a palindrome, otherwise `no`.',
    starter: CPP_STARTER,
    tests: [
      { input: 'racecar', output: 'yes' },
      { input: 'hello', output: 'no' },
      { input: 'level', output: 'yes' },
    ],
    hints: ['Place pointer `l = 0` and `r = s.size() - 1`.', 'Move inward while `l < r`; if `s[l] != s[r]`, print `no`.'],
    solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    int l = 0, r = static_cast<int>(s.size()) - 1;
    bool ok = true;
    while (l < r) {
        if (s[l++] != s[r--]) {
            ok = false;
            break;
        }
    }
    cout << (ok ? "yes" : "no");
    return 0;
}
`,
  },
  {
    slug: 'balanced-brackets',
    title: 'Balanced brackets',
    level: 'intermediate',
    topic: 'Stacks',
    task: 'Read a string containing only `()[]{}` and print `valid` if brackets match properly, else `invalid`.',
    starter: CPP_STARTER,
    tests: [
      { input: '()[]{}', output: 'valid' },
      { input: '([)]', output: 'invalid' },
      { input: '{[()]}', output: 'valid' },
      { input: '(((', output: 'invalid' },
    ],
    hints: ['Push opening brackets onto a `stack<char>`.', 'On a closing bracket, verify the stack is non-empty and its top matches.'],
    solution: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) { cout << "invalid"; return 0; }
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {
                cout << "invalid";
                return 0;
            }
        }
    }
    cout << (st.empty() ? "valid" : "invalid");
    return 0;
}
`,
  },
  {
    slug: 'binary-search-index',
    title: 'Binary search index',
    level: 'intermediate',
    topic: 'Binary Search',
    task: 'Read n and target, then n sorted integers. Print the 0-based index of target, or -1 if missing.',
    starter: CPP_STARTER,
    tests: [
      { input: '5 7 1 3 5 7 9', output: '3' },
      { input: '4 6 2 4 8 10', output: '-1' },
      { input: '1 5 5', output: '0' },
    ],
    hints: ['Use `lo = 0, hi = n - 1` and `mid = lo + (hi - lo) / 2`.', 'If `v[mid] < target`, move `lo = mid + 1`; else `hi = mid - 1`.'],
    solution: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (v[mid] == target) { cout << mid; return 0; }
        if (v[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    cout << -1;
    return 0;
}
`,
  },
  {
    slug: 'two-sum-cpp',
    title: 'Two Sum (indices)',
    level: 'intermediate',
    topic: 'Hashing',
    task: 'Read n and target, then n integers. Print the two 0-based indices (smaller first, space-separated) whose values sum to target.',
    starter: CPP_STARTER,
    tests: [
      { input: '4 9 2 7 11 15', output: '0 1' },
      { input: '3 6 3 2 4', output: '1 2' },
      { input: '2 6 3 3', output: '0 1' },
    ],
    hints: ['Store `{value: index}` inside an `unordered_map<int, int>`.', 'Before inserting `v[i]`, check if `target - v[i]` is already in the map.'],
    solution: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    unordered_map<int, int> seen;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        auto it = seen.find(target - x);
        if (it != seen.end()) {
            cout << it->second << " " << i;
            return 0;
        }
        seen[x] = i;
    }
    return 0;
}
`,
  },
  {
    slug: 'max-subarray-cpp',
    title: 'Maximum subarray sum',
    level: 'advanced',
    topic: 'Dynamic Programming',
    task: 'Read n, then n integers (may be negative). Print the largest sum of any non-empty contiguous subarray (Kadane\'s algorithm).',
    starter: CPP_STARTER,
    tests: [
      { input: '9 -2 1 -3 4 -1 2 1 -5 4', output: '6' },
      { input: '3 -5 -1 -8', output: '-1' },
      { input: '5 1 2 3 4 5', output: '15' },
    ],
    hints: ['Track `curr = max(x, curr + x)` at each step.', 'Update `best = max(best, curr)`.'],
    solution: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long x;
    cin >> x;
    long long curr = x, best = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        curr = max(x, curr + x);
        best = max(best, curr);
    }
    cout << best;
    return 0;
}
`,
  },
  {
    slug: 'climbing-stairs-cpp',
    title: 'Climbing stairs',
    level: 'advanced',
    topic: 'Dynamic Programming',
    task: 'Read n (1 <= n <= 50). You can climb 1 or 2 steps at a time. Print how many distinct ways reach step n.',
    starter: CPP_STARTER,
    tests: [
      { input: '1', output: '1' },
      { input: '5', output: '8' },
      { input: '10', output: '89' },
      { input: '40', output: '165580141' },
    ],
    hints: ['`ways(n) = ways(n-1) + ways(n-2)` with `ways(1) = 1, ways(2) = 2`.', 'Use `long long` and keep only the last two values for O(1) space.'],
    solution: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n <= 2) { cout << n; return 0; }
    long long a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        long long c = a + b;
        a = b;
        b = c;
    }
    cout << b;
    return 0;
}
`,
  },
  {
    slug: 'merge-sorted-cpp',
    title: 'Merge two sorted arrays',
    level: 'beginner',
    topic: 'Two Pointers',
    task: 'Read n and m, then n sorted integers and m sorted integers. Print the merged sorted sequence space-separated.',
    starter: CPP_STARTER,
    tests: [
      { input: '3 3 1 3 5 2 4 6', output: '1 2 3 4 5 6' },
      { input: '2 2 1 2 2 3', output: '1 2 2 3' },
      { input: '0 2 5 9', output: '5 9' },
    ],
    hints: ['Keep indices `i = 0` and `j = 0` into the two vectors.', 'Always print the smaller element and advance its index.'],
    solution: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    int i = 0, j = 0;
    bool first = true;
    auto emit = [&](int x) { if (!first) cout << " "; first = false; cout << x; };
    while (i < n && j < m) emit(a[i] <= b[j] ? a[i++] : b[j++]);
    while (i < n) emit(a[i++]);
    while (j < m) emit(b[j++]);
    return 0;
}
`,
  },
  {
    slug: 'sliding-window-max-sum',
    title: 'Max window sum of size k',
    level: 'intermediate',
    topic: 'Sliding Window',
    task: 'Read n and k, then n integers. Print the maximum sum of any contiguous subarray of length k.',
    starter: CPP_STARTER,
    tests: [
      { input: '6 3 2 1 5 1 3 2', output: '9' },
      { input: '5 2 4 2 1 7 8', output: '15' },
      { input: '3 3 -1 -2 -3', output: '-6' },
    ],
    hints: ['Compute the sum of the first `k` elements first.', 'Slide right: add `v[i]` and subtract `v[i - k]`.'],
    solution: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    long long sum = 0;
    for (int i = 0; i < k; i++) sum += v[i];
    long long best = sum;
    for (int i = k; i < n; i++) {
        sum += v[i] - v[i - k];
        best = max(best, sum);
    }
    cout << best;
    return 0;
}
`,
  },
  {
    slug: 'count-components-cpp',
    title: 'Connected components',
    level: 'advanced',
    topic: 'Union-Find / Graphs',
    task: 'Read n (nodes 0..n-1) and m (undirected edges), then m pairs (u v). Print the number of connected components.',
    starter: CPP_STARTER,
    tests: [
      { input: '5 3 0 1 1 2 3 4', output: '2' },
      { input: '4 0', output: '4' },
      { input: '4 3 0 1 1 2 2 3', output: '1' },
    ],
    hints: ['Use a Disjoint Set Union (Union-Find) starting with `components = n`.', 'Decrement `components` each time `unite(u, v)` merges two different roots.'],
    solution: `#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

struct DSU {
    vector<int> p;
    int comps;
    explicit DSU(int n) : p(n), comps(n) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    void unite(int a, int b) {
        a = find(a); b = find(b);
        if (a != b) { p[b] = a; comps--; }
    }
};

int main() {
    int n, m;
    cin >> n >> m;
    DSU dsu(n);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        dsu.unite(u, v);
    }
    cout << dsu.comps;
    return 0;
}
`,
  },
  {
    slug: 'lis-cpp',
    title: 'Longest increasing subsequence',
    level: 'advanced',
    topic: 'Dynamic Programming',
    task: 'Read n, then n integers. Print the length of the longest strictly increasing subsequence.',
    starter: CPP_STARTER,
    tests: [
      { input: '8 10 9 2 5 3 7 101 18', output: '4' },
      { input: '4 7 7 7 7', output: '1' },
      { input: '6 0 1 0 3 2 3', output: '4' },
    ],
    hints: ['Maintain a `tails` vector and use `lower_bound` for O(n log n)!'],
    solution: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> tails;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size();
    return 0;
}
`,
  },
]
