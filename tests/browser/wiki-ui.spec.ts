import { test, expect } from '@playwright/test';

test('Phase 1 Wiki Infobox, Quick Build strip, and work-rating bars render cleanly across locales at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });

  for (const locale of ['zh-hans', 'ja', 'en']) {
    // Characters: xiaoyu (no CV), charle (with CV), chiyo (live), dingxiang (Ver.1.1 preview)
    for (const id of ['xiaoyu', 'charle', 'chiyo', 'dingxiang']) {
      await page.goto(`/${locale}/characters/${id}/`);
      const infobox = page.locator('[data-wiki-infobox]');
      await expect(infobox).toBeVisible();
      await expect(infobox.locator('[data-rarity-badge]')).toContainText('5★');
      await expect(infobox.locator('[data-element-badge]').first()).toBeVisible();
      await expect(page.locator('[data-wiki-quick-build]')).toBeVisible();
      await expect(page.locator('[data-wiki-quick-build] .wiki-quick-card')).toHaveCount(4);
      if (id === 'charle') {
        await expect(page.locator('[data-entity-cv]')).toHaveCount(1);
        await expect(page.locator('[data-entity-cv]')).toContainText(/大西沙[织織]/);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }

    // Kibo: amalthea (work ratings), royle (mount speed)
    await page.goto(`/${locale}/kibo/amalthea/`);
    await expect(page.locator('[data-wiki-infobox]')).toBeVisible();
    await expect(page.locator('[data-wiki-infobox] [data-catalog-no]')).toContainText('No.197');
    await expect(page.locator('[data-work-ratings] [data-work-rating]')).toHaveCount(2);
    await expect(page.locator('[data-wiki-quick-build] .wiki-quick-card')).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    await page.goto(`/${locale}/kibo/royle/`);
    await expect(page.locator('[data-wiki-infobox]')).toContainText('1074');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }

  // Catalog directories show semantic element pills cleanly on 320px
  for (const path of ['/zh-hans/characters/', '/ja/kibo/']) {
    await page.goto(path);
    await expect(page.locator('[data-element-badge]').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }

  // About page uses dynamic counts (20 guides, 20 characters, 15 Kibo)
  await page.goto('/zh-hans/about/');
  await expect(page.locator('main')).toContainText('20');
  await expect(page.locator('main')).toContainText('20 名角色与 15 种奇波');
});

test('Phase 1 Wiki Infobox and Quick Build strip render in SSR without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/en/characters/charle/');
    await expect(page.locator('[data-wiki-infobox] [data-rarity-badge]')).toContainText('5★');
    await expect(page.locator('[data-entity-cv]')).toContainText('大西沙織');
    await expect(page.locator('[data-wiki-quick-build] .wiki-quick-card')).toHaveCount(4);
    await page.goto('/zh-hans/guides/banner-rules/');
    await page.locator('.search-shortcut').click();
    await expect(page).toHaveURL(/\/zh-hans\/search\/$/);
  } finally {
    await context.close();
  }
});

test('Phase 2 homepage Wiki dashboard, global command palette search, and TOC scrollspy', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  for (const locale of ['zh-hans', 'ja', 'en']) {
    await page.goto(`/${locale}/`);
    const board = page.locator('[data-wiki-dashboard]');
    await expect(board).toBeVisible();
    await expect(board.locator('[data-home-search] input')).toBeVisible();
    await expect(board.locator('[data-wiki-ticker] a')).toHaveCount(3);
    await expect(board.locator(`[data-wiki-ticker] a[href="/${locale}/guides/banner-schedule/"]`)).toBeVisible();
    await expect(board.locator('[data-wiki-roster-strip] [data-roster-card]')).toHaveCount(8);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }

  // Global command palette opens via shortcut button and Control+K / '/', searches Pagefind live, and closes with Escape
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/zh-hans/guides/banner-rules/');
  await page.locator('.search-shortcut').click();
  const dialog = page.locator('[data-quick-search]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('[data-quick-search-shortcuts] a')).toHaveCount(6);
  await dialog.locator('[data-quick-search-input]').fill('源千代');
  await expect(dialog.locator('[data-quick-search-results] a').first()).toBeVisible({ timeout: 15000 });
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();

  await page.goto('/en/guides/banner-rules/');
  await page.keyboard.press('Control+k');
  await expect(dialog).toBeVisible();
  await dialog.locator('[data-quick-search-input]').fill('Chiyo');
  await expect(dialog.locator('[data-quick-search-results] a').first()).toBeVisible({ timeout: 15000 });
  await dialog.locator('[data-quick-search-close]').click();
  await expect(dialog).not.toBeVisible();

  // Desktop TOC scrollspy tracks active heading
  await page.goto('/zh-hans/guides/resources/');
  await page.locator('#china-cycle-rewards').scrollIntoViewIfNeeded();
  await expect(page.locator('.toc-desktop a[aria-current="location"]')).toHaveCount(1);
});

