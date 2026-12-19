import { test, expect } from '@playwright/test';

test('global English answer precedes regional choices without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL });
  try {
    const page = await context.newPage();
    await page.goto('/en/guides/global-release/');
    const answer = page.locator('[data-release-answer]');
    await expect(answer).toContainText('summer 2027, subject to change');
    await expect(answer).toContainText('An exact release date has not been announced');
    const precedes = await page.locator('article').evaluate(article => Boolean(article.querySelector('[data-release-answer]')!.compareDocumentPosition(article.querySelector('[data-regional-gateway]')!) & Node.DOCUMENT_POSITION_FOLLOWING));
    expect(precedes).toBe(true);
    await expect(page.locator('.toc-desktop a[href="#english-release-answer"], .toc-mobile a[href="#english-release-answer"]')).toHaveCount(2);
  } finally { await context.close(); }
});

test('search-intent guides distinguish storage, Japanese Mac support and serial-code input', async ({ page }) => {
  await page.goto('/en/guides/requirements/');
  await expect(page.locator('h1')).toContainText('PC & Mobile Requirements');
  await expect(page.locator('.prose')).toContainText('not confirmed download or installed sizes');
  await expect(page.locator('.prose h2').filter({hasText:'Download size versus installed size'})).toBeVisible();
  await page.goto('/ja/guides/cloud-gaming/');
  await expect(page.locator('.prose h2').first()).toContainText('日本版');
  await expect(page.locator('.prose')).toContainText('Windows・Android・iOS');
  await page.goto('/ja/guides/redeem-codes/');
  await expect(page.locator('h1')).toContainText('シリアルコード');
  await expect(page.locator('.prose blockquote').first()).toContainText('現在も使用できるかは本ページでは確認していません');
  await expect(page.locator('.prose')).toContainText('設定→アカウント→引き換えコード');
  await expect(page.locator('.prose')).toContainText('2027年11月26日');
});

test('download guides separate client uninstall from account deletion and progress recovery', async ({ page }) => {
  const expected: Record<'ja' | 'zh-hans' | 'en', string[]> = {
    ja: ['アンインストールとゲームアカウントの削除は別の操作', '復元できるかは、確認した公式資料からは断定できません'],
    'zh-hans': ['卸载客户端与删除游戏账号是两种不同操作', '不能证明重新安装会自动恢复登录状态或角色数据'],
    en: ['Uninstalling a client and deleting a game account are different actions', 'do not establish that reinstalling automatically restores a login session or character data'],
  };
  for (const locale of ['ja', 'zh-hans', 'en'] as const) {
    await page.goto(`/${locale}/guides/download/`);
    await expect(page.locator('.prose')).toContainText(expected[locale][0]);
    await expect(page.locator('.prose')).toContainText(expected[locale][1]);
  }
});

test('Kibo guides expose region-scoped training supplies and Krisha routes', async ({ page }) => {
  for (const locale of ['zh-hans', 'ja', 'en']) {
    await page.goto(`/${locale}/systems/kibo/`);
    await expect(page.locator('#krisha-route-quick')).toBeAttached();
    await expect(page.locator('#potential-training')).toBeAttached();
    await expect(page.locator('.prose')).toContainText('No.196');
    await expect(page.locator('.prose')).toContainText('丰饶谷地');
    if (locale !== 'zh-hans') await expect(page.locator('.prose')).toContainText('ハーベストバレー南部');
  }
  await page.goto('/zh-hans/systems/kibo/#potential-training');
  await expect(page.locator('.prose')).toContainText('繁中公测攻略');
  await expect(page.locator('.prose')).toContainText('按版本更新');
});

