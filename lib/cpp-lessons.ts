import type { Level, QuizQuestion } from './types'

export interface CppLesson {
  slug: string
  level: Level
  module: string
  title: string
  text: string
  minutes: number
  code: string
  content: string
  quiz: QuizQuestion[]
}

export const CPP_LESSONS: CppLesson[] = [
  {
    slug: 'hello',
    level: 'beginner',
    module: 'Foundations',
    title: 'Hello, C++',
    text: 'Understand main(), headers, cout, and why every statement ends with a semicolon.',
    minutes: 6,
    code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++!" << "\\n";
    cout << "Welcome to StackCraft." << "\\n";
    return 0;
}
`,
    content: `Unlike Python, C++ is a **compiled** language: a compiler translates your code into fast machine code before it runs.

## Anatomy of your first program
- \`#include <iostream>\` imports input/output tools (\`cout\`, \`cin\`).
- \`using namespace std;\` lets you write \`cout\` instead of \`std::cout\`. (In large production codebases you'll often prefer \`std::cout\` explicitly.)
- \`int main()\` is where execution always begins.
- Every statement ends with a semicolon \`;\`.
- \`return 0;\` tells the operating system the program succeeded.

> **Python comparison:** What takes \`print("Hello")\` in Python needs \`main()\` and \`#include <iostream>\` in C++ — more boilerplate up front, much faster execution and stricter compile-time checking.`,
    quiz: [
      {
        q: 'Which function runs first in every C++ program?',
        options: ['start()', 'main()', 'run()'],
        answer: 1,
        explain: 'Every standalone C++ program begins executing inside int main().',
      },
      {
        q: 'Which character ends a statement in C++?',
        options: [':', '.', ';'],
        answer: 2,
        explain: 'C++ ignores most whitespace and newlines, so a semicolon (;) marks the end of each statement.',
      },
    ],
  },
  {
    slug: 'variables',
    level: 'beginner',
    module: 'Foundations',
    title: 'Variables and types',
    text: 'Static types: int, long long, double, char, bool, string, and auto.',
    minutes: 8,
    code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 19;
    long long population = 8000000000LL;
    double gpa = 3.75;
    char grade = 'A';
    bool enrolled = true;
    string name = "Ali";
    auto score = 95; // deduced as int

    cout << name << " (" << age << ") GPA: " << gpa << " Grade: " << grade << "\\n";
    cout << "World pop: " << population << " Enrolled: " << enrolled << " Score: " << score << "\\n";
    return 0;
}
`,
    content: `In C++ every variable has a **fixed type** known at compile time. Once \`age\` is an \`int\`, it cannot hold a string.

| Type | Stores | Example |
| --- | --- | --- |
| \`int\` | Whole numbers (~±2.1 billion) | \`42\` |
| \`long long\` | Huge integers (~±9e18) | \`8000000000LL\` |
| \`double\` | Decimal numbers | \`3.14\` |
| \`char\` | Single character (single quotes) | \`'A'\` |
| \`bool\` | \`true\` or \`false\` | \`true\` |
| \`string\` | Text (double quotes, needs \`<string>\`) | \`"Ada"\` |

> **Pitfall:** Single quotes \`'a'\` are a \`char\`; double quotes \`"a"\` are a string literal. And watch out for integer overflow — use \`long long\` for products, sums of large arrays, or factorials.`,
    quiz: [
      {
        q: 'Which type safely stores 8,000,000,000 (8 billion)?',
        options: ['int', 'long long', 'char'],
        answer: 1,
        explain: 'A 32-bit int tops out around 2.1 billion, so 8 billion overflows int. Use long long.',
      },
      {
        q: 'What type does `double gpa = 3.5;` use?',
        options: ['int', 'bool', 'double'],
        answer: 2,
        explain: 'double stores floating-point (decimal) numbers with ~15 digits of precision.',
      },
    ],
  },
  {
    slug: 'input',
    level: 'beginner',
    module: 'Foundations',
    title: 'Input and operators',
    text: 'Read input with cin and avoid integer division traps.',
    minutes: 8,
    code: `#include <iostream>
using namespace std;

int main() {
    int a = 7, b = 2;
    cout << "Integer division 7 / 2 = " << (a / b) << "\\n";
    cout << "Remainder 7 % 2 = " << (a % b) << "\\n";
    cout << "Floating division = " << (static_cast<double>(a) / b) << "\\n";
    return 0;
}
`,
    content: `\`cin >> x;\` reads the next whitespace-separated value into \`x\`. You can chain reads: \`cin >> a >> b;\`.

## Integer division vs decimal division
Dividing two \`int\` values **drops** the decimal part:
- \`7 / 2\` gives \`3\` (not \`3.5\`!).
- \`7 % 2\` gives the remainder \`1\`.
- To keep decimals, cast at least one operand: \`static_cast<double>(a) / b\` (or write \`7.0 / 2\`).

> **Pro tip:** For competitive programming with huge inputs, adding \`ios::sync_with_stdio(false); cin.tie(nullptr);\` at the start of \`main()\` makes \`cin\`/\`cout\` dramatically faster.`,
    quiz: [
      {
        q: 'What does `7 / 2` evaluate to when both operands are `int`?',
        options: ['3.5', '4', '3'],
        answer: 2,
        explain: 'Integer division truncates toward zero, so 7 / 2 evaluates to 3.',
      },
      {
        q: 'Which expression gives `3.5`?',
        options: ['7 / 2', '7.0 / 2', '7 % 2'],
        answer: 1,
        explain: 'Making either operand a double (7.0) performs floating-point division.',
      },
    ],
  },
  {
    slug: 'conditions',
    level: 'beginner',
    module: 'Foundations',
    title: 'Conditions',
    text: 'Branch with if, else if, else, logical operators, and the ternary operator.',
    minutes: 7,
    code: `#include <iostream>
using namespace std;

int main() {
    int marks = 72;
    if (marks >= 80) {
        cout << "A\\n";
    } else if (marks >= 60) {
        cout << "B\\n";
    } else {
        cout << "C\\n";
    }

    string status = (marks >= 50) ? "Pass" : "Fail";
    cout << "Status: " << status << "\\n";
    return 0;
}
`,
    content: `Conditions in C++ wrap the test in parentheses \`( ... )\` and use \`&&\` (and), \`||\` (or), and \`!\` (not).

## Watch out for \`=\` vs \`==\`
- \`x = 5\` **assigns** 5 to \`x\`.
- \`x == 5\` **compares** \`x\` with 5.

## Ternary operator
\`cond ? valueIfTrue : valueIfFalse\` is a crisp shorthand for simple two-way choices.`,
    quiz: [
      {
        q: 'Which operator means logical AND in C++?',
        options: ['and', '&&', '&'],
        answer: 1,
        explain: '&& is logical AND (short-circuiting). A single & is bitwise AND.',
      },
      {
        q: 'Which branch runs when every if / else if condition is false?',
        options: ['else', 'the first if', 'none — it errors'],
        answer: 0,
        explain: 'The trailing else block is the fallback when no earlier condition matched.',
      },
    ],
  },
  {
    slug: 'loops',
    level: 'beginner',
    module: 'Foundations',
    title: 'Loops',
    text: 'Use for, range-based for, while, break, and continue effectively.',
    minutes: 8,
    code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << i << " ";
    }
    cout << "\\n";

    vector<int> nums = {10, 20, 30};
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "\\n";

    int countdown = 3;
    while (countdown > 0) {
        cout << countdown-- << "... ";
    }
    cout << "Go!\\n";
    return 0;
}
`,
    content: `C++ gives you three everyday loops:
