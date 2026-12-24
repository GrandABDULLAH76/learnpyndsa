---
title: RPN Expression Evaluator
language: cpp
level: intermediate
summary: Build a stack-based calculator that evaluates Reverse Polish Notation expressions.
skills: stack, stringstream, exceptions, parsing
---
## Milestones

1. Tokenize an expression like `"3 4 + 2 * 7 /"` using `istringstream`
2. Push numbers onto a `stack<double>`
3. When seeing `+`, `-`, `*`, or `/`, pop the top two operands in the right order (`b` then `a`) and push the result
4. Guard against division by zero and malformed expressions
5. Stretch: add the power operator `^` and read expressions dynamically from `cin`

```starter
#include <iostream>
#include <sstream>
#include <stack>
#include <stdexcept>
#include <string>
using namespace std;

double evalRPN(const string& expr) {
    istringstream iss(expr);
    stack<double> st;
    string tok;

    while (iss >> tok) {
        if (tok == "+" || tok == "-" || tok == "*" || tok == "/") {
            if (st.size() < 2) throw runtime_error("Not enough operands");
            double b = st.top(); st.pop();
            double a = st.top(); st.pop();
            if (tok == "+") st.push(a + b);
            else if (tok == "-") st.push(a - b);
            else if (tok == "*") st.push(a * b);
            else {
                if (b == 0) throw runtime_error("Division by zero");
                st.push(a / b);
            }
        } else {
            st.push(stod(tok));
        }
    }
    if (st.size() != 1) throw runtime_error("Invalid expression");
    return st.top();
}

int main() {
    string expr = "3 4 + 2 * 7 /";
    cout << expr << " = " << evalRPN(expr) << "\\n";
    cout << "5 1 2 + 4 * + 3 - = " << evalRPN("5 1 2 + 4 * + 3 -") << "\\n";
    return 0;
}
```
