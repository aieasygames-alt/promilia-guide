const count = (value) => Number.isSafeInteger(value) && value >= 0 && value <= 1_000_000;

export function planOrder({ target, owned, yieldPerBatch, ingredientPerBatch, stock, reserve }) {
  if (![target, owned, stock, reserve].every(count) || ![yieldPerBatch, ingredientPerBatch].every(value => count(value) && value > 0)) return null;
  const missing = Math.max(0, target - owned);
  const batches = Math.ceil(missing / yieldPerBatch);
  const ingredients = batches * ingredientPerBatch;
  return {
    missing, batches, ingredients,
    extraIngredients: Math.max(0, ingredients + reserve - stock),
    surplus: batches * yieldPerBatch - missing,
    reservedShortfall: Math.max(0, reserve - stock),
  };
}

export function planCapture({ cards, reserve, perEncounter }) {
  if (![cards, reserve].every(count) || !count(perEncounter) || perEncounter < 1) return null;
  const spendable = Math.max(0, cards - reserve);
  return { spendable, fullBudgets: Math.floor(spendable / perEncounter), remainder: spendable % perEncounter, reservedShortfall: Math.max(0, reserve - cards) };
}
