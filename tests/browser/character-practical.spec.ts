import { test, expect } from '@playwright/test';

for (const locale of ['zh-hans', 'ja', 'en']) {
  test(`${locale} character guides connect teams, support and region-scoped Kibo`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.goto(`/${locale}/characters/`);
    const index = page.locator('[data-character-practical-index]');
    await expect(index.locator('[data-character-guide]')).toHaveCount(12);
    for (const id of ['xiaoyu', 'maple', 'protagonist', 'charle', 'cathbelle', 'lanko', 'chiyo', 'terara', 'abby', 'luruka']) {
      const href = `/${locale}/characters/${id}/`;
      await index.locator(`[data-character-guide="${id}"] a[href="${href}"]`).click();
      if (locale === 'en') {
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.locator('#rotation')).toBeVisible();
        if (id === 'protagonist') await expect(page.locator('#equipment')).toBeVisible();
        if (id === 'charle') await expect(page.locator('#kibo-royle')).toBeVisible();
        if (id === 'cathbelle') await expect(page.locator('#equipment')).toBeVisible();
        if (id === 'lanko') await expect(page.locator('#rotation')).toBeVisible();
        if (id === 'chiyo') { await expect(page.locator('#equipment')).toBeVisible(); await expect(page.locator('#schedule')).toBeVisible(); await expect(page.locator('#selector-prep')).toBeVisible(); }
        if (id === 'terara') { await expect(page.locator('#rotation')).toBeVisible(); await expect(page.locator('#equipment')).toBeVisible(); }
        if (id === 'abby') { await expect(page.locator('#equipment')).toContainText('隙をつく影'); await expect(page.locator('[data-entity-cv]')).toContainText('長縄まりあ'); }
        if (id === 'luruka') { await expect(page.locator('#equipment')).toContainText('慈悲の光'); await expect(page.locator('[data-entity-cv]')).toContainText('指出毬亜'); }
        await page.locator('.language-selector summary').click();
        await expect(page.locator(`.language-selector a[href="/ja/characters/${id}/"]`)).toBeVisible();
      } else {
        await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
        if (id === 'maple' || id === 'xiaoyu') await expect(page.locator('#rotation')).toContainText(id === 'maple' ? 'ニャンニャンラッシュ' : '縁結び');
        if (id === 'protagonist') await expect(page.locator('#equipment')).toContainText('旅路の錬磨');
        if (id === 'charle') await expect(page.locator('#kibo-royle')).toContainText('ロイレー');
        if (id === 'cathbelle') await expect(page.locator('#equipment')).toContainText('鋒砕き');
        if (id === 'lanko') await expect(page.locator('#rotation')).toContainText('木棺');
        if (id === 'chiyo') { await expect(page.locator('#rotation')).toBeVisible(); await expect(page.locator('#equipment')).toContainText('妖影斬り'); await expect(page.locator('#schedule')).toContainText('焔心を秘めし刀'); await expect(page.locator('#selector-prep')).toContainText('蘭香子'); }
        if (id === 'terara') { await expect(page.locator('#rotation')).toContainText('炎舞'); await expect(page.locator('#equipment')).toContainText('大空の調べ'); await expect(page.locator('[data-entity-cv]')).toContainText('ファイルーズあい'); }
        if (id === 'abby') { await expect(page.locator('#equipment')).toContainText('隙をつく影'); await expect(page.locator('[data-entity-cv]')).toContainText(/[长長][縄绳]/); }
        if (id === 'luruka') { await expect(page.locator('#equipment')).toContainText('慈悲の光'); await expect(page.locator('[data-entity-cv]')).toContainText(/指出/); }
        const img = page.locator('.entity-image');
        await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
        if (id === 'xiaoyu' || id === 'maple') {
          expect(await img.evaluate((i: HTMLImageElement) => Math.abs(i.naturalWidth / i.naturalHeight - 16 / 9))).toBeLessThan(0.01);
          await page.locator(`.related-list a[href="/${locale}/kibo/phantomfly/"]`).click();
          await expect(page.locator('#japan-route')).toContainText('FURY');
          await expect(page.locator('#names')).toContainText('No.171');
          await expect(page.locator('#names')).toContainText('phantomfly');
        }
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
