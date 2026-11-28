function parseHundredths(input, label) {
  const value = input.trim();
  if (!value) {
    throw new RangeError(`Enter ${label}.`);
  }
  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(value)) {
    throw new RangeError(`Enter ${label} as a nonnegative number with up to two decimal places.`);
  }

  const [whole, fraction = ''] = value.split('.');
  return BigInt(whole || '0') * 100n + BigInt(fraction.padEnd(2, '0'));
}

export function calculateTip(bill, percentage) {
  const billCents = parseHundredths(bill, 'a bill amount');
  const percentageHundredths = parseHundredths(percentage, 'a tip percentage');
  // A percentage in hundredths scales the bill by 1/10,000.
  const tipCents = (billCents * percentageHundredths + 5000n) / 10000n;
  return { tipCents, totalCents: billCents + tipCents };
}
