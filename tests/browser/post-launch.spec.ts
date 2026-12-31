import { test, expect } from '@playwright/test';

test('post-launch guides expose regional evidence, event dates and community attribution across languages', async ({ page }) => {
  for (const locale of ['zh-hans', 'ja', 'en']) {
    await page.goto(`/${locale}/guides/banner-rules/`);
    const prose = page.locator('.prose');
    await expect(prose).toContainText('0.800%');
    await expect(prose).toContainText('1.200%');
    await expect(prose).toContainText('1.716%');
    await expect(prose.locator('a[href="https://azurpromilia.jp/news/5225"]').first()).toBeVisible();
    await expect(prose.locator('a[href="https://azurpromilia.manjuu.com/home/news/detail/913156502976598016"]')).toBeVisible();
    await page.locator('.language-selector summary').click();
    await expect(page.locator('.language-selector a[lang="en"]')).toHaveAttribute('href', '/en/guides/banner-rules/');
    await page.goto(`/${locale}/guides/resources/`);
    await expect(page.locator('.prose')).toContainText('凪いだ一日');
    await expect(page.locator('.prose')).toContainText('600');
    await page.goto(`/${locale}/guides/download/`);
    await expect(page.locator('.prose a[href="https://www.taptap.cn/moment/875190460434352579"]')).toBeVisible();
    await page.goto(`/${locale}/guides/requirements/`);
    await expect(page.locator('.prose a[href="https://www.taptap.cn/moment/875181885217573464"]')).toBeVisible();
  }
});

test('evergreen banner schedule shows active Gen Chiyo banners, archives launch Xiaoyu banners and calculates pity carryover', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  for (const locale of ['zh-hans', 'ja', 'en']) {
    await page.goto(`/${locale}/guides/banner-schedule/`);
    const board = page.locator('[data-banner-schedule]');
    await expect(board).toBeVisible();
    await expect(board.locator('[data-banner-id="xiaoyu-char-1"]')).toContainText(locale === 'zh-hans' ? '涂山小玉' : '塗山小玉');
    await expect(board.locator('[data-banner-id="chiyo-char-1"]')).toContainText('源千代');
    await expect(board.locator('[data-banner-id="chiyo-char-1"]')).toContainText('焔心を秘めし刀');
    await expect(board.locator('[data-banner-id="chiyo-anima-1"]')).toContainText('妖影斬り');
    await expect(board.locator('[data-banner-id="dingxiang-char-preview"]')).toContainText('丁香');
    await expect(board.locator('[data-deadline-strip] [data-deadline-id="chiyo-phase-end"]')).toBeVisible();
    await expect(board.locator('[data-deadline-strip] [data-deadline-id="ver11-launch"]')).toBeVisible();
    await expect(board.locator('[data-banner-countdown]').first()).toBeVisible();
    await expect(board.locator('[data-banner-countdown]').first()).not.toBeEmpty();
    await expect(board.locator(`a[href="/${locale}/characters/xiaoyu/"]`)).toBeVisible();
    await expect(board.locator(`a[href="/${locale}/characters/chiyo/"]`)).toBeVisible();
    await expect(board.locator(`a[href="/${locale}/characters/dingxiang/"]`)).toBeVisible();

    const calc = board.locator('[data-pity-calculator]');
    await calc.locator('select[name="poolKind"]').selectOption('character');
    await calc.locator('input[name="currentPity"]').fill('40');
    await calc.locator('input[name="tickets"]').fill('35');
    await calc.locator('button[type="submit"]').click();
    await expect(calc.locator('[data-pity-result="remaining"]')).toHaveText('50');
    await expect(calc.locator('[data-pity-result="shortfall"]')).toHaveText('15');
    await expect(calc.locator('[data-pity-result="surplus"]')).toHaveText('0');

    await calc.locator('select[name="poolKind"]').selectOption('anima');
    await calc.locator('input[name="currentPity"]').fill('30');
    await calc.locator('input[name="tickets"]').fill('70');
    await calc.locator('button[type="submit"]').click();
    await expect(calc.locator('[data-pity-result="remaining"]')).toHaveText('50');
    await expect(calc.locator('[data-pity-result="shortfall"]')).toHaveText('0');
    await expect(calc.locator('[data-pity-result="surplus"]')).toHaveText('20');

    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    await page.goto(`/${locale}/characters/chiyo/`);
    await expect(page.locator('[data-entity-cv]')).toContainText('M・A・O');
    await expect(page.locator('#equipment')).toContainText('妖影斬り');
    await expect(page.locator('#schedule')).toContainText('焔心を秘めし刀');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    await page.goto(`/${locale}/`);
    await expect(page.locator('[data-wiki-dashboard] [data-banner-countdown]').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('countdown badges stay hidden without JavaScript while schedule deadlines remain readable', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto('/zh-hans/guides/banner-schedule/');
    await expect(page.locator('[data-banner-countdown]').first()).toBeHidden();
    await expect(page.locator('[data-deadline-strip]')).toContainText('源千代');
  } finally {
    await context.close();
  }
});
