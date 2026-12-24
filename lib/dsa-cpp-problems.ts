import type { CppProblem } from './cpp-problems'

export const DSA_CPP_VARIANTS: Record<string, CppProblem> = {
  'two-sum': {
    slug: 'two-sum',
    title: 'Two Sum',
    level: 'beginner',
    topic: 'Hashing',
    task: 'Read n and target, then n integers. Print the two 0-based indices (smaller first, space-separated) that add to target.',
    starter: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> nums(n);
    for (int& x : nums) cin >> x;
    // Print the two 0-based indices
    return 0;
}
`,
    tests: [
      { input: '4 9 2 7 11 15', output: '0 1' },
      { input: '3 6 3 2 4', output: '1 2' },
      { input: '2 6 3 3', output: '0 1' },
    ],
    hints: ['Store each seen value and its index in `unordered_map<int, int>`.', 'Check if `target - nums[i]` exists before inserting `nums[i]`.'],
    solution: `#include <iostream>
#include <unordered_map>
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
  'valid-anagram': {
    slug: 'valid-anagram',
    title: 'Valid Anagram',
    level: 'beginner',
    topic: 'Hashing',
    task: 'Read two lowercase words s and t. Print `true` if t is an anagram of s, otherwise `false`.',
    starter: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;
    // Print true or false
    return 0;
}
`,
    tests: [
      { input: 'anagram nagaram', output: 'true' },
      { input: 'rat car', output: 'false' },
      { input: 'listen silent', output: 'true' },
    ],
    hints: ['Count character frequencies in a `int freq[26] = {}` array.', 'Increment for `s` and decrement for `t`; all counts must be 0.'],
    solution: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;
    if (s.size() != t.size()) { cout << "false"; return 0; }
    int freq[26] = {};
    for (char c : s) freq[c - 'a']++;
    for (char c : t) freq[c - 'a']--;
    for (int c : freq) if (c != 0) { cout << "false"; return 0; }
    cout << "true";
    return 0;
}
`,
  },
  'contains-duplicate': {
    slug: 'contains-duplicate',
    title: 'Contains Duplicate',
    level: 'beginner',
    topic: 'Hashing',
    task: 'Read n, then n integers. Print `true` if any value appears at least twice, else `false`.',
    starter: `#include <iostream>
#include <unordered_set>
using namespace std;

int main() {
    int n;
    cin >> n;
    // Print true or false
    return 0;
}
`,
    tests: [
      { input: '4 1 2 3 1', output: 'true' },
      { input: '4 1 2 3 4', output: 'false' },
      { input: '3 5 5 5', output: 'true' },
    ],
    hints: ['Insert elements into an `unordered_set<int>` and check `seen.contains(x)`.'],
    solution: `#include <iostream>
#include <unordered_set>
using namespace std;

int main() {
    int n, x;
    cin >> n;
    unordered_set<int> seen;
    for (int i = 0; i < n; i++) {
        cin >> x;
        if (seen.contains(x)) { cout << "true"; return 0; }
        seen.insert(x);
    }
    cout << "false";
    return 0;
}
`,
  },
  'valid-parentheses': {
    slug: 'valid-parentheses',
    title: 'Valid Parentheses',
    level: 'beginner',
    topic: 'Stacks',
    task: 'Read a string of `()[]{}` and print `true` if valid, otherwise `false`.',
    starter: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Print true or false
    return 0;
}
`,
    tests: [
      { input: '()[]{}', output: 'true' },
      { input: '(]', output: 'false' },
      { input: '{[()]}', output: 'true' },
    ],
    hints: ['Push opening brackets onto `stack<char>` and match closing brackets against `st.top()`.'],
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
            if (st.empty()) { cout << "false"; return 0; }
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {
                cout << "false";
                return 0;
            }
        }
    }
    cout << (st.empty() ? "true" : "false");
    return 0;
}
`,
  },
  'binary-search': {
    slug: 'binary-search',
    title: 'Binary Search',
    level: 'beginner',
    topic: 'Binary Search',
    task: 'Read n and target, then n sorted integers. Print the 0-based index of target or -1.',
    starter: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> nums(n);
    for (int& x : nums) cin >> x;
    return 0;
}
`,
    tests: [
      { input: '6 9 -1 0 3 5 9 12', output: '4' },
      { input: '6 2 -1 0 3 5 9 12', output: '-1' },
    ],
    hints: ['Use `lo = 0, hi = n - 1` and `mid = lo + (hi - lo) / 2`.'],
    solution: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> nums(n);
    for (int& x : nums) cin >> x;
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) { cout << mid; return 0; }
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    cout << -1;
    return 0;
}
`,
  },
  'max-subarray': {
    slug: 'max-subarray',
    title: 'Maximum Subarray',
    level: 'intermediate',
    topic: 'Dynamic Programming',
    task: 'Read n, then n integers. Print the maximum contiguous subarray sum.',
    starter: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    return 0;
}
`,
    tests: [
      { input: '9 -2 1 -3 4 -1 2 1 -5 4', output: '6' },
      { input: '3 -5 -1 -8', output: '-1' },
    ],
    hints: ['Kadane’s algorithm: `curr = max(x, curr + x); best = max(best, curr);`.'],
    solution: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n;
    long long x;
    cin >> n >> x;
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
  'climbing-stairs': {
    slug: 'climbing-stairs',
    title: 'Climbing Stairs',
    level: 'intermediate',
    topic: 'Dynamic Programming',
    task: 'Read n (1 <= n <= 45). Print the number of distinct ways to climb to the top using 1 or 2 steps.',
    starter: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    return 0;
}
`,
    tests: [
      { input: '2', output: '2' },
      { input: '5', output: '8' },
      { input: '10', output: '89' },
    ],
    hints: ['Fibonacci recurrence: `ways(n) = ways(n-1) + ways(n-2)`.'],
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
  'buy-sell-stock': {
    slug: 'buy-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    level: 'beginner',
    topic: 'Arrays & Greedy',
    task: 'Read n, then n stock prices. Print the maximum profit from one buy and one later sell (or 0).',
    starter: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    return 0;
}
`,
    tests: [
      { input: '6 7 1 5 3 6 4', output: '5' },
      { input: '5 7 6 4 3 1', output: '0' },
    ],
    hints: ['Track `minPrice` seen so far and `best = max(best, price - minPrice)`.'],
    solution: `#include <algorithm>
