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

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calc-form');
    const result = document.getElementById('result');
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
        result.textContent = 'Result: ' + calculator[op](a, b);
      } catch (err) {
        result.textContent = 'Error: ' + err.message;
        result.classList.add('error');
      }
    });
  });
}
