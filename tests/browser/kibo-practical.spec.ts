import { test, expect } from '@playwright/test';

for (const locale of ['zh-hans', 'ja', 'en']) {
  test(`${locale} Kibo catalog opens practical routes and keeps artwork links distinct`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.goto(`/${locale}/kibo/`);
    const index = page.locator('[data-kibo-practical-index]');
    await expect(index.locator('[data-kibo-guide]')).toHaveCount(15);
    for (const id of ['phantomfly', 'krisha', 'downybrinny', 'vespervamp', 'royle', 'amalthea', 'flunefy', 'bluda', 'nebulion', 'gokukimen', 'kokuhakumuan', 'mukakyubi', 'giganshaura']) {
      const href = `/${locale}/kibo/${id}/`;
      if (['phantomfly', 'krisha', 'downybrinny'].includes(id)) {
        await expect(page.locator(`[data-kibo-introduction="${id}"] a[href="${href}"]`)).toBeVisible();
      }
      await index.locator(`[data-kibo-guide="${id}"] a[href="${href}"]`).click();
      if (locale === 'en') {
        await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
        await expect(page.locator('#gameplay-sources a').first()).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        if (id === 'vespervamp') await expect(page.locator('#flight')).toBeVisible();
        if (id === 'royle') await expect(page.locator('#unlock')).toBeVisible();
        if (id === 'amalthea') await expect(page.locator('#location-weekly')).toBeVisible();
        if (id === 'flunefy') await expect(page.locator('#evolution')).toBeVisible();
        if (id === 'bluda') await expect(page.locator('#water-buff')).toBeVisible();
        if (id === 'nebulion') await expect(page.locator('#spawn-schedule')).toBeVisible();
        if (id === 'gokukimen') await expect(page.locator('#evolution')).toBeVisible();
        if (id === 'kokuhakumuan') await expect(page.locator('#crit-aura')).toContainText('9.5%');
        if (id === 'mukakyubi') await expect(page.locator('#fire-stacks')).toBeVisible();
        if (id === 'giganshaura') await expect(page.locator('#mount-speed')).toContainText('907');
      } else {
        await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
        await expect(page.locator('#gameplay-sources a').first()).toBeVisible();
        await expect.poll(() => page.locator('.entity-image').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
        if (id === 'krisha') {
          await expect(page.locator('#video')).toContainText('04:49');
          await expect(page.locator('#video')).toContainText('05:46');
          await expect(page.locator('#names')).toContainText('KRISHA');
        }
        if (id === 'phantomfly') await expect(page.locator('#saddle ol li')).toHaveCount(3);
        if (id === 'downybrinny') await expect(page.locator('#check-before-spending')).toBeVisible();
        if (id === 'vespervamp') await expect(page.locator('#flight')).toContainText('690');
        if (id === 'royle') await expect(page.locator('#unlock')).toContainText('Lv.6');
        if (id === 'amalthea') await expect(page.locator('#location-weekly')).toContainText('メルトレイク');
        if (id === 'flunefy') await expect(page.locator('#evolution')).toContainText('Lv.60');
        if (id === 'bluda') { await expect(page.locator('#location-evolution')).toContainText('ハーベストバレー'); await expect(page.locator('#water-buff')).toContainText('29%'); }
        if (id === 'nebulion') await expect(page.locator('#spawn-schedule')).toContainText('芽吹の谷');
        if (id === 'gokukimen') await expect(page.locator('#evolution')).toContainText('Lv.60');
        if (id === 'kokuhakumuan') await expect(page.locator('#crit-aura')).toContainText('9.5%');
        if (id === 'mukakyubi') await expect(page.locator('#fire-stacks')).toBeVisible();
        if (id === 'giganshaura') await expect(page.locator('#mount-speed')).toContainText('907');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.goto(`/${locale}/kibo/`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('search finds the new individual guides in their source language', async ({ page }) => {
  for (const [locale, query, id] of [['zh-hans', '森彩灵蝶', 'phantomfly'], ['ja', 'セレーシャ', 'krisha']]) {
    await page.goto(`/${locale}/search/?q=${encodeURIComponent(query)}`);
    await expect(page.locator(`.search-results a[href="/${locale}/kibo/${id}/"]`)).toBeVisible({ timeout: 15000 });
  }
});
