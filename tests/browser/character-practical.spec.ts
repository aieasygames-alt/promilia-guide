import { test, expect } from '@playwright/test';

for (const locale of ['zh-hans', 'ja', 'en']) {
  test(`${locale} character guides connect teams, support and region-scoped Kibo`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.goto(`/${locale}/characters/`);
    const index = page.locator('[data-character-practical-index]');
    await expect(index.locator('[data-character-guide]')).toHaveCount(4);
    for (const [id, anchor] of [['xiaoyu', 'xiaoyu-build'], ['maple', 'maple-support']]) {
      const href = `/${locale}/characters/${id}/`;
      await index.locator(`[data-character-guide="${id}"] a[href="${href}"]`).click();
      if (locale === 'en') {
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.locator('#rotation')).toBeVisible();
        await page.locator('.language-selector summary').click();
        await expect(page.locator(`.language-selector a[href="/ja/characters/${id}/"]`)).toBeVisible();
      } else {
        await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
        await expect(page.locator('#rotation')).toContainText(id === 'maple' ? 'ニャンニャンラッシュ' : '縁結び');
        const img = page.locator('.entity-image');
        await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
        expect(await img.evaluate((i: HTMLImageElement) => Math.abs(i.naturalWidth / i.naturalHeight - 16 / 9))).toBeLessThan(0.01);
        await page.locator(`.related-list a[href="/${locale}/kibo/phantomfly/"]`).click();
        await expect(page.locator('#japan-route')).toContainText('FURY');
        await expect(page.locator('#names')).toContainText('No.171');
        await expect(page.locator('#names')).toContainText('phantomfly');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.goto(`/${locale}/characters/`);
    }
  });
}

test('individual character search uses localized names and opens the reviewed guide', async ({ page }) => {
  for (const [locale, query, id] of [['zh-hans', '枫糖', 'maple'], ['ja', '塗山小玉', 'xiaoyu']]) {
    await page.goto(`/${locale}/search/?q=${encodeURIComponent(query)}`);
    const result = page.locator(`.search-results a[href="/${locale}/characters/${id}/"]`);
    await expect(result).toBeVisible({ timeout: 15000 });
    await result.click();
    await expect(page.locator('#rotation')).toBeVisible();
    if (await page.locator('.preview-bar').count()) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    } else {
      await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute('content', /noindex/);
    }
  }
});
