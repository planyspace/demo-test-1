function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}

const THEME_KEY = 'theme';

function nextTheme(theme) {
  return theme === 'dark' ? 'light' : 'dark';
}

function loadTheme(storage) {
  try {
    return storage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch (e) {
    return 'light';
  }
}

function saveTheme(storage, theme) {
  try {
    storage.setItem(THEME_KEY, theme);
  } catch (e) {
    // Storage unavailable (e.g. private mode): the choice just won't persist.
  }
}

const calculator = { add, subtract, multiply, divide, nextTheme, loadTheme, saveTheme };

if (typeof module !== 'undefined' && module.exports) {
  module.exports = calculator;
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    const applyTheme = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      toggle.textContent = theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
    };
    let theme = loadTheme(window.localStorage);
    applyTheme(theme);
    toggle.addEventListener('click', () => {
      theme = nextTheme(theme);
      applyTheme(theme);
      saveTheme(window.localStorage, theme);
    });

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
