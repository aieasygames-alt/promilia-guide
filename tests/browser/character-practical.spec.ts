import { test, expect } from '@playwright/test';

for (const locale of ['zh-hans', 'ja', 'en']) {
  test(`${locale} character guides connect teams, support and region-scoped Kibo`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.goto(`/${locale}/characters/`);
    const index = page.locator('[data-character-practical-index]');
    await expect(index.locator('[data-character-guide]')).toHaveCount(20);
    for (const id of ['xiaoyu', 'maple', 'protagonist', 'charle', 'cathbelle', 'lanko', 'chiyo', 'terara', 'abby', 'luruka', 'rubina', 'moren', 'nono', 'peipei', 'falanta', 'mitty', 'katal', 'dingxiang']) {
      const href = `/${locale}/characters/${id}/`;
      await index.locator(`[data-character-guide="${id}"] a[href="${href}"]`).click();
      if (locale === 'en') {
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        if (id === 'dingxiang') {
          await expect(page.locator('#kit-preview')).toBeVisible();
          await expect(page.locator('#team-prep')).toBeVisible();
          await expect(page.locator('#schedule')).toBeVisible();
          await expect(page.locator('[data-entity-cv]')).toContainText('湊みや');
        } else {
          await expect(page.locator('#rotation')).toBeVisible();
        }
        if (id === 'protagonist') await expect(page.locator('#equipment')).toBeVisible();
        if (id === 'charle') await expect(page.locator('#kibo-royle')).toBeVisible();
        if (id === 'cathbelle') await expect(page.locator('#equipment')).toBeVisible();
        if (id === 'lanko') await expect(page.locator('#rotation')).toBeVisible();
        if (id === 'chiyo') { await expect(page.locator('#equipment')).toBeVisible(); await expect(page.locator('#schedule')).toBeVisible(); await expect(page.locator('#selector-prep')).toBeVisible(); }
        if (id === 'terara') { await expect(page.locator('#rotation')).toBeVisible(); await expect(page.locator('#equipment')).toBeVisible(); }
        if (id === 'abby') { await expect(page.locator('#equipment')).toContainText('隙をつく影'); await expect(page.locator('[data-entity-cv]')).toContainText('長縄まりあ'); }
        if (id === 'luruka') { await expect(page.locator('#equipment')).toContainText('慈悲の光'); await expect(page.locator('[data-entity-cv]')).toContainText('指出毬亜'); }
        if (id === 'rubina') { await expect(page.locator('#equipment')).toContainText('秘刃の破勢'); await expect(page.locator('[data-entity-cv]')).toContainText('水樹奈々'); }
        if (id === 'moren') { await expect(page.locator('#equipment')).toContainText('大空の調べ'); await expect(page.locator('[data-entity-cv]')).toContainText('佐倉綾音'); }
        if (id === 'nono') { await expect(page.locator('#equipment')).toContainText('反復の楽章'); await expect(page.locator('[data-entity-cv]')).toContainText('岩井映美里'); }
        if (id === 'peipei') { await expect(page.locator('#equipment')).toContainText('修行中'); await expect(page.locator('[data-entity-cv]')).toContainText('小山内怜央'); }
        if (id === 'falanta') { await expect(page.locator('#equipment')).toContainText('鋒砕き'); await expect(page.locator('[data-entity-cv]')).toContainText('生天目仁美'); }
        if (id === 'mitty') { await expect(page.locator('#equipment')).toContainText('破陣の勇志'); await expect(page.locator('[data-entity-cv]')).toContainText('日高里菜'); }
        if (id === 'katal') { await expect(page.locator('#equipment')).toContainText('旅路の錬磨'); await expect(page.locator('[data-entity-cv]')).toContainText('宮下早紀'); }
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
        if (id === 'rubina') { await expect(page.locator('#equipment')).toContainText('秘刃の破勢'); await expect(page.locator('[data-entity-cv]')).toContainText(/水[樹树]奈[々奈]/); }
        if (id === 'moren') { await expect(page.locator('#equipment')).toContainText('大空の調べ'); await expect(page.locator('[data-entity-cv]')).toContainText(/佐[倉仓][綾绫]音/); }
        if (id === 'nono') { await expect(page.locator('#equipment')).toContainText('反復の楽章'); await expect(page.locator('[data-entity-cv]')).toContainText(/岩井映美里/); }
        if (id === 'peipei') { await expect(page.locator('#equipment')).toContainText('修行中'); await expect(page.locator('[data-entity-cv]')).toContainText(/小山内怜央/); }
        if (id === 'falanta') { await expect(page.locator('#equipment')).toContainText('鋒砕き'); await expect(page.locator('[data-entity-cv]')).toContainText(/生天目仁美/); }
        if (id === 'mitty') { await expect(page.locator('#equipment')).toContainText('破陣の勇志'); await expect(page.locator('[data-entity-cv]')).toContainText(/日高里菜/); }
        if (id === 'katal') { await expect(page.locator('#equipment')).toContainText('旅路の錬磨'); await expect(page.locator('[data-entity-cv]')).toContainText(/[宫宮]下早[纪紀]/); }
        if (id === 'dingxiang') { await expect(page.locator('#kit-preview')).toBeVisible(); await expect(page.locator('#team-prep')).toBeVisible(); await expect(page.locator('#schedule')).toBeVisible(); await expect(page.locator('[data-entity-cv]')).toContainText('湊みや'); }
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
