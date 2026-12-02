import { test, expect } from '@playwright/test';

for (const locale of ['zh-hans', 'ja', 'en']) {
  test(`${locale}: privacy is discoverable, localized and outside guide search`, async ({ page }) => {
    await page.goto(`/${locale}/`);
    await page.locator(`footer a[href="/${locale}/privacy/"]`).click();
    await expect(page.locator('html')).toHaveAttribute('lang', locale === 'zh-hans' ? 'zh-Hans' : locale);
    await expect(page.locator('[data-advertising-status="disabled"]')).toBeVisible();
    await expect(page.locator('body')).toHaveAttribute('data-pagefind-ignore', 'all');
    await expect(page.locator('body')).toHaveAttribute('data-ad-eligible', 'false');
    await expect(page.locator('#advertising a')).toHaveCount(3);
    const email = page.locator('.private-contact a');
    await expect(email).toHaveAttribute('href', 'mailto:minigameuser3@gmail.com');
    await expect(email).toContainText('minigameuser3@gmail.com');
    await expect(page.locator('script[src*="googlesyndication"],ins.adsbygoogle')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.goto(locale === 'en' ? '/en/#corrections' : `/${locale}/contact/`);
    await expect(page.locator('.private-contact a')).toHaveAttribute('href', 'mailto:minigameuser3@gmail.com');
  });

  test(`${locale}: order and capture calculations update, invalidate stale results and reset`, async ({ page }) => {
    await page.goto(`/${locale}/systems/home/`);
    const order = page.locator('[data-planner="home"]');
    for (const [name, value] of Object.entries({ target: 7, owned: 2, yieldPerBatch: 2, ingredientPerBatch: 3, stock: 10, reserve: 2 })) await order.locator(`[name="${name}"]`).fill(String(value));
    await order.locator('button[type="submit"]').click();
    await expect(order.locator('[data-result="extraIngredients"]')).toHaveText('1');
    await expect(order.locator('[data-result="batches"]')).toHaveText('3');
    await order.locator('[name="owned"]').fill('7');
    await expect(order.locator('.planner-results')).toBeHidden();
    await order.locator('button[type="submit"]').click();
    await expect(order.locator('[data-result="batches"]')).toHaveText('0');
    await order.locator('button[type="reset"]').click();
    await expect(order.locator('[name="target"]')).toHaveValue('');
    await expect(order.locator('.planner-results')).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.goto(`/${locale}/systems/kibo/`);
    const capture = page.locator('[data-planner="capture"]');
    for (const [name, value] of Object.entries({ cards: 23, reserve: 8, perEncounter: 4 })) await capture.locator(`[name="${name}"]`).fill(String(value));
    await capture.locator('button[type="submit"]').click();
    await expect(capture.locator('[data-result="spendable"]')).toHaveText('15');
    await expect(capture.locator('[data-result="fullBudgets"]')).toHaveText('3');
    await expect(capture.locator('[data-result="remainder"]')).toHaveText('3');
    await page.goto(`/${locale}/systems/combat/`);
    await expect(page.locator('[data-planner="combat"] details')).toHaveCount(4);
    await page.locator('[data-planner="combat"] summary').first().click();
    await expect(page.locator('[data-planner="combat"] details').first()).toHaveAttribute('open', '');
  });
}

test('planning examples and combat choices work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL });
  try {
    const page = await context.newPage();
    for (const locale of ['zh-hans', 'ja', 'en']) {
      await page.goto(`/${locale}/systems/home/`);
      await expect(page.locator('.planner-form')).toBeHidden();
      await expect(page.locator('.planner-example')).toBeVisible();
      await page.goto(`/${locale}/systems/combat/`);
      await page.locator('[data-planner="combat"] summary').first().click();
      await expect(page.locator('[data-planner="combat"] details').first().locator('ol')).toBeVisible();
    }
  } finally { await context.close(); }
});