1. **Classic \`for\`**: \`for (int i = 0; i < n; i++)\` — great when you need the index.
2. **Range-based \`for\`**: \`for (int x : nums)\` — just like Python's \`for x in nums:\`! Use \`const auto& x\` for large elements to avoid copying.
3. **\`while\`**: repeats as long as a condition holds.

Use \`break\` to exit a loop early and \`continue\` to skip to the next iteration.`,
    quiz: [
      {
        q: 'What is the C++ equivalent of Python’s `for x in nums:`?',
        options: ['for (int x : nums)', 'for x in nums', 'foreach (nums as x)'],
        answer: 0,
        explain: 'Range-based for loops iterate cleanly over every element in a container.',
      },
      {
        q: 'Why use `const auto& x` in a range-based for loop over strings?',
        options: ['It avoids copying each string', 'It sorts the strings', 'It deletes duplicates'],
        answer: 0,
        explain: 'A const reference reads each element in place without allocating a copy.',
      },
    ],
  },
  {
    slug: 'functions',
    level: 'beginner',
    module: 'Foundations',
    title: 'Functions',
    text: 'Declare return types, pass by value vs reference (&), and overload functions.',
    minutes: 9,
    code: `#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

void doubleInPlace(int& n) {
    n *= 2;
}

int main() {
    cout << "3 + 4 = " << add(3, 4) << "\\n";
    int x = 5;
    doubleInPlace(x);
    cout << "x after doubleInPlace: " << x << "\\n";
    return 0;
}
`,
    content: `By default C++ passes arguments **by value** — meaning the function receives a **copy**. Changes inside the function do not affect the caller's variable unless you pass by **reference** (\`&\`).

- \`void f(int x)\`: gets a copy (safe for small primitives).
- \`void f(int& x)\`: modifies the caller's variable directly.
- \`void f(const vector<int>& v)\`: avoids copying a big vector while promising not to modify it!

> **Rule of thumb for DSA:** Always pass \`vector\`, \`string\`, and \`map\` parameters by \`const T&\` (or \`T&\` if modifying in place) to avoid accidental O(n) copies on every call.`,
    quiz: [
      {
        q: 'How do you allow a function to modify the caller’s `int` variable?',
        options: ['Return void', 'Pass by reference with int&', 'Use auto'],
        answer: 1,
        explain: 'Adding & makes the parameter an alias to the original variable.',
      },
      {
        q: 'Why pass a large `vector<int>` as `const vector<int>&`?',
        options: ['To avoid an expensive copy while preventing edits', 'To resize it automatically', 'To sort it'],
        answer: 0,
        explain: 'const reference passes only an address internally (O(1)) and prevents accidental mutation.',
      },
    ],
  },
  {
    slug: 'vectors',
    level: 'intermediate',
    module: 'Core C++ & STL',
    title: 'Vectors and strings',
    text: 'Master dynamic arrays (vector), strings, and essential <algorithm> operations.',
    minutes: 10,
    code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {3, 1, 4, 1, 5};
    v.push_back(9);
    sort(v.begin(), v.end());

    for (int x : v) cout << x << " ";
    cout << "\\nsize=" << v.size() << " back=" << v.back() << "\\n";

    string s = "forge";
    reverse(s.begin(), s.end());
    cout << "reversed: " << s << "\\n";
    return 0;
}
`,
    content: `\`std::vector<T>\` is C++'s dynamic array — the direct counterpart to Python's \`list\`.

| Operation | Python \`list\` | C++ \`vector\` |
| --- | --- | --- |
| Add to end | \`a.append(x)\` | \`v.push_back(x)\` |
| Remove end | \`a.pop()\` | \`v.pop_back()\` |
| Length | \`len(a)\` | \`v.size()\` |
| Sort | \`a.sort()\` | \`sort(v.begin(), v.end())\` |
| Access checked | \`a[i]\` | \`v.at(i)\` (\`v[i]\` is unchecked) |

> **Pitfall:** \`v.size()\` returns an unsigned \`size_t\`. Doing \`v.size() - 1\` on an empty vector underflows to a huge positive number! Guard empty checks first or cast with \`static_cast<int>(v.size())\`.`,
    quiz: [
      {
        q: 'Which method appends an element to the end of a `vector`?',
        options: ['append', 'push_back', 'add'],
        answer: 1,
        explain: 'std::vector uses push_back (or emplace_back) to add to the end in amortized O(1).',
      },
      {
        q: 'What happens if you do `v.size() - 1` on an empty vector?',
        options: ['Returns -1', 'Throws an exception', 'Unsigned underflow to a huge number'],
        answer: 2,
        explain: 'Because size() is unsigned (size_t), subtracting 1 from 0 wraps around to the max unsigned value.',
      },
    ],
  },
  {
    slug: 'pointers',
    level: 'intermediate',
    module: 'Core C++ & STL',
    title: 'Pointers and references',
    text: 'See how memory addresses, dereferencing (*), address-of (&), and nullptr work.',
    minutes: 10,
    code: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int* p = &x;   // p stores the address of x
    *p = 25;       // dereference p to modify x

    int& ref = x;  // reference: another name for x
    ref += 5;

    cout << "x = " << x << ", *p = " << *p << "\\n";
    cout << "address of x: " << p << "\\n";

    int* empty = nullptr;
    if (!empty) cout << "empty is safely null\\n";
    return 0;
}
`,
    content: `A **pointer** is a variable that holds a **memory address**.
