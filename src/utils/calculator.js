export const TIP_PRESETS = [5, 10, 15, 20, 25];

export const DEFAULT_CALCULATOR_STATE = {
  billInput: '',
  selectedPreset: 15,
  customTipInput: '',
  isCustomTip: false,
  peopleInput: '1',
};

const MAX_BILL_AMOUNT = 10_000_000;
const MAX_TIP_PERCENTAGE = 100;
const MAX_PEOPLE_COUNT = 100;

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Rounds a positive finite monetary value to 2 decimal places.
 */
export function roundCurrency(value) {
  if (!Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Formats a numeric amount in Indian Rupees (₹) with Indian digit grouping.
 */
export function formatINR(amount) {
  return inrFormatter.format(roundCurrency(amount));
}

/**
 * Validates and parses the bill amount input string.
 */
export function parseBillInput(rawValue) {
  const trimmed = String(rawValue ?? '').trim();

  if (trimmed === '') {
    return { value: 0, isValid: true, error: null, isEmpty: true };
  }

  if (trimmed.startsWith('-')) {
    return {
      value: 0,
      isValid: false,
      error: 'Bill amount cannot be negative. Please enter ₹0 or more.',
      isEmpty: false,
    };
  }

  if (!/^\d*\.?\d*$/.test(trimmed) || trimmed === '.') {
    return {
      value: 0,
      isValid: false,
      error: 'Please enter a valid numeric bill amount (e.g., 1250 or 1250.50).',
      isEmpty: false,
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return {
      value: 0,
      isValid: false,
      error: 'Please enter a valid finite bill amount.',
      isEmpty: false,
    };
  }

  if (parsed > MAX_BILL_AMOUNT) {
    return {
      value: 0,
      isValid: false,
      error: 'Bill amount cannot exceed ₹1,00,00,000.',
      isEmpty: false,
    };
  }

  return { value: parsed, isValid: true, error: null, isEmpty: false };
}

/**
 * Validates and resolves the active tip percentage from preset or custom input.
 */
export function parseTipInput(rawCustomTip, selectedPreset, isCustomTip) {
  if (!isCustomTip) {
    const safePreset =
      Number.isFinite(selectedPreset) && selectedPreset >= 0 ? selectedPreset : 0;
    return { value: safePreset, isValid: true, error: null, isEmpty: false };
  }

  const trimmed = String(rawCustomTip ?? '').trim();

  if (trimmed === '') {
    return { value: 0, isValid: true, error: null, isEmpty: true };
  }

  if (trimmed.startsWith('-')) {
    return {
      value: 0,
      isValid: false,
      error: 'Tip percentage cannot be negative.',
      isEmpty: false,
    };
  }

  if (!/^\d*\.?\d*$/.test(trimmed) || trimmed === '.') {
    return {
      value: 0,
      isValid: false,
      error: 'Please enter a valid tip percentage (e.g., 12 or 18.5).',
      isEmpty: false,
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return {
      value: 0,
      isValid: false,
      error: 'Please enter a valid tip percentage.',
      isEmpty: false,
    };
  }

  if (parsed > MAX_TIP_PERCENTAGE) {
    return {
      value: 0,
      isValid: false,
      error: `Tip percentage cannot exceed ${MAX_TIP_PERCENTAGE}%.`,
      isEmpty: false,
    };
  }

  return { value: parsed, isValid: true, error: null, isEmpty: false };
}

/**
 * Validates and parses the number of people splitting the bill.
 */
export function parsePeopleInput(rawPeople) {
  const trimmed = String(rawPeople ?? '').trim();

  if (trimmed === '') {
    return {
      value: 1,
      isValid: false,
      error: 'Number of people must be at least 1.',
    };
  }

  if (trimmed.startsWith('-')) {
    return {
      value: 1,
      isValid: false,
      error: 'Number of people cannot be negative.',
    };
  }

  if (!/^\d+$/.test(trimmed)) {
    return {
      value: 1,
      isValid: false,
      error: 'Please enter a whole number of people (1 or more).',
    };
  }

  const parsed = Number.parseInt(trimmed, 10);
  if (parsed < 1) {
    return {
      value: 1,
      isValid: false,
      error: 'At least 1 person is required to split the bill.',
    };
  }

  if (parsed > MAX_PEOPLE_COUNT) {
    return {
      value: MAX_PEOPLE_COUNT,
      isValid: false,
      error: `Split count cannot exceed ${MAX_PEOPLE_COUNT} people.`,
    };
  }

  return { value: parsed, isValid: true, error: null };
}

/**
 * Computes total tip, total bill, tip per person, and total per person.
 * Returns zeroed results when inputs are invalid or bill is zero.
 */
export function calculateTipBreakdown({
  billAmount,
  tipPercentage,
  peopleCount,
  isValid = true,
}) {
  if (
    !isValid ||
    !Number.isFinite(billAmount) ||
    !Number.isFinite(tipPercentage) ||
    !Number.isFinite(peopleCount) ||
    billAmount <= 0 ||
    tipPercentage < 0 ||
    peopleCount < 1
  ) {
    return {
      totalTip: 0,
      totalBill: 0,
      tipPerPerson: 0,
      totalPerPerson: 0,
    };
  }

  const totalTip = roundCurrency((billAmount * tipPercentage) / 100);
  const totalBill = roundCurrency(billAmount + totalTip);
  const tipPerPerson = roundCurrency(totalTip / peopleCount);
  const totalPerPerson = roundCurrency(totalBill / peopleCount);

  return {
    totalTip,
    totalBill,
    tipPerPerson,
    totalPerPerson,
  };
}

/**
 * Formats a shareable plain-text receipt summary for clipboard copy.
 */
export function formatCopySummary({
  billAmount,
  tipPercentage,
  peopleCount,
  results,
}) {
  const personLabel = peopleCount === 1 ? 'person' : 'people';

  return [
    'TipSplit ₹ — Bill Summary',
    '──────────────────────────',
    `Bill Amount: ${formatINR(billAmount)}`,
    `Tip (${tipPercentage}%): ${formatINR(results.totalTip)}`,
    `Total Bill: ${formatINR(results.totalBill)}`,
    `Split Between: ${peopleCount} ${personLabel}`,
    `Tip / Person: ${formatINR(results.tipPerPerson)}`,
    `Total / Person: ${formatINR(results.totalPerPerson)}`,
  ].join('\n');
}
