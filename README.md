# demo-test-1

A simple calculator: add, subtract, multiply, divide.

## Usage

**In the browser:** open `index.html`, enter two numbers, pick an operation and click *Calculate*. Dividing by zero shows the error "Cannot divide by zero".

**In Node.js:**

```js
const { add, subtract, multiply, divide } = require('./calculator');
add(2, 3);      // 5
divide(10, 2);  // 5
divide(1, 0);   // throws Error('Cannot divide by zero')
```

## Tests

```
npm test
```

Uses Node's built-in test runner (Node 18+), no dependencies needed.

## Dark mode

Use the toggle button at the top of the calculator to switch between light and dark themes. Your choice is saved in `localStorage` and restored on the next visit.
