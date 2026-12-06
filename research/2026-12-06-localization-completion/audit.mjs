import fs from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';
import YAML from 'yaml';
const root = 'research/2026-12-06-localization-completion';
const origin = 'https://promiliaguide.com';
const pages = [];
for (const file of (await fs.readdir('dist', { recursive: true })).filter(f => f.endsWith('.html')).sort()) {
  const $ = load(await fs.readFile(path.join('dist', file), 'utf8'));
  pages.push({ route: '/' + file.replace(/index\.html$/, ''), lang: $('html').attr('lang'), title: $('title').text(), h1: $('h1').first().text(), canonical: $('link[rel=canonical]').attr('href'), noindex: ($('meta[name=robots]').attr('content') || '').includes('noindex'), alternates: $('link[hreflang]').map((_, el) => ({ lang: $(el).attr('hreflang'), href: $(el).attr('href') })).get(), options: $('.language-selector a').map((_, el) => ({ lang: $(el).attr('lang'), href: $(el).attr('href'), fallback: $(el).find('small').text() })).get(), crossLanguageLinks: $('main a[href]').map((_, el) => ({ href: $(el).attr('href'), lang: $(el).attr('lang'), text: $(el).text() })).get().filter(a => /^\/(ja|zh-hans|en)\//.test(a.href) && !a.href.startsWith('/' + ({'zh-Hans':'zh-hans',ja:'ja',en:'en'}[ $('html').attr('lang') ]) + '/')), faq: $('[data-faq-id]').length, detailSections: $('[data-entity-guide-section]').length });
}
const byRoute = new Map(pages.map(p => [p.route, p]));
const checks = [];
const check = (page, kind, passed, detail = '') => checks.push({ page, kind, passed: Boolean(passed), detail });
for (const p of pages) {
  const expectedLang = p.route.startsWith('/ja/') ? 'ja' : p.route.startsWith('/en/') || p.route === '/404.html' || p.route === '/' ? 'en' : 'zh-Hans';
  check(p.route, 'html-lang', p.lang === expectedLang);
  check(p.route, 'title', p.title.trim());
  check(p.route, 'h1', p.h1.trim());
  check(p.route, 'canonical-self', p.canonical === origin + (p.route === '/404.html' ? '/404/' : p.route));
  if (!p.noindex) {
    check(p.route, 'hreflang-self', p.alternates.some(a => a.lang === (p.route === '/' ? 'x-default' : p.lang) && a.href === p.canonical));
    check(p.route, 'hreflang-default', p.alternates.some(a => a.lang === 'x-default'));
  }
  check(p.route, 'hreflang-unique', new Set(p.alternates.map(a => a.lang)).size === p.alternates.length);
  for (const a of p.alternates) {
    const t = byRoute.get(new URL(a.href).pathname);
    check(p.route, 'alternate-target', t && !t.noindex, a.href);
    if (a.lang !== 'x-default') {
      check(p.route, 'alternate-language', t?.lang === a.lang, a.href);
      check(p.route, 'alternate-reciprocal', t?.alternates.some(b => b.lang === (p.route === '/' ? 'x-default' : p.lang) && b.href === p.canonical), a.href);
    }
  }
  for (const a of p.options) {
    const t = byRoute.get(new URL(a.href, origin).pathname);
    check(p.route, 'selector-language', t?.lang === a.lang, a.href);
    if (a.fallback) check(p.route, 'selector-explicit-home', /^\/(ja|zh-hans|en)\/$/.test(new URL(a.href, origin).pathname), a.href);
  }
  // Original regional proper nouns and quotations are allowed. A cross-language destination must be labeled.
  if (/^\/(ja|zh-hans|en)\//.test(p.route)) for (const a of p.crossLanguageLinks) check(p.route, 'cross-language-label', a.lang || /日本語|简体中文|Japanese|Chinese|中文|中国語|英語|English/.test(a.text), a.href + ' ' + a.text);
}
const guides = [];
for (const locale of ['zh-hans','ja','en']) for (const file of await fs.readdir(`src/content/guides/${locale}`)) {
  const [, front, body] = (await fs.readFile(`src/content/guides/${locale}/${file}`, 'utf8')).split(/^---\s*$/m);
  const d = YAML.parse(front); guides.push({ locale, contentId: d.contentId, revision: d.sourceRevision, translatedFromRevision: d.translatedFromRevision ?? null, status: d.status, headings: body.split('\n').filter(s => /^#{2,3} /.test(s)), sourceRefs: d.sourceRefs.length, claimRefs: (d.claimRefs || []).length });
}
for (const g of guides) {
  const original = guides.find(o => o.contentId === g.contentId && o.locale === 'zh-hans');
  check(g.locale + '/' + g.contentId, 'guide-revision', original && original.revision === g.revision && (g.locale === 'zh-hans' || g.translatedFromRevision === original.revision));
}
const failures = checks.filter(c => !c.passed);
const result = { date: '2026-12-06', scope: 'Production HTML structure and source metadata; implementation and semantic scope are in README.md. This is not a native-language human review or an external-source recrawl.', pages: pages.length, guides: guides.length, checks: checks.length, failures, locales: Object.fromEntries(['zh-Hans','ja','en'].map(lang => [lang, pages.filter(p => p.lang === lang).length])), inventory: pages, guideInventory: guides };
await fs.writeFile(root + '/audit.json', JSON.stringify(result, null, 2) + '\n');
const escape = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
await fs.writeFile(root + '/PAGES.md', '# 正式产物逐页矩阵\n\n由 `audit.mjs` 从正式 `dist/` 生成。结构通过不等于正文达到母语水平。每页的完整hreflang、选择器和跨语言链接见 `audit.json`。\n\n| URL | lang | 页面标题 | 索引 | 语言对应 | 本页发现 |\n| --- | --- | --- | --- | --- | --- |\n' + pages.map(p => '| ' + [p.route,p.lang,p.title,p.noindex?'noindex':'可索引',p.alternates.map(a=>a.lang).join(', ') || '无（noindex）',failures.filter(f=>f.page===p.route).map(f=>f.kind).join(', ') || '自动结构检查通过'].map(escape).join(' | ') + ' |').join('\n') + '\n');
console.log(JSON.stringify({ pages: pages.length, guides: guides.length, checks: checks.length, failures }, null, 2));
if (failures.length) process.exitCode = 1;