test('Metsa has published bilingual gameplay guidance with attributed sources', async ({ page }) => {
  for (const locale of ['zh-hans', 'ja']) {
    await page.goto(`/${locale}/characters/metsa/`);
    await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
    await expect(page.locator('article[data-pagefind-body]')).toBeVisible();
    await expect(page.locator('[data-entity-guide-section]')).toHaveCount(7);
    await expect(page.locator('#combat-loop ol li')).toHaveCount(4);
    await expect(page.locator('#anima')).toContainText('木漏れ日の眼差し');
    await expect(page.locator('#equipment')).toContainText('慈悲の光');
    await expect(page.locator('#gameplay-sources a').first()).toHaveAttribute('href', 'https://game8.jp/azurpromilia/846242');
    await expect(page.locator('.entity-image')).toHaveAttribute('src', '/images/entities/characters/metsa-official.webp');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://promiliaguide.com/images/entities/characters/metsa-official.webp');
    await page.locator('nav[aria-label="攻略の目次"], nav[aria-label="攻略目录"]').getByRole('link').first().click();
    await expect(page).toHaveURL(/#combat-loop$/);
  }
});

test('Mofurine readers can follow the egg route and its Japan source on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  for (const locale of ['zh-hans', 'ja']) {
    await page.goto(`/${locale}/kibo/downybrinny/`);
    await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status', 'published');
    await expect(page).toHaveTitle(new RegExp(locale === 'ja' ? '入手方法' : '获取'));
    await page.locator('nav[aria-label="攻略の目次"], nav[aria-label="攻略目录"]').getByRole('link').nth(1).click();
    await expect(page).toHaveURL(/#egg$/);
    await expect(page.locator('#egg')).toContainText('恒光のモフリーネのタマゴ');
    await expect(page.locator('#egg')).toContainText('孵化ポスト');
    await expect(page.locator('#gameplay-sources a')).toHaveAttribute('href', 'https://appmedia.jp/azurpromilia/80610340');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test('search query variants for 楓糖, せれーしゃ, and Xiaoyu Kibo title are discoverable without altering canonicals', async ({ page }) => {
  await page.goto('/ja/characters/xiaoyu/');
  await expect(page).toHaveTitle(/塗山小玉の使い方.*キボ.*装備/);
  await expect(page.locator('.entity-facts')).toContainText('小玉');

  for (const locale of ['zh-hans', 'ja']) {
    await page.goto(`/${locale}/characters/maple/`);
    await expect(page.locator('.entity-facts')).toContainText('楓糖');
  }

  await page.goto('/ja/kibo/krisha/');
  await expect(page.locator('h1')).toContainText('セレーシャ');
  await expect(page.locator('.entity-facts')).toContainText('せれーしゃ');
});

test('GSC CTR optimizations preserve canonicals, title limits, and Japanese/English query intent', async ({ page }) => {
  await page.goto('/ja/systems/kibo/');
  await expect(page).toHaveTitle(/珍種のキボ.*モルフォーレ/);
  await expect(page.locator('h1')).not.toContainText('森彩灵蝶');
  expect(await page.title()).not.toContain('森彩灵蝶');

  await page.goto('/ja/kibo/downybrinny/');
  await expect(page).toHaveTitle(/モフリーネ.*珍種のキボ.*入手方法/);

  await page.goto('/ja/systems/combat/');
  await expect(page).toHaveTitle(/小玉の編成・装備ガイド.*大空の調べ/);
  await expect(page.locator('.prose a[href="/ja/characters/xiaoyu/"]').first()).toBeVisible();

  await page.goto('/ja/characters/xiaoyu/');
  await expect(page).toHaveTitle(/アズプロ 塗山小玉の使い方.*キボと装備/);

  await page.goto('/ja/guides/redeem-codes/');
  await expect(page).toHaveTitle(/アズールプロミリア.*引き換えコード/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /引換コード/);

  await page.goto('/ja/guides/banner-rules/');
  await expect(page).toHaveTitle(/すり抜けなし/);

  await page.goto('/ja/characters/metsa/');
  await expect(page).toHaveTitle(/アズプロ.*メーツァ.*メッツァ/);

  for (const [path, expected] of [
    ['/en/guides/global-release/', 'Global & SEA Release Date: Summer 2027 Target'],
    ['/en/guides/requirements/', 'File Size & Specs'],
    ['/en/guides/support/', 'Missing Character'],
    ['/en/faq/', 'Global Release, Download, Codes & Kibo'],
  ] as const) {
    await page.goto(path);
    const title = await page.title();
    expect(title).toContain(expected);
    expect([...title].length).toBeLessThanOrEqual(70);
  }
});

test('P0/P1/P2 content additions cover equipment inheritance, cloud gaming, Cabbird/Royle, language, account, milestones, and map limits', async ({ page }) => {
  await page.goto('/zh-hans/systems/equipment/');
  await expect(page).toHaveTitle(/装备获取与继承/);
  await expect(page.locator('.prose')).toContainText('武器工房');
  await expect(page.locator('.prose')).toContainText('継承');

  await page.goto('/ja/systems/equipment/');
  await expect(page).toHaveTitle(/装備の集め方と継承/);
  await expect(page.locator('.prose a[href="/ja/characters/xiaoyu/"]').first()).toBeVisible();

  await page.goto('/en/systems/equipment/');
  const enEqTitle = await page.title();
  expect(enEqTitle).toContain('Equipment Guide: Farming, Crafting & Inherit');
  expect([...enEqTitle].length).toBeLessThanOrEqual(70);

  await page.goto('/zh-hans/guides/cloud-gaming/');
  await expect(page).toHaveTitle(/蓝色星原云游戏/);

  await page.goto('/zh-hans/kibo/cabbird/');
  await expect(page).toHaveTitle(/Cabbird/);
  await page.goto('/ja/kibo/cabbird/');
  await expect(page).toHaveTitle(/Cabbird/);
  await page.goto('/ja/kibo/royle/');
  await expect(page).toHaveTitle(/アズプロ ロイレー/);

  await page.goto('/zh-hans/guides/global-release/');
  await expect(page.locator('.prose')).toContainText('汉化');

  await page.goto('/zh-hans/guides/support/');
  await expect(page.locator('.prose')).toContainText('换绑');
  await expect(page.locator('.prose')).toContainText('注销');

  await page.goto('/zh-hans/guides/getting-started/');
  await expect(page.locator('.prose')).toContainText('武器工房');
  await expect(page.locator('.prose')).toContainText('星识');

  await page.goto('/zh-hans/systems/kibo/');
  await expect(page.locator('.prose')).toContainText('素素地图');
  await expect(page.locator('.prose')).toContainText('未知气息');
});

test('2026-12-16 search-intent additions cover Dec 17 next banner, 6 sets, dedicated Kibo, mining ores, and Dec 31 event', async ({ page }) => {
  await page.goto('/ja/guides/banner-schedule/');
  await expect(page).toHaveTitle(/ガチャスケジュール.*源千代.*妖影斬り/);

  await page.goto('/en/guides/banner-schedule/');
  const enBannerTitle = await page.title();
  expect(enBannerTitle).toContain('Banner Schedule: Live Gen Chiyo & Pity');
  expect([...enBannerTitle].length).toBeLessThanOrEqual(70);

  await page.goto('/ja/systems/equipment/');
  await expect(page.locator('.prose')).toContainText('大空の調べ');
  await expect(page.locator('.prose')).toContainText('破陣の勇志');
  await expect(page.locator('.prose')).toContainText('武器');

  await page.goto('/ja/systems/kibo/');
  await expect(page.locator('.prose')).toContainText('専用キボ');
  await expect(page.locator('.prose a[href="/ja/kibo/royle/"]').first()).toBeVisible();

  await page.goto('/ja/characters/charle/');
  await expect(page).toHaveTitle(/アズプロ シャル/);

  await page.goto('/ja/systems/home/');
  await expect(page.locator('.prose')).toContainText('黄玉');
  await expect(page.locator('.prose')).toContainText('採掘施設');

  await page.goto('/ja/guides/resources/');
  await expect(page.locator('.prose')).toContainText('集まれ！キボの巣穴探索');
  await expect(page.locator('.prose')).toContainText('12月31日');
});

test('competitor-gap SEO additions cover tier-list, anima, Abby/Luruka, cooking, leveling, affinity, and glossary', async ({ page }) => {
  for (const locale of ['zh-hans', 'ja', 'en']) {
    await page.goto(`/${locale}/guides/tier-list/`);
    await expect(page.locator('.prose')).toContainText('SS / Tier 0');
    await expect(page.locator(`.prose a[href="/${locale}/characters/abby/"]`).first()).toBeVisible();
    await expect(page.locator(`.prose a[href="/${locale}/characters/luruka/"]`).first()).toBeVisible();

    await page.goto(`/${locale}/systems/anima/`);
    await expect(page.locator('.prose')).toContainText('破壊大王');
    await expect(page.locator('.prose')).toContainText('修行中');
  }

  await page.goto('/ja/systems/home/');
  await expect(page.locator('.prose')).toContainText('ポポクッキー（小）');
  await expect(page.locator('.prose')).toContainText('友愛団子');

  await page.goto('/ja/guides/getting-started/');
  await expect(page.locator('.prose')).toContainText('3,000 EXP');
  await expect(page.locator('.prose')).toContainText('親密度+150');

  await page.goto('/en/glossary/#abby');
  await expect(page.locator('#abby')).toBeVisible();
  await expect(page.locator('#anima')).toBeVisible();
});
