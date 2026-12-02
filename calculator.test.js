const test = require('node:test');
const assert = require('node:assert/strict');
const { add, subtract, multiply, divide } = require('./calculator');

test('add', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-1, 1), 0);
});
test('subtract', () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(3, 5), -2);
});
test('multiply', () => {
  assert.equal(multiply(4, 3), 12);
  assert.equal(multiply(5, 0), 0);
});
test('divide', () => {
  assert.equal(divide(10, 2), 5);
  assert.equal(divide(1, 4), 0.25);
});
test('divide by zero throws an error message', () => {
  assert.throws(() => divide(5, 0), { message: 'Cannot divide by zero' });
});
