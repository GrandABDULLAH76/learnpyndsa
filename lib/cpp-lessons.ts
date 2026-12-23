export const CPP_LESSONS = [
 {
  "level": "Beginner",
  "slug": "hello",
  "title": "Hello, C++",
  "text": "Programs start in main. cout prints and a semicolon ends each statement.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello\";\n}\n",
  "quiz": [
   {
    "q": "Which ends a C++ statement?",
    "options": [
     ";",
     ":",
     "."
    ],
    "answer": 0,
    "explain": "Correct answer: ;"
   }
  ]
 },
 {
  "level": "Beginner",
  "slug": "variables",
  "title": "Variables and types",
  "text": "Every variable has a fixed type such as int, double, char, bool or string.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    int age = 19;\n    double gpa = 3.5;\n    string name = \"Ali\";\n    cout << name << \" \" << age << \" \" << gpa;\n}\n",
  "quiz": [
   {
    "q": "Which type holds 3.5?",
    "options": [
     "int",
     "double",
     "bool"
    ],
    "answer": 1,
    "explain": "Correct answer: double"
   }
  ]
 },
 {
  "level": "Beginner",
  "slug": "input",
  "title": "Input and operators",
  "text": "cin reads values. Dividing two ints drops the decimal part.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    int a = 7, b = 2;\n    cin >> a;\n    cout << a / b << \" \" << a % b;\n}\n",
  "quiz": [
   {
    "q": "What is 7 / 2 with two ints?",
    "options": [
     "3.5",
     "4",
     "3"
    ],
    "answer": 2,
    "explain": "Correct answer: 3"
   }
  ]
 },
 {
  "level": "Beginner",
  "slug": "conditions",
  "title": "Conditions",
  "text": "Use if, else if and else to choose what runs.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    int m = 72;\n    if (m >= 80) cout << \"A\";\n    else if (m >= 60) cout << \"B\";\n    else cout << \"C\";\n}\n",
  "quiz": [
   {
    "q": "Which branch runs if no condition is true?",
    "options": [
     "else",
     "if",
     "the first else if"
    ],
    "answer": 0,
    "explain": "Correct answer: else"
   }
  ]
 },
 {
  "level": "Beginner",
  "slug": "loops",
  "title": "Loops",
  "text": "for repeats a known number of times; while repeats as long as a condition holds.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    for (int i = 1;\n    i <= 5;\n    i++) cout << i << \" \";\n    int n = 3;\n    while (n > 0) cout << n--;\n}\n",
  "quiz": [
   {
    "q": "Which loop suits a known number of repeats?",
    "options": [
     "if",
     "for",
     "switch"
    ],
    "answer": 1,
    "explain": "Correct answer: for"
   }
  ]
 },
 {
  "level": "Beginner",
  "slug": "functions",
  "title": "Functions",
  "text": "A function declares its return type. Pass by reference with & to change the original.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nvoid twice(int& n) { n *= 2; }\n\nint main() {\n    int x = 5;\n    twice(x);\n    cout << x;\n}\n",
  "quiz": [
   {
    "q": "How do you let a function change the caller's variable?",
    "options": [
     "Return void",
     "Rename it",
     "Pass by reference with &"
    ],
    "answer": 2,
    "explain": "Correct answer: Pass by reference with &"
   }
  ]
 },
 {
  "level": "Intermediate",
  "slug": "vectors",
  "title": "Arrays, vectors and strings",
  "text": "vector is a resizable array and string is a sequence of characters.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    vector<int> v = {3,1,2};\n    sort(v.begin(), v.end());\n    string s = \"code\";\n    cout << v[0] << \" \" << s.size();\n}\n",
  "quiz": [
   {
    "q": "What adds to the end of a vector?",
    "options": [
     "push_back",
     "append",
     "add"
    ],
    "answer": 0,
    "explain": "Correct answer: push_back"
   }
  ]
 },
 {
  "level": "Intermediate",
  "slug": "pointers",
  "title": "Pointers and references",
  "text": "A pointer stores an address. Use * to reach the value there.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    int x = 10;\n    int* p = &x;\n    *p = 20;\n    cout << x;\n}\n",
  "quiz": [
   {
    "q": "What does a pointer store?",
    "options": [
     "A copy of the value",
     "An address",
     "A type name"
    ],
    "answer": 1,
    "explain": "Correct answer: An address"
   }
  ]
 },
 {
  "level": "Intermediate",
  "slug": "classes",
  "title": "Structs and classes",
  "text": "Classes bundle data with functions. Private members are hidden from outside.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nclass Counter { int n = 0; public: void add() { n++; } int get() const { return n; } };\n\nint main() {\n    Counter c;\n    c.add();\n    c.add();\n    cout << c.get();\n}\n",
  "quiz": [
   {
    "q": "Who can use a private member directly?",
    "options": [
     "Any function",
     "Only main",
     "The class itself"
    ],
    "answer": 2,
    "explain": "Correct answer: The class itself"
   }
  ]
 },
 {
  "level": "Intermediate",
  "slug": "maps",
  "title": "Maps and sets",
  "text": "map stores key and value pairs; set keeps unique values in order.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    map<string,int> m;\n    m[\"a\"]++;\n    m[\"a\"]++;\n    set<int> s = {2,2,1};\n    cout << m[\"a\"] << \" \" << s.size();\n}\n",
  "quiz": [
   {
    "q": "What does a set keep?",
    "options": [
     "Unique values",
     "Every duplicate",
     "Key and value pairs"
    ],
    "answer": 0,
    "explain": "Correct answer: Unique values"
   }
  ]
 },
 {
  "level": "Intermediate",
  "slug": "files",
  "title": "Errors and files",
  "text": "throw reports a problem and catch handles it. fstream reads and writes files the same way as cin and cout.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    try { throw runtime_error(\"bad value\");\n    } catch (const exception& e) { cout << e.what();\n    }\n}\n",
  "quiz": [
   {
    "q": "Which keyword handles a thrown error?",
    "options": [
     "try",
     "catch",
     "throw"
    ],
    "answer": 1,
    "explain": "Correct answer: catch"
   }
  ]
 },
 {
  "level": "Advanced",
  "slug": "inheritance",
  "title": "Inheritance and polymorphism",
  "text": "A virtual function lets a child class replace behaviour.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nstruct Animal { virtual string sound() { return \"...\"; } virtual ~Animal() = default; }; struct Dog : Animal { string sound() override { return \"Woof\"; } };\n\nint main() {\n    unique_ptr<Animal> a = make_unique<Dog>();\n    cout << a->sound();\n}\n",
  "quiz": [
   {
    "q": "Which keyword allows a child to replace behaviour?",
    "options": [
     "static",
     "const",
     "virtual"
    ],
    "answer": 2,
    "explain": "Correct answer: virtual"
   }
  ]
 },
 {
  "level": "Advanced",
  "slug": "templates",
  "title": "Templates",
  "text": "A template writes one function that works for many types.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\ntemplate <class T> T biggest(T a, T b) { return a > b ? a : b; }\n\nint main() {\n    cout << biggest(3, 9) << \" \" << biggest(2.5, 1.5);\n}\n",
  "quiz": [
   {
    "q": "What is a template for?",
    "options": [
     "One function for many types",
     "Faster loops",
     "Reading files"
    ],
    "answer": 0,
    "explain": "Correct answer: One function for many types"
   }
  ]
 },
 {
  "level": "Advanced",
  "slug": "memory",
  "title": "Memory and smart pointers",
  "text": "Smart pointers free memory automatically. Prefer them to new and delete.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    auto p = make_shared<int>(5);\n    auto q = p;\n    cout << *q << \" \" << p.use_count();\n}\n",
  "quiz": [
   {
    "q": "Which pointer frees memory automatically?",
    "options": [
     "A raw pointer",
     "shared_ptr",
     "nullptr"
    ],
    "answer": 1,
    "explain": "Correct answer: shared_ptr"
   }
  ]
 },
 {
  "level": "Advanced",
  "slug": "stl",
  "title": "Lambdas and STL algorithms",
  "text": "Pass small functions to algorithms such as sort and count_if.",
  "code": "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\n#include <map>\n#include <set>\n#include <memory>\n#include <stdexcept>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    vector<int> v = {1,4,2,8};\n    sort(v.begin(), v.end(), [](int a, int b) { return a > b;\n    });\n    cout << v[0] << \" \" << count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0;\n    });\n}\n",
  "quiz": [
   {
    "q": "What can you pass to sort to set the order?",
    "options": [
     "A header",
     "A namespace",
     "A lambda"
    ],
    "answer": 2,
    "explain": "Correct answer: A lambda"
   }
  ]
 }
]
