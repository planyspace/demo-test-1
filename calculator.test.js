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

const { createKeyHandler } = require('./calculator');

function setup() {
  const els = {
    a: { value: '' },
    b: { value: '' },
    op: { value: 'add' },
    result: { textContent: '', classList: { add() {}, remove() {} } },
  };
  const handler = createKeyHandler(els);
  const press = (key, extra = {}) => {
    const e = { key, target: { tagName: 'BODY' }, preventDefault() { this.prevented = true; }, ...extra };
    handler(e);
    return e;
  };
  return { els, press };
}

test('keyboard: digits input the first number', () => {
  const { els, press } = setup();
  '0123456789'.split('').forEach((d) => press(d));
  assert.equal(els.a.value, '0123456789');
});

test('keyboard: each operator key selects the operation and moves to the second number', () => {
  for (const [key, op] of [['+', 'add'], ['-', 'subtract'], ['*', 'multiply'], ['/', 'divide']]) {
    const { els, press } = setup();
    press('7');
    press(key);
    press('3');
    assert.equal(els.op.value, op);
    assert.equal(els.a.value, '7');
    assert.equal(els.b.value, '3');
  }
});

test('keyboard: numpad operator keys work', () => {
  for (const [key, op] of [['Add', 'add'], ['Subtract', 'subtract'], ['Multiply', 'multiply'], ['Divide', 'divide']]) {
    const { els, press } = setup();
    press('1');
    press(key);
    assert.equal(els.op.value, op);
  }
});

test('keyboard: Enter and = calculate', () => {
  for (const key of ['Enter', '=']) {
    const { els, press } = setup();
    press('1'); press('2'); press('*'); press('3');
    const e = press(key);
    assert.equal(els.result.textContent, 'Result: 36');
    assert.ok(e.prevented);
  }
});

test('keyboard: Enter shows the divide by zero error', () => {
  const { els, press } = setup();
  press('5'); press('/'); press('0'); press('Enter');
  assert.equal(els.result.textContent, 'Error: Cannot divide by zero');
});

test('keyboard: Escape clears and restarts at the first number', () => {
  const { els, press } = setup();
  press('5'); press('+'); press('2'); press('Enter');
  press('Escape');
  assert.equal(els.a.value, '');
  assert.equal(els.b.value, '');
  assert.equal(els.result.textContent, '');
  press('9');
  assert.equal(els.a.value, '9');
});

test('keyboard: keys are ignored while typing in a field', () => {
  const { els, press } = setup();
  for (const tagName of ['INPUT', 'SELECT', 'TEXTAREA']) {
    const e = press('5', { target: { tagName } });
    assert.equal(e.prevented, undefined);
  }
  press('Escape', { target: { tagName: 'INPUT' } });
  assert.equal(els.a.value, '');
});
