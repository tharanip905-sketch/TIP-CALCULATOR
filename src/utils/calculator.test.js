import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTipBreakdown,
  formatCopySummary,
  formatINR,
  parseBillInput,
  parsePeopleInput,
  parseTipInput,
  roundCurrency,
} from './calculator.js';

test('roundCurrency avoids floating point artifacts and negative zero', () => {
  assert.equal(roundCurrency(0.1 + 0.2), 0.3);
  assert.equal(roundCurrency(-5), 0);
  assert.equal(roundCurrency(Number.NaN), 0);
  assert.equal(roundCurrency(123.456), 123.46);
});

test('formatINR formats Indian Rupees cleanly', () => {
  assert.equal(formatINR(0), '₹0.00');
  assert.equal(formatINR(1500), '₹1,500.00');
  assert.equal(formatINR(125000.5), '₹1,25,000.50');
});

test('parseBillInput validates positive, empty, negative, and non-numeric values', () => {
  assert.deepEqual(parseBillInput(''), {
    value: 0,
    isValid: true,
    error: null,
    isEmpty: true,
  });

  const valid = parseBillInput('2450.75');
  assert.equal(valid.isValid, true);
  assert.equal(valid.value, 2450.75);
  assert.equal(valid.error, null);

  const negative = parseBillInput('-100');
  assert.equal(negative.isValid, false);
  assert.match(negative.error, /negative/i);

  const nonNumeric = parseBillInput('abc');
  assert.equal(nonNumeric.isValid, false);
  assert.match(nonNumeric.error, /valid numeric/i);
});

test('parseTipInput validates presets and custom tip inputs', () => {
  const preset = parseTipInput('', 15, false);
  assert.equal(preset.isValid, true);
  assert.equal(preset.value, 15);

  const customValid = parseTipInput('18.5', 15, true);
  assert.equal(customValid.isValid, true);
  assert.equal(customValid.value, 18.5);

  const customNegative = parseTipInput('-5', 15, true);
  assert.equal(customNegative.isValid, false);
  assert.match(customNegative.error, /negative/i);

  const customTooHigh = parseTipInput('150', 15, true);
  assert.equal(customTooHigh.isValid, false);
  assert.match(customTooHigh.error, /exceed 100%/i);
});

test('parsePeopleInput enforces whole numbers >= 1', () => {
  assert.equal(parsePeopleInput('4').value, 4);
  assert.equal(parsePeopleInput('4').isValid, true);

  assert.equal(parsePeopleInput('0').isValid, false);
  assert.equal(parsePeopleInput('-2').isValid, false);
  assert.equal(parsePeopleInput('2.5').isValid, false);
  assert.equal(parsePeopleInput('').isValid, false);
});

test('calculateTipBreakdown computes accurate totals and per-person splits', () => {
  const splitTwo = calculateTipBreakdown({
    billAmount: 2000,
    tipPercentage: 15,
    peopleCount: 2,
    isValid: true,
  });

  assert.deepEqual(splitTwo, {
    totalTip: 300,
    totalBill: 2300,
    tipPerPerson: 150,
    totalPerPerson: 1150,
  });

  const splitThree = calculateTipBreakdown({
    billAmount: 1000,
    tipPercentage: 15,
    peopleCount: 3,
    isValid: true,
  });

  assert.deepEqual(splitThree, {
    totalTip: 150,
    totalBill: 1150,
    tipPerPerson: 50,
    totalPerPerson: 383.33,
  });

  const invalid = calculateTipBreakdown({
    billAmount: -100,
    tipPercentage: 15,
    peopleCount: 2,
    isValid: false,
  });

  assert.deepEqual(invalid, {
    totalTip: 0,
    totalBill: 0,
    tipPerPerson: 0,
    totalPerPerson: 0,
  });
});

test('formatCopySummary outputs formatted summary text', () => {
  const summary = formatCopySummary({
    billAmount: 1000,
    tipPercentage: 10,
    peopleCount: 2,
    results: {
      totalTip: 100,
      totalBill: 1100,
      tipPerPerson: 50,
      totalPerPerson: 550,
    },
  });

  assert.match(summary, /Bill Amount: ₹1,000\.00/);
  assert.match(summary, /Tip \(10%\): ₹100\.00/);
  assert.match(summary, /Total Bill: ₹1,100\.00/);
  assert.match(summary, /Split Between: 2 people/);
  assert.match(summary, /Total \/ Person: ₹550\.00/);
});
