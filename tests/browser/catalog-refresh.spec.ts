import { test, expect } from '@playwright/test';

for (const locale of ['zh-hans', 'ja', 'en']) {
  test(`${locale} practical-use filter connects new Kibo to the correct language`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.goto(`/${locale}/kibo/`);
    const index = page.locator('[data-kibo-practical-index]');
    const filter = index.locator('[data-kibo-purpose-filter]');
    await filter.selectOption('farm');
    await expect(index.locator('[data-kibo-guide]:visible')).toHaveCount(6);
    await expect(index.locator('[data-kibo-purpose-status]')).toContainText('6');
    for (const id of ['mokoon', 'cabbird']) {
      const href = `/${locale}/kibo/${id}/`;
      await index.locator(`[data-kibo-guide="${id}"] a[href="${href}"]`).click();
      if (locale === 'en') {
        await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
        await expect(page.locator('#gameplay-sources a').first()).toBeVisible();
      } else {
        await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
        await expect(page.locator('#gameplay-sources a')).not.toHaveCount(0);
        await expect(page.locator(id === 'mokoon' ? '#china-route' : '#identity')).toContainText(id === 'mokoon' ? '00:47' : '13A');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.goto(`/${locale}/kibo/`);
      await page.locator('[data-kibo-purpose-filter]').selectOption('farm');
    }
    await filter.selectOption('travel');
    await expect(index.locator('[data-kibo-guide]:visible')).toHaveCount(3);
    await expect(index.locator('[data-kibo-guide="phantomfly"]')).toBeVisible();
    await filter.selectOption('all');
    await expect(index.locator('[data-kibo-guide]:visible')).toHaveCount(10);
    await page.goto(`/${locale}/characters/`);
    await expect(page.locator('[data-china-character-names] li')).toHaveCount(12);
    await expect(page.locator('[data-china-character-names] time')).toHaveAttribute('datetime', '2026-12-06');
    const href = `/${locale}/characters/anais/`;
    await page.locator(`[data-character-guide="anais"] a[href="${href}"]`).click();
    await expect(page).toHaveURL(url => url.pathname + url.hash === href);
    await expect(page.locator('#charged-attacks')).toBeVisible();
    await expect(page.locator('[data-entity-cv]')).toContainText('薄井友里');
    await page.goto(`/${locale}/characters/cathbelle/`);
    await expect(page.locator('[data-entity-cv]')).toContainText('小清水');
  });
}

for (const [locale, kiboName, characterName] of [['zh-hans', '摩空球', '艾妮丝'], ['ja', 'モーキュン', 'アニス']]) {
  test(`${locale} search opens published practical details and their source boundaries`, async ({ page }) => {
    for (const [query, path, anchor] of [[kiboName, 'kibo/mokoon', 'care'], ['13A', 'kibo/cabbird', 'identity'], [characterName, 'characters/anais', 'charged-attacks']]) {
      await page.goto(`/${locale}/search/?q=${encodeURIComponent(query)}`);
      const link = page.locator(`.search-results a[href="/${locale}/${path}/"]`);
      await expect(link).toBeVisible({ timeout: 15000 });
      await link.click();
      await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
      await expect(page.locator(`#${anchor}`)).toBeVisible();
    }
  });
}

test('without JavaScript all five practical Kibo remain available in each language', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL, viewport: { width: 320, height: 850 } });
  try {
    const page = await context.newPage();
    for (const locale of ['zh-hans', 'ja', 'en']) {
      await page.goto(`/${locale}/kibo/`);
      await expect(page.locator('[data-kibo-purpose-controls]')).toBeHidden();
      await expect(page.locator('[data-kibo-guide]:visible')).toHaveCount(10);
      const href = `/${locale}/kibo/cabbird/`;
      await page.locator(`[data-kibo-guide="cabbird"] a[href="${href}"]`).click();
      await expect(page).toHaveURL(url => url.pathname + url.hash === href);
      await expect(page.locator('#ranch-eggs')).toBeVisible();
    }
  } finally { await context.close(); }
});
