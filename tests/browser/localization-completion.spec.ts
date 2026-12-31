import {test,expect} from '@playwright/test';
const details=[['characters','xiaoyu',6],['characters','maple',5],['characters','metsa',7],['characters','anais',5],['characters','charle',5],['characters','protagonist',5],['characters','cathbelle',5],['characters','lanko',5],['characters','chiyo',5],['characters','terara',5],['characters','abby',5],['characters','luruka',5],['characters','rubina',5],['characters','moren',5],['characters','nono',5],['characters','peipei',5],['characters','falanta',5],['characters','mitty',5],['characters','katal',5],['characters','dingxiang',4],['kibo','phantomfly',5],['kibo','krisha',6],['kibo','downybrinny',4],['kibo','mokoon',5],['kibo','cabbird',5],['kibo','vespervamp',5],['kibo','royle',5],['kibo','amalthea',5],['kibo','flunefy',5],['kibo','bluda',4],['kibo','nebulion',5],['kibo','gokukimen',5],['kibo','kokuhakumuan',5],['kibo','mukakyubi',5],['kibo','giganshaura',5]] as const;
test('all twenty English details have sources, loaded images and reciprocal language targets',async({page})=>{
 for(const [kind,id,sections] of details){
  await page.goto(`/en/${kind}/${id}/`);await expect(page.locator('html')).toHaveAttribute('lang','en');await expect(page.locator('[data-entity-guide-section]')).toHaveCount(sections);await expect(page.locator('#gameplay-sources a').first()).toBeVisible();await expect(page.locator('[data-region-scope]')).toBeVisible();
  await expect.poll(()=>page.locator('.entity-image').evaluate((img:HTMLImageElement)=>img.complete&&img.naturalWidth>0)).toBe(true);
  expect(await page.locator('.entity-media figcaption').evaluate(node=>getComputedStyle(node).position)).toBe('static');
  for(const [lang,locale]of [['zh-Hans','zh-hans'],['ja','ja'],['en','en']])await expect(page.locator(`.language-selector a[lang="${lang}"]`)).toHaveAttribute('href',`/${locale}/${kind}/${id}/`);
 }
 await page.goto('/en/kibo/krisha/');await expect(page.locator('#video')).toContainText('04:49');await expect(page.locator('#names')).toContainText('English client name');
 await page.goto('/ja/characters/symphoria/');await page.locator('.language-selector summary').click();await expect(page.locator('.language-selector a[lang="en"]')).toHaveAttribute('href','/en/');await expect(page.locator('.language-selector a[lang="en"] small')).toHaveText('ホーム');
});
test('English filter defaults to all regions and keeps selected region across all three languages',async({page})=>{
 await page.goto('/en/guides/download/');const matrix=page.locator('[data-distribution]');await expect(matrix.locator('[data-region-filter]')).toHaveValue('all');await expect(matrix.locator('[data-channel]:visible')).toHaveCount(6);await expect(matrix).not.toContainText('待核验');
 await matrix.locator('[data-region-filter]').selectOption('jp');await matrix.locator('[data-platform-filter]').selectOption('ios');await expect(matrix.locator('[data-channel]:visible')).toHaveCount(1);await expect(matrix.locator('[data-distribution-count]')).toHaveText('1 entry shown');await expect(matrix.locator('[data-channel="jp-ios"]')).toContainText('UTC+9');
 await page.locator('.language-selector summary').click();await page.locator('.language-selector a[lang="ja"]').click();await expect(page.locator('[data-platform-filter]')).toHaveValue('ios');await expect(page.locator('[data-region-filter]')).toHaveValue('jp');await page.locator('.language-selector summary').click();await page.locator('.language-selector a[lang="en"]').click();await expect(page).toHaveURL(/region=jp.*platform=ios/);await expect(page.locator('[data-region-filter]')).toHaveValue('jp');
});
test('localized names, terminology, updates and new FAQ entries work on narrow screens',async({page})=>{
 for(const width of [320,768]){await page.setViewportSize({width,height:850});for(const locale of ['ja','en']){await page.goto(`/${locale}/glossary/`);await expect(page.locator('[data-term]')).toHaveCount(58);await expect(page.locator('.brand-local-name').first()).toHaveText(locale==='ja'?'アズールプロミリア':'Azur Promilia');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);}}
 await page.goto('/en/updates/');await expect(page.locator('[data-guide-update]')).toHaveCount(55);await page.locator('a[href="/en/characters/anais/"]').click();await expect(page.locator('#charged-attacks')).toBeVisible();
 await page.goto('/ja/characters/anais/');await expect(page.locator('[data-entity-cv]')).toContainText('薄井友里');
 await page.goto('/ja/systems/home/#japan-cooking-potaufeu');await expect(page.locator('#japan-cooking-potaufeu')).toBeAttached();await expect(page.locator('main')).toContainText('ポカポカポトフ');
 await page.goto('/en/faq/#q-character-skill');await expect(page.locator('#q-character-skill')).toHaveAttribute('open','');
});
test('English search finds individual practical guides',async({page})=>{
 for(const [query,path]of [['Metsa','characters/metsa'],['Krisha','kibo/krisha'],['Downybrinny','kibo/downybrinny']]){await page.goto(`/en/search/?q=${query}`);const link=page.locator(`.search-results a[href="/en/${path}/"]`);await expect(link).toBeVisible({timeout:15000});await link.click();await expect(page.locator('[data-entity-detail]')).toHaveAttribute('data-detail-status','published');}
});
test('English distribution, details and terminology retain no-JavaScript access',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false});try{const page=await context.newPage();await page.goto('/en/guides/platforms/');await expect(page.locator('[data-distribution-controls]')).toBeHidden();await expect(page.locator('[data-channel]:visible')).toHaveCount(6);await page.goto('/en/kibo/cabbird/');await expect(page.locator('#ranch-eggs')).toBeVisible();await page.goto('/en/glossary/#krisha');await page.locator('#krisha summary').click();await expect(page.locator('#krisha details a').first()).toBeVisible();}finally{await context.close();}
});
