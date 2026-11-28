import { calculateTip } from './calculator.mjs';

const form = document.querySelector('#calculator');
const error = document.querySelector('#error');
const results = document.querySelector('#results');
const tip = document.querySelector('#tip');
const total = document.querySelector('#total');

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function formatCents(cents) {
  const wholeDollars = dollars.format(cents / 100n);
  const fraction = String(cents % 100n).padStart(2, '0');
  return wholeDollars.slice(0, -2) + fraction;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const inputs = new FormData(form);
  let calculation;

  try {
    calculation = calculateTip(inputs.get('bill'), inputs.get('percentage'));
  } catch (validationError) {
    if (!(validationError instanceof RangeError)) {
      throw validationError;
    }
    results.hidden = true;
    tip.textContent = '';
    total.textContent = '';
    error.textContent = validationError.message;
    return;
  }

  error.textContent = '';
  tip.textContent = formatCents(calculation.tipCents);
  total.textContent = formatCents(calculation.totalCents);
  results.hidden = false;
});
