// Keys match stripped lesson slugs returned by slugFromFile() in lib/content.ts
export const CPP_EXAMPLES: Record<string, string> = {
    'big-o-notation': `#include <iostream>
using namespace std;

int main() {
    int n = 1024;
    int steps = 0;
    for (int i = 1; i < n; i *= 2) {
        steps++;
    }
    cout << "O(log n) steps for n=" << n << ": " << steps << "\\n";
    return 0;
}
`,
    'arrays-and-strings': `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string s = "hello";
    reverse(s.begin(), s.end());

    vector<int> v = {1, 2, 3};
    v.push_back(4);

    cout << "Reversed: " << s << "\\n";
    cout << "Vector size: " << v.size() << ", last: " << v.back() << "\\n";
    return 0;
}
`,
    'hash-maps-and-sets': `#include <iostream>
#include <string>
#include <unordered_map>
#include <unordered_set>
using namespace std;

int main() {
    unordered_map<char, int> freq;
    for (char ch : string("banana")) {
        freq[ch]++;
    }

    unordered_set<int> seen = {1, 2, 2, 3};
    cout << "Count of 'a': " << freq['a'] << "\\n";
    cout << "Unique items: " << seen.size() << "\\n";
    return 0;
}
`,
    'stacks-and-queues': `#include <iostream>
#include <queue>
#include <stack>
using namespace std;

int main() {
    stack<int> st;
    queue<int> q;
    for (int i = 1; i <= 3; i++) {
        st.push(i);
        q.push(i);
    }
    cout << "Stack top (LIFO): " << st.top() << "\\n";
    cout << "Queue front (FIFO): " << q.front() << "\\n";
    return 0;
}
`,
    'two-pointers': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 3, 4, 6, 9};
    int target = 10;
    int left = 0, right = static_cast<int>(nums.size()) - 1;

    while (left < right) {
        int sum = nums[left] + nums[right];
        if (sum == target) {
            cout << "Found indices: " << left << " and " << right << "\\n";
            break;
        }
        if (sum < target) left++;
        else right--;
    }
    return 0;
}
`,
    'sliding-window': `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {2, 1, 5, 1, 3, 2};
    int k = 3, window = 0, best = 0;

    for (int i = 0; i < static_cast<int>(nums.size()); i++) {
        window += nums[i];
        if (i >= k) window -= nums[i - k];
        if (i >= k - 1) best = max(best, window);
    }
    cout << "Max sum of size " << k << ": " << best << "\\n";
    return 0;
}
`,
    'binary-search': `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 3, 5, 7, 9, 11};
    int target = 7;
    int lo = 0, hi = static_cast<int>(nums.size()) - 1;

    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) {
            cout << "Found " << target << " at index " << mid << "\\n";
            break;
        }
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }

    auto it = lower_bound(nums.begin(), nums.end(), target);
    cout << "STL lower_bound index: " << (it - nums.begin()) << "\\n";
    return 0;
}
`,
    'recursion': `#include <iostream>
using namespace std;

long long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    cout << "5! = " << factorial(5) << "\\n";
    return 0;
}
`,
    'sorting-algorithms': `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {5, 2, 4, 1, 3};
    // Insertion sort
    for (int i = 1; i < static_cast<int>(v.size()); i++) {
        for (int j = i; j > 0 && v[j] < v[j - 1]; j--) {
            swap(v[j], v[j - 1]);
        }
    }
    for (int x : v) cout << x << " ";
    cout << "\\n";
    return 0;
}
`,
    'linked-lists': `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
};

int main() {
    Node c{3, nullptr};
    Node b{2, &c};
    Node a{1, &b};

    for (Node* curr = &a; curr != nullptr; curr = curr->next) {
        cout << curr->val << (curr->next ? " -> " : "\\n");
    }
    return 0;
}
`,
    'trees-and-traversals': `#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
};

void inorder(TreeNode* node) {
    if (!node) return;
    inorder(node->left);
    cout << node->val << " ";
    inorder(node->right);
}

int main() {
    TreeNode left{1, nullptr, nullptr};
    TreeNode right{3, nullptr, nullptr};
    TreeNode root{2, &left, &right};

    cout << "Inorder: ";
    inorder(&root);
    cout << "\\n";
    return 0;
}
`,
    'binary-search-trees': `#include <iostream>
#include <set>
using namespace std;

int main() {
    // std::set is typically implemented as a self-balancing BST
    set<int> bst = {8, 3, 10, 1, 6, 14};
    cout << "Smallest: " << *bst.begin() << "\\n";
    auto next = bst.upper_bound(6);
    if (next != bst.end()) cout << "Next after 6: " << *next << "\\n";
    return 0;
}
`,
    'heaps-and-priority-queues': `#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : {5, 1, 4, 2}) minHeap.push(x);

    cout << "Min-heap order: ";
    while (!minHeap.empty()) {
        cout << minHeap.top() << " ";
        minHeap.pop();
    }
    cout << "\\n";
    return 0;
}
`,
    'graphs-bfs-dfs': `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> graph = {{1, 2}, {3}, {3}, {}};
    vector<bool> visited(graph.size(), false);
    queue<int> q;

    q.push(0);
    visited[0] = true;

    cout << "BFS order: ";
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        cout << u << " ";
        for (int v : graph[u]) {
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
        }
    }
    cout << "\\n";
    return 0;
}
`,
    'graph-algorithms': `#include <iostream>
