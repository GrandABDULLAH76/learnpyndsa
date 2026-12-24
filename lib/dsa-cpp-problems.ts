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
  'move-zeroes': {
    slug: 'move-zeroes',
    title: 'Move Zeroes',
    level: 'beginner',
    topic: 'Two Pointers',
    task: 'Read n, then n integers. Move all 0s to the end while keeping the order of non-zero elements, and print space-separated.',
    starter: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int& x : nums) cin >> x;
    return 0;
}
`,
    tests: [
      { input: '5 0 1 0 3 12', output: '1 3 12 0 0' },
      { input: '1 0', output: '0' },
    ],
    hints: ['Keep a `write` pointer starting at 0 and swap every non-zero element to `nums[write++]`.'],
    solution: `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int& x : nums) cin >> x;
    int write = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] != 0) swap(nums[write++], nums[i]);
    }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << nums[i];
    return 0;
}
`,
  },
  'longest-substring': {
    slug: 'longest-substring',
    title: 'Longest Substring Without Repeating Characters',
    level: 'intermediate',
    topic: 'Sliding Window',
    task: 'Read a single string s (without spaces). Print the length of the longest substring without duplicate characters.',
    starter: `#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    string s;
    cin >> s;
    return 0;
}
`,
    tests: [
      { input: 'abcabcbb', output: '3' },
      { input: 'bbbbb', output: '1' },
      { input: 'pwwkew', output: '3' },
    ],
    hints: ['Use `unordered_map<char, int> lastSeen` and jump `left = max(left, lastSeen[ch] + 1)`.'],
    solution: `#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    string s;
    cin >> s;
    unordered_map<char, int> seen;
    int left = 0, best = 0;
    for (int right = 0; right < static_cast<int>(s.size()); right++) {
        char c = s[right];
        if (seen.contains(c) && seen[c] >= left) left = seen[c] + 1;
        seen[c] = right;
        best = max(best, right - left + 1);
    }
    cout << best;
    return 0;
}
`,
  },
  'merge-intervals': {
    slug: 'merge-intervals',
    title: 'Merge Overlapping Intervals',
    level: 'intermediate',
    topic: 'Sorting & Intervals',
    task: 'Read n, then n pairs (start end). Print merged sorted intervals as `start-end` space-separated.',
    starter: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> iv(n);
    for (auto& [s, e] : iv) cin >> s >> e;
    return 0;
}
`,
    tests: [
      { input: '4 1 3 2 6 8 10 15 18', output: '1-6 8-10 15-18' },
      { input: '2 1 4 4 5', output: '1-5' },
    ],
    hints: ['Sort `iv` by start time, then merge when `s <= merged.back().second`.'],
    solution: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> iv(n), merged;
    for (auto& [s, e] : iv) cin >> s >> e;
    sort(iv.begin(), iv.end());
    for (auto [s, e] : iv) {
        if (merged.empty() || s > merged.back().second) merged.push_back({s, e});
        else merged.back().second = max(merged.back().second, e);
    }
    for (size_t i = 0; i < merged.size(); i++) {
        cout << (i ? " " : "") << merged[i].first << "-" << merged[i].second;
    }
    return 0;
}
`,
  },
  'product-except-self': {
    slug: 'product-except-self',
    title: 'Product of Array Except Self',
    level: 'intermediate',
    topic: 'Prefix & Suffix',
    task: 'Read n, then n integers. Print the product-except-self array space-separated without using division.',
    starter: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int& x : nums) cin >> x;
    return 0;
}
`,
    tests: [
      { input: '4 1 2 3 4', output: '24 12 8 6' },
      { input: '5 -1 1 0 -3 3', output: '0 0 9 0 0' },
    ],
    hints: ['Do a left-to-right prefix product pass, then a right-to-left suffix product pass.'],
    solution: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> nums(n), ans(n, 1);
    for (int& x : nums) cin >> x;
    int prefix = 1;
    for (int i = 0; i < n; i++) { ans[i] = prefix; prefix *= nums[i]; }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) { ans[i] *= suffix; suffix *= nums[i]; }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << ans[i];
    return 0;
}
`,
  },
  'house-robber': {
    slug: 'house-robber',
    title: 'House Robber',
    level: 'advanced',
    topic: 'Dynamic Programming',
    task: 'Read n, then n non-negative integers. Print the maximum sum without taking two adjacent elements.',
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
      { input: '4 1 2 3 1', output: '4' },
      { input: '5 2 7 9 3 1', output: '12' },
    ],
    hints: ['Track `prev2` and `prev1`: at each house `x`, `next = max(prev1, prev2 + x)`.'],
    solution: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        int cur = max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    cout << prev1;
    return 0;
}
`,
  },
  'merge-sorted-arrays': {
    slug: 'merge-sorted-arrays',
    title: 'Merge Two Sorted Lists',
    level: 'beginner',
    topic: 'Two Pointers',
    task: 'Read n and m, then n sorted integers and m sorted integers. Print the merged sorted sequence space-separated.',
    starter: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    return 0;
}
`,
    tests: [
      { input: '3 3 1 3 5 2 4 6', output: '1 2 3 4 5 6' },
      { input: '0 2 1 2', output: '1 2' },
    ],
    hints: ['Use two indices `i = 0, j = 0` and emit the smaller element at each step.'],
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
  'daily-temperatures': {
    slug: 'daily-temperatures',
    title: 'Daily Temperatures',
    level: 'intermediate',
    topic: 'Monotonic Stack',
    task: 'Read n, then n daily temperatures. Print how many days until a warmer day for each index (0 if none), space-separated.',
    starter: `#include <iostream>
#include <stack>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    return 0;
}
`,
    tests: [
      { input: '8 73 74 75 71 69 72 76 73', output: '1 1 4 2 1 1 0 0' },
      { input: '4 30 40 50 60', output: '1 1 1 0' },
    ],
    hints: ['Keep a `stack<int>` of indices with decreasing temperatures; pop when `t[st.top()] < t[i]`.'],
    solution: `#include <iostream>
#include <stack>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> t(n), ans(n, 0);
    for (int& x : t) cin >> x;
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && t[st.top()] < t[i]) {
            ans[st.top()] = i - st.top();
            st.pop();
        }
        st.push(i);
    }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << ans[i];
    return 0;
}
`,
  },
  'search-rotated-array': {
    slug: 'search-rotated-array',
    title: 'Search in Rotated Sorted Array',
    level: 'advanced',
    topic: 'Binary Search',
    task: 'Read n and target, then n rotated sorted integers. Print the 0-based index of target or -1.',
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
      { input: '7 0 4 5 6 7 0 1 2', output: '4' },
      { input: '7 3 4 5 6 7 0 1 2', output: '-1' },
    ],
    hints: ['At every `mid`, either `lo..mid` or `mid..hi` is sorted. Check whether `target` falls inside that sorted half.'],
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
        if (nums[lo] <= nums[mid]) {
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    cout << -1;
    return 0;
}
`,
  },
  'longest-increasing-subsequence': {
    slug: 'longest-increasing-subsequence',
    title: 'Longest Increasing Subsequence',
    level: 'advanced',
    topic: 'Dynamic Programming',
    task: 'Read n, then n integers. Print the length of the longest strictly increasing subsequence.',
    starter: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    return 0;
}
`,
    tests: [
      { input: '8 10 9 2 5 3 7 101 18', output: '4' },
      { input: '4 7 7 7 7', output: '1' },
    ],
    hints: ['Maintain `tails` and use `lower_bound(tails.begin(), tails.end(), x)` for O(n log n)!'],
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
}
