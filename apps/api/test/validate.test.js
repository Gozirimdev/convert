import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseAmount } from '../src/validate.js';

test('accepts positive decimals up to 7 places', () => {
  assert.equal(parseAmount('10'), '10');
  assert.equal(parseAmount('0.0000001'), '0.0000001');
  assert.equal(parseAmount('123.4567890'), '123.4567890');
});

test('rejects zero, negatives, and malformed values', () => {
  for (const value of ['0', '0.0000000', '-1', '1e5', '1.', '.5', '01', 'abc', '']) {
    assert.equal(parseAmount(value), null, `expected ${value} to be rejected`);
  }
});

test('rejects more than 7 decimals and non-strings', () => {
  assert.equal(parseAmount('1.00000001'), null);
  assert.equal(parseAmount(5), null);
  assert.equal(parseAmount(undefined), null);
});
