function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}

const calculator = { add, subtract, multiply, divide };

if (typeof module !== 'undefined' && module.exports) {
  module.exports = calculator;
}

const KEY_OPS = { '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide' };
const NUMPAD_OPS = { Add: 'add', Subtract: 'subtract', Multiply: 'multiply', Divide: 'divide' };

// Reads the fields in `els` ({ a, b, op, result }), calculates and shows the result.
function calculate(els) {
  const a = parseFloat(els.a.value);
  const b = parseFloat(els.b.value);
  els.result.classList.remove('error');
  if (Number.isNaN(a) || Number.isNaN(b)) {
    els.result.textContent = 'Please enter two valid numbers';
    els.result.classList.add('error');
    return;
  }
  try {
    els.result.textContent = 'Result: ' + calculator[els.op.value](a, b);
  } catch (err) {
    els.result.textContent = 'Error: ' + err.message;
    els.result.classList.add('error');
  }
}

function clear(els) {
  els.a.value = '';
  els.b.value = '';
  els.op.value = 'add';
  els.result.textContent = '';
  els.result.classList.remove('error');
}

// Returns a keydown handler. Digits type into the first number until an operator
// key is pressed, then into the second number.
function createKeyHandler(els) {
  let enteringSecond = false;
  const isTyping = (t) => !!t && (['INPUT', 'SELECT', 'TEXTAREA'].includes(t.tagName) || t.isContentEditable);

  function onKeyDown(e) {
    if (isTyping(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    const field = enteringSecond ? els.b : els.a;
    const key = e.key;
    if (/^[0-9]$/.test(key)) {
      field.value += key;
    } else if (key === '.') {
      if (!field.value.includes('.')) field.value += '.';
    } else if (KEY_OPS[key] || NUMPAD_OPS[key]) {
      // A leading minus on an empty first number is a sign, not an operator.
      if (key === '-' && !enteringSecond && field.value === '') {
        field.value = '-';
      } else {
        els.op.value = KEY_OPS[key] || NUMPAD_OPS[key];
        enteringSecond = true;
      }
    } else if (key === 'Enter' || key === '=') {
      calculate(els);
    } else if (key === 'Escape') {
      clear(els);
      enteringSecond = false;
    } else {
      return;
    }
    e.preventDefault();
  }
  onKeyDown.reset = () => { enteringSecond = false; };
  return onKeyDown;
}

calculator.calculate = calculate;
calculator.clear = clear;
calculator.createKeyHandler = createKeyHandler;

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calc-form');
    const els = {
      a: document.getElementById('a'),
      b: document.getElementById('b'),
      op: document.getElementById('op'),
      result: document.getElementById('result'),
    };
    const onKeyDown = createKeyHandler(els);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      calculate(els);
    });
    document.getElementById('clear').addEventListener('click', () => {
      clear(els);
      onKeyDown.reset();
    });
    document.addEventListener('keydown', onKeyDown);
  });
}