#include <iostream>
#include <limits>
using namespace std;

int main() {
    int n;
    cin >> n;
    int minPrice = numeric_limits<int>::max(), best = 0;
    for (int i = 0; i < n; i++) {
        int p;
        cin >> p;
        minPrice = min(minPrice, p);
        best = max(best, p - minPrice);
    }
    cout << best;
    return 0;
}
`,
  },
  'coin-change': {
    slug: 'coin-change',
    title: 'Coin Change',
    level: 'advanced',
    topic: 'Dynamic Programming',
    task: 'Read k (number of coin types) and amount, then k coin values. Print fewest coins needed or -1.',
    starter: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int k, amount;
    cin >> k >> amount;
    vector<int> coins(k);
    for (int& c : coins) cin >> c;
    return 0;
}
`,
    tests: [
      { input: '3 11 1 2 5', output: '3' },
      { input: '1 3 2', output: '-1' },
      { input: '3 6 1 3 4', output: '2' },
    ],
    hints: ['Build `vector<int> dp(amount + 1, amount + 1)` with `dp[0] = 0`.'],
    solution: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int k, amount;
    cin >> k >> amount;
    vector<int> coins(k);
    for (int& c : coins) cin >> c;
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1);
    }
    cout << (dp[amount] <= amount ? dp[amount] : -1);
    return 0;
}
`,
  },
}