- \`&x\` takes the address of \`x\`.
- \`int* p\` declares a pointer to an \`int\`.
- \`*p\` dereferences \`p\` to read or write the value stored at that address.
- \`nullptr\` represents a pointer that points nowhere (always check before dereferencing!).

## Pointer vs Reference
| Feature | Reference (\`int&\`) | Pointer (\`int*\`) |
| --- | --- | --- |
| Can be null? | No | Yes (\`nullptr\`) |
| Can be reassigned? | No | Yes |
| Syntax to use | Just \`ref\` | Dereference \`*p\` or \`p->field\` |

> **Best practice:** Prefer references for function parameters and smart pointers (\`unique_ptr\`) when owning heap memory.`,
    quiz: [
      {
        q: 'What does a pointer store?',
        options: ['A copy of the value', 'A memory address', 'A variable name'],
        answer: 1,
        explain: 'Pointers hold the memory address where another object lives.',
      },
      {
        q: 'Which literal represents a null pointer in modern C++?',
        options: ['None', 'nullptr', 'void'],
        answer: 1,
        explain: 'nullptr is the type-safe null pointer literal introduced in C++11.',
      },
    ],
  },
  {
    slug: 'classes',
    level: 'intermediate',
    module: 'Core C++ & STL',
    title: 'Structs and classes',
    text: 'Bundle state and behavior with constructors, encapsulation, and const methods.',
    minutes: 10,
    code: `#include <iostream>
#include <string>
using namespace std;

class BankAccount {
private:
    string owner;
    double balance = 0.0;

public:
    BankAccount(string owner, double start) : owner(move(owner)), balance(start) {}

    void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    double getBalance() const { return balance; }
    const string& getOwner() const { return owner; }
};

int main() {
    BankAccount acc("Sara", 100.0);
    acc.deposit(45.5);
    cout << acc.getOwner() << ": $" << acc.getBalance() << "\\n";
    return 0;
}
`,
    content: `\`struct\` and \`class\` are almost identical in C++. The only difference is default visibility:
- \`struct\` members are **public** by default (great for plain data like \`struct Node\`).
- \`class\` members are **private** by default (great for enforcing invariants).

Marking read-only methods \`const\` (like \`getBalance() const\`) lets callers use them on \`const\` objects and prevents accidental state changes.`,
    quiz: [
      {
        q: 'What is the only default difference between `struct` and `class` in C++?',
        options: ['struct cannot have methods', 'struct members default to public; class to private', 'class is faster'],
        answer: 1,
        explain: 'Both support constructors, methods, and inheritance; only default access differs.',
      },
      {
        q: 'Who can directly access a `private` member?',
        options: ['Any function', 'Only main()', 'Methods of the class itself (and friends)'],
        answer: 2,
        explain: 'Encapsulation keeps private data hidden outside the class interface.',
      },
    ],
  },
  {
    slug: 'maps',
    level: 'intermediate',
    module: 'Core C++ & STL',
    title: 'Maps and sets',
    text: 'Choose between ordered map/set (O(log n)) and hash-based unordered_map/unordered_set (O(1) avg).',
    minutes: 9,
    code: `#include <iostream>
#include <map>
#include <set>
#include <string>
#include <unordered_map>
using namespace std;

int main() {
    unordered_map<string, int> counts;
    for (const string& w : {"py", "cpp", "py", "dsa", "py"}) {
        counts[w]++;
    }
    cout << "py count: " << counts["py"] << "\\n";

    map<string, int> sorted(counts.begin(), counts.end());
    cout << "Alphabetical keys:\\n";
    for (const auto& [k, v] : sorted) {
        cout << "  " << k << ": " << v << "\\n";
    }

    set<int> uniq = {5, 2, 5, 1};
    cout << "Unique sorted size: " << uniq.size() << ", min: " << *uniq.begin() << "\\n";
    return 0;
}
`,
    content: `C++ gives you two families of maps and sets:

| Container | Ordering | Lookup / Insert | Python equivalent |
| --- | --- | --- | --- |
| \`unordered_map\` | None (hashed) | O(1) average | \`dict\` |
| \`unordered_set\` | None (hashed) | O(1) average | \`set\` |
| \`map\` | Sorted keys | O(log n) | — (balanced BST) |
| \`set\` | Sorted unique | O(log n) | — (balanced BST) |

> **Pitfall:** Accessing \`m[key]\` when \`key\` doesn't exist **inserts** a default value (\`0\` for \`int\`). To check without inserting, use \`m.contains(key)\` (C++20) or \`m.find(key) != m.end()\`.`,
    quiz: [
      {
        q: 'Which container gives O(1) average key-value lookup in C++?',
        options: ['map', 'unordered_map', 'vector'],
        answer: 1,
        explain: 'unordered_map uses a hash table for O(1) average lookup; map uses a balanced tree for O(log n).',
      },
      {
        q: 'In C++20, how do you check if key `k` exists in a map without inserting it?',
        options: ['m[k]', 'm.contains(k)', 'm.add(k)'],
        answer: 1,
        explain: 'm.contains(k) checks membership safely without mutating the map.',
      },
    ],
  },
  {
    slug: 'files',
    level: 'intermediate',
    module: 'Core C++ & STL',
    title: 'Exceptions and streams',
    text: 'Handle errors safely with try/catch/throw and parse text with stringstream.',
    minutes: 8,
    code: `#include <iostream>
#include <sstream>
#include <stdexcept>
#include <string>
using namespace std;

double safeDivide(double a, double b) {
    if (b == 0) throw invalid_argument("Cannot divide by zero");
    return a / b;
}

int main() {
    try {
        cout << safeDivide(10, 2) << "\\n";
        cout << safeDivide(10, 0) << "\\n";
    } catch (const exception& e) {
        cout << "Caught error: " << e.what() << "\\n";
    }

    istringstream iss("42 3.14 forge");
    int n; double d; string word;
    iss >> n >> d >> word;
    cout << "Parsed: " << n << ", " << d << ", " << word << "\\n";
    return 0;
}
`,
    content: `When something goes wrong in C++, you can signal it with \`throw\` and recover with \`try\` / \`catch\`. Always catch exceptions **by const reference** (\`const exception& e\`) to avoid slicing and extra copies.

## Bonus: \`stringstream\`
\`istringstream\` and \`ostringstream\` let you treat any \`string\` like \`cin\` or \`cout\` — super handy for splitting lines or formatting output. File streams (\`ifstream\`, \`ofstream\`) work the exact same way!`,
    quiz: [
      {
        q: 'Which keyword handles an exception thrown inside a `try` block?',
        options: ['catch', 'except', 'throw'],
        answer: 0,
        explain: 'try runs risky code, throw raises an error, and catch handles it.',
      },
      {
        q: 'Why catch exceptions as `const exception& e`?',
        options: ['To avoid object slicing and copying', 'Because C++ forbids catch by value', 'It runs faster at compile time'],
        answer: 0,
        explain: 'Catching by value slices derived exception types down to base std::exception.',
      },
    ],
  },
  {
    slug: 'inheritance',
    level: 'advanced',
    module: 'Modern C++ Mastery',
    title: 'Inheritance and polymorphism',
    text: 'Use virtual methods, override, and virtual destructors safely.',
    minutes: 10,
    code: `#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Shape {
    virtual string name() const = 0;
    virtual double area() const = 0;
    virtual ~Shape() = default;
};

struct Circle : Shape {
    double r;
    explicit Circle(double r) : r(r) {}
    string name() const override { return "Circle"; }
    double area() const override { return 3.14159 * r * r; }
};

struct Square : Shape {
    double s;
    explicit Square(double s) : s(s) {}
    string name() const override { return "Square"; }
    double area() const override { return s * s; }
};

int main() {
    vector<unique_ptr<Shape>> shapes;
    shapes.push_back(make_unique<Circle>(2.0));
    shapes.push_back(make_unique<Square>(3.0));
    for (const auto& sh : shapes) {
        cout << sh->name() << " area = " << sh->area() << "\\n";
    }
    return 0;
}
`,
    content: `Polymorphism lets one loop handle different concrete types through a shared base interface.

- Mark base methods \`virtual\` (or \`= 0\` for pure virtual abstract methods).
- Mark derived methods \`override\` so the compiler catches signature typos.
- Always give polymorphic base classes a \`virtual ~Base() = default;\` destructor so deleting through a base pointer cleans up the derived class properly.`,
    quiz: [
      {
        q: 'What does `= 0` at the end of a virtual function mean?',
        options: ['It returns 0', 'It is pure virtual — derived classes must implement it', 'It is disabled'],
        answer: 1,
        explain: 'Pure virtual functions define an abstract interface that subclasses must override.',
      },
      {
        q: 'Why add `override` to derived methods?',
        options: ['Makes the compiler verify the signature matches the base class', 'Makes the method static', 'Avoids needing a header'],
        answer: 0,
        explain: 'override turns subtle signature mismatches into immediate compile-time errors.',
      },
    ],
  },
  {
    slug: 'templates',
    level: 'advanced',
    module: 'Modern C++ Mastery',
    title: 'Templates',
    text: 'Write type-safe generic functions and classes with zero runtime overhead.',
    minutes: 9,
    code: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

template <typename T>
T maxVal(T a, T b) {
    return (a > b) ? a : b;
}

template <typename T>
void printVec(const vector<T>& v) {
    for (const auto& x : v) cout << x << " ";
    cout << "\\n";
}

int main() {
    cout << maxVal(3, 9) << "\\n";
    cout << maxVal(2.5, 1.8) << "\\n";
    cout << maxVal(string("apple"), string("pear")) << "\\n";
    printVec(vector<int>{10, 20, 30});
    return 0;
}
`,
    content: `Templates let you write one algorithm that works across any type — and the compiler generates fast, specialized code for each type you use.

That's how \`std::vector<int>\`, \`std::vector<string>\`, and \`std::sort\` work! In C++20 you can also constrain templates cleanly with \`concepts\` or abbreviated \`auto\` parameters.`,
    quiz: [
      {
        q: 'When does C++ instantiate a template function for a given type?',
        options: ['At compile time', 'At runtime', 'Never'],
        answer: 0,
        explain: 'Templates are resolved at compile time, giving generic code with zero runtime dispatch cost.',
      },
      {
        q: 'What is the main benefit of templates?',
        options: ['Automatic garbage collection', 'One type-safe definition usable for many types', 'Shorter compile times'],
        answer: 1,
        explain: 'Templates eliminate duplicating identical logic across int, double, string, and custom structs.',
      },
    ],
  },
  {
    slug: 'memory',
    level: 'advanced',
    module: 'Modern C++ Mastery',
    title: 'RAII and smart pointers',
    text: 'Own heap memory safely with unique_ptr and shared_ptr — no manual delete needed.',
    minutes: 10,
    code: `#include <iostream>
#include <memory>
using namespace std;

int main() {
    auto solo = make_unique<int>(42);
    cout << "unique_ptr value: " << *solo << "\\n";

    auto owner1 = make_shared<int>(99);
    {
        auto owner2 = owner1;
        cout << "use_count inside scope: " << owner1.use_count() << "\\n";
    }
    cout << "use_count after scope: " << owner1.use_count() << "\\n";
    return 0;
}
`,
    content: `Modern C++ follows **RAII** (Resource Acquisition Is Initialization): tie every resource (memory, files, locks) to an object's lifetime so cleanup happens automatically when leaving scope.

- **\`unique_ptr<T>\`**: sole owner, zero overhead, cannot be copied (only moved with \`std::move\`). Use this 95% of the time!
- **\`shared_ptr<T>\`**: reference-counted shared ownership. Freed when the last owner disappears.
- Avoid raw \`new\` / \`delete\` in application code.`,
    quiz: [
      {
        q: 'Which smart pointer should be your default choice for single ownership?',
        options: ['unique_ptr', 'shared_ptr', 'raw new/delete'],
        answer: 0,
        explain: 'unique_ptr enforces clear single ownership with zero runtime overhead over a raw pointer.',
      },
      {
        q: 'When does a `shared_ptr` free its managed object?',
        options: ['Immediately after creation', 'When its last owner is destroyed', 'When the program ends only'],
        answer: 1,
        explain: 'shared_ptr tracks active owners via a reference count and deletes the object when the count hits 0.',
      },
    ],
  },
  {
    slug: 'stl',
    level: 'advanced',
    module: 'Modern C++ Mastery',
    title: 'Lambdas and STL algorithms',
    text: 'Combine custom lambdas with sort, count_if, transform, and binary_search.',
    minutes: 9,
    code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {5, 1, 8, 2, 7, 4};

    // Sort descending with a lambda comparator
    sort(v.begin(), v.end(), [](int a, int b) { return a > b; });

    int evens = count_if(v.begin(), v.end(), [](int x) { return x % 2 == 0; });
    int sum = accumulate(v.begin(), v.end(), 0);

    cout << "Descending: ";
    for (int x : v) cout << x << " ";
    cout << "\\nEvens: " << evens << ", Sum: " << sum << "\\n";
    return 0;
}
`,
    content: `A **lambda** is an anonymous inline function: \`[capture](params) { body }\`.
- \`[]\`: capture nothing.
- \`[=]\`: capture local variables by copy.
- \`[&]\`: capture local variables by reference.

Pair lambdas with \`<algorithm>\` (\`sort\`, \`count_if\`, \`find_if\`, \`lower_bound\`) and \`<numeric>\` (\`accumulate\`) to write clean, expressive, battle-tested C++.`,
    quiz: [
      {
        q: 'What does `[&]` inside a lambda capture list do?',
        options: ['Captures local variables by reference', 'Captures nothing', 'Disables return values'],
        answer: 0,
        explain: '[&] lets the lambda access and modify surrounding local variables by reference.',
      },
      {
        q: 'What can you pass to `std::sort` as the 3rd argument for custom ordering?',
        options: ['A header name', 'A comparator lambda', 'A namespace'],
        answer: 1,
        explain: 'A comparator returns true if the first element should come before the second.',
      },
    ],
  },
  {
    slug: 'move-semantics',
    level: 'advanced',
    module: 'Modern C++ Mastery',
    title: 'Move semantics & std::move',
    text: 'Transfer ownership of buffers instead of copying them with rvalue references and std::move.',
    minutes: 10,
    code: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int main() {
    string big = "A very long string buffer";
    vector<string> log;

    log.push_back(std::move(big)); // transfers ownership in O(1)
    cout << "log[0]: " << log[0] << "\\n";
    cout << "big is now empty? " << (big.empty() ? "yes" : "no") << "\\n";
    return 0;
}
`,
    content: `Copying a large \`vector\` or \`string\` allocates new heap memory and copies every element. **Moving** steals the internal pointer in **O(1)** time and leaves the source object in a valid, empty-like state.

- **\`std::move(x)\`** does not move anything by itself — it casts \`x\` to an **rvalue reference (\`T&&\`)** so the move constructor or move assignment operator is selected.
- Never read a moved-from variable's value afterwards (only reassign or let it go out of scope).
- Return values from functions are moved (or elided via RVO) automatically — **do not** write \`return std::move(local);\`.`,
    quiz: [
      {
        q: 'What does `std::move(x)` actually do?',
        options: ['Copies x to the heap', 'Casts x to an rvalue so it can be moved from', 'Deletes x immediately'],
        answer: 1,
        explain: 'std::move is a cast to T&& that enables move constructors/assignment instead of copying.',
      },
      {
        q: 'Should you write `return std::move(localVar);` when returning a local variable?',
        options: ['Yes, always', 'No — it can block Return Value Optimization (RVO)', 'Only for ints'],
        answer: 1,
        explain: 'The compiler automatically applies copy elision or moves local return values.',
      },
    ],
  },
  {
    slug: 'ranges',
    level: 'advanced',
    module: 'Modern C++ Mastery',
    title: 'C++20 Ranges & Views',
    text: 'Compose lazy, readable data pipelines with <ranges> and std::views.',
    minutes: 9,
    code: `#include <algorithm>
#include <iostream>
#include <ranges>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 3, 4, 5, 6, 7, 8};

    auto pipeline = nums
        | views::filter([](int x) { return x % 2 == 0; })
        | views::transform([](int x) { return x * x; })
        | views::take(3);

    cout << "First 3 squared evens: ";
    for (int x : pipeline) cout << x << " ";
    cout << "\\n";

    ranges::sort(nums, greater{});
    cout << "Largest: " << nums.front() << "\\n";
    return 0;
}
`,
    content: `C++20 \`<ranges>\` lets you pass containers directly (no \`.begin(), .end()\` boilerplate!) and chain **lazy views** with \`|\`:
- \`views::filter(pred)\` keeps matching elements
- \`views::transform(fn)\` maps each element
- \`views::take(n)\` stops after \`n\` elements

Because views are **lazy**, nothing is allocated and only the elements you iterate over are computed — just like Python generators!`,
    quiz: [
      {
        q: 'When do `std::views` pipelines compute their elements?',
        options: ['Lazily as you iterate over them', 'At compile time only', 'By allocating a new vector at each | step'],
        answer: 0,
        explain: 'Range views are lazy and allocate zero intermediate vectors.',
      },
      {
        q: 'How does `std::ranges::sort(v)` improve on `std::sort`?',
        options: ['It accepts the container directly without v.begin(), v.end()', 'It runs in O(n)', 'It only sorts strings'],
        answer: 0,
        explain: 'Range algorithms accept any range directly, reducing iterator pair typos.',
      },
    ],
  },
  {
    slug: 'bit-manipulation',
    level: 'advanced',
    module: 'Modern C++ Mastery',
    title: 'Bit manipulation & bitmasks',
    text: 'Use &, |, ^, <<, >> and <bit> utilities for fast flags, subsets, and XOR tricks.',
    minutes: 10,
    code: `#include <bit>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {4, 1, 2, 1, 2};
    int single = 0;
    for (int x : nums) single ^= x; // pairs cancel out: x ^ x == 0
    cout << "Single number: " << single << "\\n";

    unsigned int mask = 0b10110u;
    cout << "Set bits (popcount): " << popcount(mask) << "\\n";
    cout << "Is 16 a power of 2? " << (has_single_bit(16u) ? "yes" : "no") << "\\n";
    return 0;
}
`,
    content: `Bitwise operations run in a single CPU cycle:
- \`x & 1\` checks if \`x\` is odd.
- \`x << k\` multiplies by $2^k$; \`x >> k\` divides by $2^k$.
- \`x ^ x == 0\` and \`x ^ 0 == x\` — the secret behind finding the unique element in O(1) space.
- C++20 \`<bit>\` adds portable \`std::popcount(x)\` (count 1-bits) and \`std::has_single_bit(x)\` (power of 2 check).`,
    quiz: [
      {
        q: 'What is `a ^ a` for any integer `a`?',
        options: ['1', '0', '2 * a'],
        answer: 1,
        explain: 'XORing any value with itself cancels every bit to 0.',
      },
      {
        q: 'Which C++20 `<bit>` function counts the number of 1-bits in an unsigned integer?',
        options: ['popcount', 'bit_length', 'count_ones'],
        answer: 0,
        explain: 'std::popcount(x) returns the population count (number of set bits).',
      },
    ],
  },
  {
    slug: 'concurrency',
    level: 'advanced',
    module: 'Modern C++ Mastery',
    title: 'Threads & mutexes',
    text: 'Run work concurrently with std::thread and protect shared state using std::mutex and lock_guard.',
    minutes: 10,
    code: `#include <iostream>
#include <mutex>
#include <thread>
#include <vector>
using namespace std;

int main() {
    int counter = 0;
    mutex mtx;

    auto worker = [&](int times) {
        for (int i = 0; i < times; i++) {
            lock_guard<mutex> lock(mtx);
            counter++;
        }
    };

    thread t1(worker, 500);
    thread t2(worker, 500);
    t1.join();
    t2.join();

    cout << "Safe final counter: " << counter << "\\n";
    return 0;
}
`,
    content: `Unlike Python's GIL for CPU-bound threads, C++ \`std::thread\` maps directly to OS threads that run truly in parallel on multiple cores.

## Avoiding data races
If two threads modify the same variable simultaneously without synchronization, that's **undefined behavior** (a data race).
- Wrap shared state mutations with \`std::mutex\` + \`std::lock_guard<mutex>\` (RAII automatically unlocks even if an exception is thrown!).
- Always call \`.join()\` (or use C++20 \`std::jthread\`) before a thread object is destroyed.

*(Note: browser WASM sandboxes run single-threaded, so try this snippet locally with \`g++ -std=c++20 -pthread\` if you want multi-core timing!)*`,
    quiz: [
      {
        q: 'Why use `std::lock_guard<mutex>` instead of calling `mtx.lock()` and `mtx.unlock()` manually?',
        options: ['It automatically unlocks when leaving scope (RAII)', 'It makes threads 10x faster', 'It replaces join()'],
        answer: 0,
        explain: 'lock_guard guarantees the mutex is released on every return path or exception.',
      },
      {
        q: 'What happens if two threads write to the same `int` without synchronization?',
        options: ['It automatically queues them', 'Undefined behavior (data race)', 'Compile error'],
        answer: 1,
        explain: 'Unsynchronized concurrent writes cause a data race, which is undefined behavior in C++.',
      },
    ],
  },
]

export function getCppGroups() {
  const groups: { level: Level; module: string; lessons: CppLesson[] }[] = []
  for (const lesson of CPP_LESSONS) {
    const last = groups[groups.length - 1]
    if (last && last.module === lesson.module && last.level === lesson.level) last.lessons.push(lesson)
    else groups.push({ level: lesson.level, module: lesson.module, lessons: [lesson] })
  }
  return groups
}