#include <limits>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

int main() {
    // Dijkstra: adjacency list of {neighbor, weight}
    const int INF = numeric_limits<int>::max() / 2;
    vector<vector<pair<int, int>>> g = {{{1, 4}, {2, 1}}, {}, {{1, 2}}};
    vector<int> dist(g.size(), INF);
    dist[0] = 0;

    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
    pq.push({0, 0});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : g[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    cout << "Shortest distance 0 -> 1: " << dist[1] << "\\n";
    return 0;
}
`,
    'dynamic-programming': `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Coin change: fewest coins from {1, 3, 4} to make amount 6
    int amount = 6;
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;

    for (int a = 1; a <= amount; a++) {
        for (int c : {1, 3, 4}) {
            if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1);
        }
    }
    cout << "Min coins for " << amount << ": " << dp[amount] << "\\n";
    return 0;
}
`,
  'tries': `#include <iostream>
#include <memory>
#include <string>
#include <unordered_map>
using namespace std;

struct TrieNode {
    unordered_map<char, unique_ptr<TrieNode>> children;
    bool isEnd = false;
};

int main() {
    auto root = make_unique<TrieNode>();
    for (const string& w : {"cat", "car", "card"}) {
        TrieNode* cur = root.get();
        for (char c : w) {
            if (!cur->children.contains(c)) cur->children[c] = make_unique<TrieNode>();
            cur = cur->children[c].get();
        }
        cur->isEnd = true;
    }
    auto search = [&](const string& w) {
        TrieNode* cur = root.get();
        for (char c : w) {
            if (!cur->children.contains(c)) return false;
            cur = cur->children[c].get();
        }
        return cur->isEnd;
    };
    cout << "car: " << search("car") << ", ca: " << search("ca") << "\\n";
    return 0;
}
`,
  'union-find': `#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
using namespace std;

struct DSU {
    vector<int> parent, rank;
    int components;
    explicit DSU(int n) : parent(n), rank(n, 0), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (rank[a] < rank[b]) swap(a, b);
        parent[b] = a;
        if (rank[a] == rank[b]) rank[a]++;
        components--;
        return true;
    }
};

int main() {
    DSU dsu(5);
    dsu.unite(0, 1);
    dsu.unite(1, 2);
    dsu.unite(3, 4);
    cout << "Components: " << dsu.components << "\\n";
    return 0;
}
`,
  'backtracking': `#include <iostream>
#include <vector>
using namespace std;

void subsets(const vector<int>& nums, int start, vector<int>& path) {
    cout << "[";
    for (size_t i = 0; i < path.size(); i++) cout << path[i] << (i + 1 < path.size() ? "," : "");
    cout << "] ";
    for (int i = start; i < static_cast<int>(nums.size()); i++) {
        path.push_back(nums[i]);
        subsets(nums, i + 1, path);
        path.pop_back();
    }
}

int main() {
    vector<int> nums = {1, 2, 3}, path;
    subsets(nums, 0, path);
    cout << "\\n";
    return 0;
}
`,
  'greedy-algorithms': `#include <algorithm>
#include <iostream>
#include <limits>
#include <utility>
#include <vector>
using namespace std;

int main() {
    vector<pair<int, int>> meetings = {{1, 4}, {2, 3}, {3, 5}, {0, 6}, {5, 7}};
    sort(meetings.begin(), meetings.end(), [](auto a, auto b) { return a.second < b.second; });
    int count = 0, lastEnd = numeric_limits<int>::min();
    for (auto [s, e] : meetings) {
        if (s >= lastEnd) {
            count++;
            lastEnd = e;
        }
    }
    cout << "Max non-overlapping meetings: " << count << "\\n";
    return 0;
}
`,
  'bit-manipulation': `#include <bit>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {4, 1, 2, 1, 2};
    int single = 0;
    for (int x : nums) single ^= x;
    cout << "Single number: " << single << "\\n";
    cout << "popcount(29): " << popcount(29u) << "\\n";
    cout << "16 power of 2? " << has_single_bit(16u) << "\\n";
    return 0;
}
`,
  'prefix-sums': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 1, 4, 2, 5, 2};
    vector<int> prefix(nums.size() + 1, 0);
    for (size_t i = 0; i < nums.size(); i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    int L = 1, R = 4;
    cout << "sum(" << L << ".." << R << ") = " << (prefix[R + 1] - prefix[L]) << "\\n";
    return 0;
}
`,
}
