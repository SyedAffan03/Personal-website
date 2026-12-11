import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quote } from './quote.js';

test('discount applies before tax', () => {
  assert.equal(quote({ hours: 10, rate: 20, discountPct: 10, taxPct: 20 }).total, 216);
});
test('bad input counts as zero', () => {
  assert.equal(quote({ hours: -5, rate: 'abc' }).total, 0);
});
