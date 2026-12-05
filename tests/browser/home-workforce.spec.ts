import { test, expect } from '@playwright/test';

for (const locale of ['zh-hans', 'ja', 'en']) {
  test(`${locale}: manual workforce checks vacancies, duplicate individuals, capacity and reset`, async ({ page }) => {
    await page.goto(`/${locale}/systems/home/`);
    const tool = page.locator('[data-workforce]');
    const output = tool.locator('[data-workforce-results]');
    const status = tool.locator('[role="status"]');
    const initial = await status.innerText();
    await tool.locator('[type="submit"]').click();
    await expect(output).toBeHidden();
    await expect(status).not.toHaveText(initial);
    await tool.locator('[name="capacity"]').fill('2');
    const first = tool.locator('fieldset').first();
    await first.locator('[name="station"]').fill('Mill');
    await first.locator('[name="needed"]').fill('2');
    await first.locator('[name="assigned"]').fill('Dulu A, dulu a');
    await first.locator('[name="candidates"]').fill('<img src=x onerror=alert(1)>');
    await tool.locator('[data-add]').click();
    const second = tool.locator('fieldset').nth(1);
    await second.locator('[name="station"]').fill('Care');
    await second.locator('[name="needed"]').fill('1');
    await second.locator('[name="assigned"]').fill('Dulu A，Dulu B\nDulu C');
    await tool.locator('[type="submit"]').click();
    await expect(output).toBeVisible();
    const summary = output.locator(':scope > p');
    await expect(summary.nth(0)).toHaveText(/: 3$/); // total demand
    await expect(summary.nth(1)).toHaveText(/: 3$/); // distinct labels across jobs
    await expect(summary.nth(2)).toHaveText(/: 1$/); // demand above capacity
    await expect(summary.nth(3)).toHaveText(/: 1$/); // distinct assigned above capacity
    await expect(summary.nth(4)).toHaveText(/: Dulu A$/);
    await expect(output.locator('li').first().locator('p').first()).toHaveText(/: 1$/); // local vacancy, duplicates do not fill it
    await expect(output.locator('li').nth(1).locator('p').nth(1)).toHaveText(/: 2$/); // local extras
    await expect(output.locator('img')).toHaveCount(0);
    await expect(output).toContainText('<img src=x onerror=alert(1)>');
    await first.locator('[name="needed"]').fill('1.5');
    await expect(output).toBeHidden();
    await tool.locator('[type="submit"]').click();
    await expect(output).toBeHidden();
    await first.locator('[name="needed"]').fill('0');
    await second.locator('[data-remove]').click();
    await expect(tool.locator('fieldset')).toHaveCount(1);
    await tool.locator('[type="reset"]').click();
    await expect(tool.locator('[name="capacity"]')).toHaveValue('');
    await expect(tool.locator('fieldset')).toHaveCount(1);
    await expect(tool.locator('[name="station"]')).toHaveValue('');
    await expect(output).toBeHidden();
    // Zero is a valid user-supplied capacity and demand, not a missing input.
    await tool.locator('[name="capacity"]').fill('0');
    await tool.locator('[name="station"]').fill('Paused');
    await tool.locator('[name="needed"]').fill('0');
    await tool.locator('[type="submit"]').click();
    await expect(output).toBeVisible();
    await expect(output.locator(':scope > p').nth(0)).toHaveText(/: 0$/);
    await page.setViewportSize({ width: 320, height: 740 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(tool.locator('button[type="submit"]')).toBeVisible();
    await expect(page.locator('#china-home-jobs')).toHaveCount(1);
    await expect(page.locator('#china-care-jobs')).toHaveCount(1);
    await expect(page.locator('#china-ranch-materials')).toHaveCount(1);
  });
}

test('workforce has a manual fallback without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL });
  try {
    const page = await context.newPage();
    for (const locale of ['zh-hans', 'ja', 'en']) {
      await page.goto(`/${locale}/systems/home/`);
      const tool = page.locator('[data-workforce]');
      await expect(tool.locator('form')).toBeHidden();
      await expect(tool.locator('noscript')).toBeVisible();
      await expect(page.locator('#china-home-jobs')).toHaveCount(1);
    }
  } finally { await context.close(); }
});
