const test = require('node:test');
const assert = require('node:assert/strict');
const { add, subtract, multiply, divide, createHistory } = require('./calculator');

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

test('history keeps only the last 5 calculations, newest first', () => {
  const h = createHistory(5);
  assert.deepEqual(h.entries(), []);
  for (let i = 1; i <= 7; i++) h.add(i, 'add', 1, i + 1);
  const e = h.entries();
  assert.equal(e.length, 5);
  assert.equal(e[0], '7 + 1 = 8');
  assert.equal(e[4], '3 + 1 = 4');
});

test('history clear empties the history and it can be reused', () => {
  const h = createHistory(5);
  h.add(1, 'add', 2, 3);
  h.clear();
  assert.deepEqual(h.entries(), []);
  h.add(2, 'multiply', 3, 6);
  assert.deepEqual(h.entries(), ['2 × 3 = 6']);
});
