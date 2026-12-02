const test = require('node:test');
const assert = require('node:assert/strict');
const { add, subtract, multiply, divide } = require('./calculator');
const { nextTheme, loadTheme, saveTheme } = require('./calculator');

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

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
  };
}

test('nextTheme toggles between light and dark', () => {
  assert.equal(nextTheme('light'), 'dark');
  assert.equal(nextTheme('dark'), 'light');
});
test('theme choice is saved and restored', () => {
  const storage = fakeStorage();
  assert.equal(loadTheme(storage), 'light');
  saveTheme(storage, 'dark');
  assert.equal(loadTheme(storage), 'dark');
  assert.equal(loadTheme(fakeStorage({ theme: 'garbage' })), 'light');
});
test('theme storage errors fall back to light', () => {
  const broken = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  assert.equal(loadTheme(broken), 'light');
  assert.doesNotThrow(() => saveTheme(broken, 'dark'));
});
