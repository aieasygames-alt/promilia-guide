import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { readEntries } from '../scripts/content-validation.mjs';
import { readEditorialData } from '../scripts/editorial-data.mjs';
import { guideSchema } from '../src/lib/editorial-schema.mjs';
import { entities } from '../src/data/entities.ts';
import { entityCategory } from '../src/lib/entity-category.mjs';
import { resolveQuestions, officialAnnouncements } from '../src/lib/content-navigation.mjs';

const groups = JSON.parse(await readFile(new URL('../src/data/faq.json', import.meta.url), 'utf8'));
const englishGroups = JSON.parse(await readFile(new URL('../src/data/english-faq.json', import.meta.url), 'utf8'));
const entries = (await readEntries()).map(entry => ({ ...entry, data: guideSchema.parse(entry.data) }));
const { sources, claims } = await readEditorialData();
const context = { entries, sources, claims };

test('English FAQ answers resolve to English guides and stop exposing withdrawn reward evidence', () => {
  const resolved = resolveQuestions(englishGroups, 'en', context).flatMap(group => group.questions);
  assert.equal(resolved.length, 39);
  assert.equal(new Set(resolved.map(question => question.id)).size, resolved.length);
  assert.ok(resolved.every(question => question.available && question.href.startsWith('/en/')));
  const withdrawn = sources.map(source => source.id === 'jp-kibo-adventure-rules-2026-11-21' ? { ...source, status: 'unavailable' } : source);
  const affected = resolveQuestions(englishGroups, 'en', { ...context, sources: withdrawn }).flatMap(group => group.questions).find(question => question.id === 'kibo-rewards');
  assert.equal(affected.available, false);
  assert.equal(affected.href, null);
});

test('FAQ entries have unique anchors, both languages, current claim pins and real guide targets', () => {
  const ids = groups.flatMap(group => [group.id, ...group.questions.map(question => `q-${question.id}`)]);
  assert.equal(new Set(ids).size, ids.length);
  for (const locale of ['zh-hans', 'ja']) for (const group of resolveQuestions(groups, locale, context)) {
    assert.ok(group.title[locale]);
    for (const question of group.questions) {
      assert.ok(question.question[locale] && question.answer[locale]);
      assert.ok(question.available, `${locale}/${question.id} has a stale dependency or missing guide`);
      assert.ok(question.href.startsWith(`/${locale}/`));
    }
  }
});

test('reset FAQ in all languages withdraws when the travel-pass evidence is unavailable', () => {
  const withdrawn = sources.map(source => source.id === 'cn-travel-pass-2026-12-06' ? { ...source, status: 'unavailable' } : source);
  for (const locale of ['zh-hans', 'ja', 'en']) {
    const questions = locale === 'en' ? englishGroups : groups;
    const answer = resolveQuestions(questions, locale, { ...context, sources: withdrawn }).flatMap(group => group.questions).find(question => question.id === 'daily-reset');
    assert.equal(answer.available, false, locale);
    assert.equal(answer.href, null);
  }
});

test('FAQ suppresses stale answers when a pinned claim changes or loses its source', () => {
  const question = groups.flatMap(group => group.questions).find(question => question.id === 'opening');
  const fixture = [{ id: 'start', title: {}, questions: [question] }];
  const changed = claims.map(claim => claim.id === 'jp-opening-time' ? { ...claim, revision: claim.revision + 1 } : claim);
  assert.equal(resolveQuestions(fixture, 'ja', { ...context, claims: changed })[0].questions[0].available, false);
  const lost = sources.map(source => source.id === 'jp-launch-faq-2026-11-24' ? { ...source, status: 'unavailable' } : source);
  const result = resolveQuestions(fixture, 'ja', { ...context, sources: lost })[0].questions[0];
  assert.equal(result.available, false);
  assert.equal(result.href, null);
});

test('cloud FAQ withdraws regional time and Mac guidance when the launch source is lost', () => {
  const withdrawn = sources.map(source => source.id === 'cn-cloud-launch-2026-11-26' ? { ...source, status: 'unavailable' } : source);
  for (const [locale, questions] of [['zh-hans', groups], ['ja', groups], ['en', englishGroups]]) {
    const cloud = resolveQuestions(questions, locale, { ...context, sources: withdrawn }).find(group => group.id === 'cloud');
    assert.equal(cloud.questions.length, 3);
    assert.ok(cloud.questions.every(question => !question.available && question.href === null));
  }
});

test('FAQ cannot route public answers to draft articles or missing translations', () => {
  const fixture = [{ id: 'test', title: {}, questions: [groups[0].questions[1]] }];
  const draft = entries.map(entry => entry.data.locale === 'ja' && entry.data.contentId === 'getting-started' ? { ...entry, data: { ...entry.data, status: 'draft' } } : entry);
  assert.equal(resolveQuestions(fixture, 'ja', { ...context, entries: draft })[0].questions[0].available, false);
  assert.equal(resolveQuestions(fixture, 'ja', { ...context, entries: [] })[0].questions[0].href, null);
});

test('Metsa and Symphoria belong to the same region despite different language spellings', () => {
  assert.equal(entityCategory(entities.find(entity => entity.id === 'metsa')), 'roselansa');
  assert.equal(entityCategory(entities.find(entity => entity.id === 'symphoria')), 'roselansa');
  assert.equal(entityCategory({ kind: 'character', origin: { ja: 'ローズランサ' } }), 'roselansa');
  assert.equal(entityCategory({ kind: 'kibo', classification: { ja: '幻生類' } }), 'phantom');
});

test('announcement feed consolidates repeated URLs and sorts by original publication date', () => {
  const rows = officialAnnouncements([
    { id: 'original', kind: 'official', status: 'verified', url: 'https://example.org/news/1/', publishedAt: '2026-11-20', checkedAt: '2026-11-20' },
    { id: 'recheck', kind: 'official', status: 'verified', url: 'https://example.org/news/1', publishedAt: '2026-11-20', checkedAt: '2026-11-24' },
    { id: 'new', kind: 'official', status: 'verified', url: 'https://example.org/news/2', publishedAt: '2026-11-24', checkedAt: '2026-11-24' },
    { id: 'unavailable', kind: 'official', status: 'unavailable', url: 'https://example.org/news/3', publishedAt: '2026-11-25' },
  ]);
  assert.deepEqual(rows.map(source => source.id), ['new', 'recheck']);
});
