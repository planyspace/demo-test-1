function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}

const calculator = { add, subtract, multiply, divide };

const SYMBOLS = { add: '+', subtract: '−', multiply: '×', divide: '÷' };

// Keeps only the most recent `limit` entries, newest first.
function createHistory(limit = 5) {
  const items = [];
  return {
    add(a, op, b, result) {
      items.unshift(`${a} ${SYMBOLS[op] || op} ${b} = ${result}`);
      if (items.length > limit) items.length = limit;
    },
    entries() { return items.slice(); },
    clear() { items.length = 0; },
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ...calculator, createHistory };
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calc-form');
    const result = document.getElementById('result');
    const historyList = document.getElementById('history');
    const history = createHistory(5);
    const renderHistory = () => {
      historyList.replaceChildren(...history.entries().map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      }));
    };
    document.getElementById('clear-history').addEventListener('click', () => {
      history.clear();
      renderHistory();
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const a = parseFloat(document.getElementById('a').value);
      const b = parseFloat(document.getElementById('b').value);
      const op = document.getElementById('op').value;
      result.classList.remove('error');
      if (Number.isNaN(a) || Number.isNaN(b)) {
        result.textContent = 'Please enter two valid numbers';
        result.classList.add('error');
        return;
      }
      try {
        const value = calculator[op](a, b);
        result.textContent = 'Result: ' + value;
        history.add(a, op, b, value);
        renderHistory();
      } catch (err) {
        result.textContent = 'Error: ' + err.message;
        result.classList.add('error');
      }
    });
  });
}
