import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateTip } from './calculator.mjs';

test('calculates the tip and total on $50 at 20%', () => {
  assert.deepEqual(calculateTip('50.00', '20'), { tipCents: 1000n, totalCents: 6000n });
});

test('accepts a zero percent tip', () => {
  assert.deepEqual(calculateTip('50', '0'), { tipCents: 0n, totalCents: 5000n });
});

test('rounds a half-cent tip up before calculating the total', () => {
  assert.deepEqual(calculateTip('.05', '10'), { tipCents: 1n, totalCents: 6n });
});

test('supports fractional percentages and rounds below half a cent down', () => {
  assert.deepEqual(calculateTip('1', '12.49'), { tipCents: 12n, totalCents: 112n });
});

test('rejects blank and negative inputs for either field', () => {
  for (const invalid of ['', '   ', '-1']) {
    assert.throws(() => calculateTip(invalid, '20'), /bill amount/);
    assert.throws(() => calculateTip('50', invalid), /tip percentage/);
  }
});

test('rejects malformed numbers and excess precision', () => {
  for (const invalid of ['1e2', '1.001', 'NaN', '1,000']) {
    assert.throws(() => calculateTip(invalid, '20'), RangeError);
    assert.throws(() => calculateTip('50', invalid), RangeError);
  }
});