test('Phase 3 multi-dimensional catalog views, region focus bar, and starlight dark mode', async ({ page, browser, baseURL }) => {
  await page.setViewportSize({ width: 320, height: 850 });

  // Character multi-dimensional filter + Card/Table toggle at 320px
  await page.goto('/zh-hans/characters/');
  const charRoot = page.locator('[data-character-practical-index]');
  await charRoot.locator('[data-char-element-filter]').selectOption('dark');
  await expect(charRoot.locator('[data-character-guide]:visible')).toHaveCount(4);
  await expect(charRoot.locator('[data-char-filter-status]')).toContainText('4');
  await charRoot.locator('[data-view-btn="table"]').click();
  await expect(charRoot.locator('[data-character-wiki-table]')).toBeVisible();
  await expect(charRoot.locator('[data-char-row]:visible')).toHaveCount(4);
  await expect(charRoot.locator('[data-char-row="chiyo"]')).toBeVisible();
  await expect(charRoot.locator('[data-char-row="dingxiang"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await charRoot.locator('[data-view-btn="cards"]').click();
  await charRoot.locator('[data-char-element-filter]').selectOption('all');

  // Kibo multi-dimensional filter + Table view at 320px
  await page.goto('/ja/kibo/');
  const kiboRoot = page.locator('[data-kibo-practical-index]');
  await kiboRoot.locator('[data-kibo-element-filter]').selectOption('light');
  await expect(kiboRoot.locator('[data-kibo-guide]:visible')).toHaveCount(5);
  await kiboRoot.locator('[data-view-btn="table"]').click();
  await expect(kiboRoot.locator('[data-kibo-wiki-table]')).toBeVisible();
  await expect(kiboRoot.locator('[data-kibo-row="royle"]')).toContainText('No.165A');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  // Regional Focus Bar folds opposite-region sections while preserving shared content
  await page.goto('/zh-hans/guides/resources/');
  const regionBar = page.locator('[data-region-focus]');
  await expect(regionBar).toBeVisible();
  await regionBar.locator('[data-region-btn="cn"]').click();
  await expect(regionBar.locator('[data-region-focus-status]')).not.toBeEmpty();
  await expect(page.locator('h2[id*="12月与1月活动期限"]')).toBeVisible();
  await expect(page.locator('h2[id*="日服首期活动"]')).not.toBeVisible();
  await regionBar.locator('[data-region-btn="all"]').click();
  await expect(regionBar.locator('[data-region-focus-status]')).toBeEmpty();
  await expect(page.locator('h2[id*="日服首期活动"]')).toBeVisible();

  // Starlight Dark Mode toggle & persistence across all three locales at 320px
  for (const locale of ['zh-hans', 'ja', 'en']) {
    await page.goto(`/${locale}/`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  const toggle = page.locator('[data-theme-toggle]');
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('[data-theme-toggle]').click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'dark');

  // Without JavaScript, RegionFocusBar stays hidden and all regional sections remain readable
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 320, height: 850 } });
  try {
    const offline = await context.newPage();
    await offline.goto('/zh-hans/guides/resources/');
    await expect(offline.locator('[data-region-focus]')).toBeHidden();
    await expect(offline.locator('#china-travel-pass')).toBeAttached();
  } finally {
    await context.close();
  }
});
