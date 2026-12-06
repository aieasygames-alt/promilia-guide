import { test, expect } from '@playwright/test';

test('guide language switching reaches the corresponding topic and reaches a published individual English guide', async ({ page }) => {
  await page.goto('/ja/systems/kibo/');
  await page.locator('.language-selector summary').click();
  await page.locator('.language-selector a[lang="en"]').click();
  await expect(page).toHaveURL(/\/en\/systems\/kibo\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#finding-mofurine-and-japan-phantom-beasts')).toHaveCount(1);
  const japanese = page.locator('.prose a[lang="ja"][href="/ja/kibo/downybrinny/"]').first();
  await expect(japanese).toContainText('Japanese');
  await japanese.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await page.locator('.language-selector summary').click();
  const fallback = page.locator('.language-selector a[lang="en"]');
  await expect(fallback).toHaveAttribute('href', '/en/kibo/downybrinny/');
  await expect(fallback.locator('small')).toHaveCount(0);
  await fallback.click();
  await expect(page.locator('[data-entity-guide-section]')).toHaveCount(4);
});

test('localized FAQ links to scoped evidence and retains readable narrow-screen content', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  for (const locale of ['zh-hans', 'ja', 'en']) {
    await page.goto(`/${locale}/faq/#q-daily-reset`);
    const answer = page.locator('#q-daily-reset');
    await expect(answer).toHaveAttribute('open', '');
    await expect(answer).toContainText('04:00');
    await expect(answer.locator('a')).toHaveAttribute('href', `/${locale}/guides/resources/`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  }
  await page.goto('/ja/kibo/cabbird/');
  await expect(page.locator('main')).toContainText('進化前のキャベッコ');
  await expect(page.locator('main')).not.toContainText('工具座標');
  await expect(page.locator('main')).not.toContainText('後綴り');
});

test('new English FAQ answers and original-language acquisition links work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/en/faq/');
  for (const id of ['region-language', 'verify-error', 'pull-budget', 'materials', 'duplicate-kibo', 'daily-reset']) {
    const answer = page.locator(`#q-${id}`);
    await answer.locator('summary').click();
    await expect(answer.locator('div')).toBeVisible();
    await expect(answer.locator('a')).toHaveAttribute('href', /^\/en\//);
  }
  await page.goto('/en/systems/combat/');
  await expect(page.locator('a[href="/ja/kibo/downybrinny/"][lang="ja"]').first()).toContainText('Japanese');
  await context.close();
});
