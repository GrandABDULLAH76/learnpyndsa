import { CppEditor } from '@/components/cpp/cpp-editor'

export const metadata = { title: 'Learn C++' }

const BASICS = [
  {
    "title": "1. Hello and variables",
    "about": "Every program starts in main. Each variable has a type.",
    "code": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int age = 19;\n    cout << \"Hello! Age: \" << age << endl;\n}\n"
  },
  {
    "title": "2. Input and if",
    "about": "Read with cin and decide with if.",
    "code": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n = 0;\n    cin >> n;\n    if (n % 2 == 0) cout << \"even\";\n    else cout << \"odd\";\n}\n"
  },
  {
    "title": "3. Loops",
    "about": "A for loop repeats a block.",
    "code": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 5; i++)\n        cout << i * i << \" \";\n}\n"
  },
  {
    "title": "4. Functions",
    "about": "Declare the return type and parameter types.",
    "code": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint add(int a, int b) { return a + b; }\n\nint main() {\n    cout << add(2, 3);\n}\n"
  },
  {
    "title": "5. Vectors",
    "about": "A vector is a resizable array, like a Python list.",
    "code": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {3, 1, 2};\n    v.push_back(4);\n    sort(v.begin(), v.end());\n    for (int x : v) cout << x << \" \";\n}\n"
  }
]

const DSA = [
  {
    "title": "Binary search",
    "about": "Halve a sorted range each step: O(log n).",
    "code": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> v = {1, 3, 5, 7, 9};\n    int lo = 0, hi = v.size() - 1, target = 7;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (v[mid] == target) { cout << mid; break; }\n        if (v[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n}\n"
  },
  {
    "title": "Stack",
    "about": "Last in, first out.",
    "code": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    stack<int> s;\n    s.push(1);\n    s.push(2);\n    while (!s.empty()) {\n        cout << s.top() << \" \";\n        s.pop();\n    }\n}\n"
  },
  {
    "title": "Dynamic programming",
    "about": "Build each answer from smaller ones.",
    "code": "#include <iostream>\n#include <vector>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<long long> f(51, 0);\n    f[1] = 1;\n    for (int i = 2; i <= 50; i++) f[i] = f[i-1] + f[i-2];\n    cout << f[50];\n}\n"
  }
]

export default function CppPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Learn C++</h1>
      <p className="mt-3 text-muted-foreground">Pick an example, read it, then run it in the editor. If it does not load there, copy it in.</p>
      <h2 className="mb-4 mt-10 text-2xl font-semibold">C++ basics</h2>
      <CppEditor examples={BASICS} />
      <h2 className="mb-4 mt-12 text-2xl font-semibold">DSA in C++</h2>
      <CppEditor examples={DSA} />
    </div>
  )
}
