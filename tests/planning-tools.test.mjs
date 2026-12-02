import test from 'node:test';
import assert from 'node:assert/strict';
import { planOrder, planCapture } from '../src/lib/planning-tools.mjs';
import { advertising, advertisingPolicy } from '../src/lib/advertising.mjs';

test('order planning rounds whole batches and preserves the chosen ingredient reserve', () => {
  assert.deepEqual(planOrder({ target: 7, owned: 2, yieldPerBatch: 2, ingredientPerBatch: 3, stock: 10, reserve: 2 }), { missing: 5, batches: 3, ingredients: 9, extraIngredients: 1, surplus: 1, reservedShortfall: 0 });
  assert.deepEqual(planOrder({ target: 7, owned: 8, yieldPerBatch: 2, ingredientPerBatch: 3, stock: 1, reserve: 4 }), { missing: 0, batches: 0, ingredients: 0, extraIngredients: 3, surplus: 0, reservedShortfall: 3 });
  assert.equal(planOrder({ target: 2, owned: 0, yieldPerBatch: 1, ingredientPerBatch: 3, stock: 1, reserve: 4 }).extraIngredients, 9);
});

test('capture planning counts budgets rather than inventing capture probabilities', () => {
  assert.deepEqual(planCapture({ cards: 23, reserve: 8, perEncounter: 4 }), { spendable: 15, fullBudgets: 3, remainder: 3, reservedShortfall: 0 });
  assert.deepEqual(planCapture({ cards: 3, reserve: 8, perEncounter: 4 }), { spendable: 0, fullBudgets: 0, remainder: 0, reservedShortfall: 5 });
});

test('planning rejects missing, fractional, negative and unbounded counts', () => {
  for (const bad of [NaN, Infinity, -1, 1.5, 1_000_001, undefined, '2']) {
    assert.equal(planOrder({ target: bad, owned: 0, yieldPerBatch: 1, ingredientPerBatch: 1, stock: 0, reserve: 0 }), null);
    assert.equal(planCapture({ cards: bad, reserve: 0, perEncounter: 1 }), null);
  }
  assert.equal(planCapture({ cards: 2, reserve: 0, perEncounter: 0 }), null);
  assert.equal(planOrder({ target: 2, owned: 0, yieldPerBatch: 0, ingredientPerBatch: 1, stock: 0, reserve: 0 }), null);
});

test('indexable utilities and thin details cannot gain advertising eligibility', () => {
  assert.equal(advertising.enabled, false);
  assert.equal(advertising.publisherId, 'ca-pub-6337383259370503');
  assert.equal(advertising.adsTxt, 'google.com, pub-6337383259370503, DIRECT, f08c47fec0942fa0');
  assert.deepEqual(advertisingPolicy(), { eligible: false, loadAds: false });
  assert.equal(advertisingPolicy({ kind: 'utility', published: true }).eligible, false);
  assert.equal(advertisingPolicy({ kind: 'practical-entity', published: false }).eligible, false);
  for (const kind of ['guide', 'practical-entity']) {
    assert.deepEqual(advertisingPolicy({ kind, published: true }), { eligible: true, loadAds: false });
    assert.equal(advertisingPolicy({ kind, published: true, noindex: true }).eligible, false);
    assert.equal(advertisingPolicy({ kind, published: true, preview: true }).eligible, false);
  }
});
