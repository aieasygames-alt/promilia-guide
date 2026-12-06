import { readFile } from 'node:fs/promises';
import { readEntries } from './content-validation.mjs';
import { readEditorialData } from './editorial-data.mjs';
import { guideSchema } from '../src/lib/editorial-schema.mjs';
import { entities } from '../src/data/entities.ts';
import { isPublishable } from '../src/lib/editorial.mjs';
import { isEntityCatalogPublishable, isEntityDetailPublishable } from '../src/lib/entity-publication.mjs';
import { resolveQuestions } from '../src/lib/content-navigation.mjs';
import { contentRoutes } from '../src/data/content-routes.ts';

const entries = (await readEntries()).map(entry => ({ ...entry, data: guideSchema.parse(entry.data) }));
const { sources, claims } = await readEditorialData();
const groups = JSON.parse(await readFile(new URL('../src/data/faq.json', import.meta.url), 'utf8'));
const englishPlan = JSON.parse(await readFile(new URL('../src/data/english-release-plan.json', import.meta.url), 'utf8'));
const englishQuestions = JSON.parse(await readFile(new URL('../src/data/english-faq.json', import.meta.url), 'utf8'));
const englishAnswers = resolveQuestions(englishQuestions, 'en', { entries, sources, claims }).flatMap(group => group.questions);
const launchPool = JSON.parse(await readFile(new URL('../src/data/launch-character-pool.json', import.meta.url), 'utf8'));
const launchKibo = JSON.parse(await readFile(new URL('../src/data/launch-kibo.json', import.meta.url), 'utf8'));
const launchCatalogCoverage = { standardPoolNames: launchPool.fiveStar.length + launchPool.fourStar.length, kiboIntroductionImages: launchKibo.introductions.length, kiboNameOnlyPreviews: launchKibo.nameOnly.length, scope: 'China official sources; original regional names, not total implementation counts' };
const allTopics = contentRoutes.flatMap(group => group.topics);
const result = {
  mode: process.env.CONTENT_PREVIEW === 'true' ? 'preview' : 'production',
  locales: Object.fromEntries(['zh-hans', 'ja'].map(locale => {
    const localized = entries.filter(({ data }) => data.locale === locale);
    const published = entries.filter(({ data }) => data.locale === locale && isPublishable(data, { entries, sources, claims }));
    const topics = contentRoutes.flatMap(group => group.topics);
    const available = resolveQuestions(groups, locale, { entries, sources, claims });
    return [locale, {
      publishedGuides: published.filter(entry => entry.data.section === 'guides').length,
      publishedSystemGuides: published.filter(entry => entry.data.section === 'systems').length,
      awaitingReviewGuides: localized.filter(entry => entry.data.section === 'guides' && entry.data.status === 'draft').length,
      awaitingReviewSystemGuides: localized.filter(entry => entry.data.section === 'systems' && entry.data.status === 'draft').length,
      verifiedCharacterProfiles: entities.filter(entity => entity.kind === 'character' && isEntityCatalogPublishable(entity, locale, sources)).length,
      verifiedKiboProfiles: entities.filter(entity => entity.kind === 'kibo' && isEntityCatalogPublishable(entity, locale, sources)).length,
      launchCatalogs: launchCatalogCoverage,
      publishedPracticalEntityDetails: entities.filter(entity => isEntityDetailPublishable(entity, locale, sources)).length,
      questions: available.flatMap(group => group.questions).length,
      currentAnswers: available.flatMap(group => group.questions).filter(question => question.available).length,
      missingTopics: topics.filter(id => !localized.some(entry => entry.data.contentId === id)),
      unpublishedTopics: topics.filter(id => localized.some(entry => entry.data.contentId === id) && !published.some(entry => entry.data.contentId === id)),
    }];
  }).concat([['en', {
    scope: englishPlan.title,
    publishedPracticalEntityDetails: entities.filter(entity => isEntityDetailPublishable(entity, 'en', sources)).length,
    launchCatalogs: launchCatalogCoverage,
    publishedGuides: entries.filter(({ data }) => data.locale === 'en' && isPublishable(data, { entries, sources, claims })).length,
    missingTopics: englishPlan.topics.map(topic => topic.contentId).filter(id => !entries.some(({ data }) => data.locale === 'en' && data.contentId === id)),
    fullReferenceTopicCount: allTopics.length,
    coveredReferenceTopics: allTopics.filter(id => entries.some(({ data }) => data.locale === 'en' && data.contentId === id && isPublishable(data, { entries, sources, claims }))),
    missingReferenceTopics: allTopics.filter(id => !entries.some(({ data }) => data.locale === 'en' && data.contentId === id && isPublishable(data, { entries, sources, claims }))),
    questions: englishAnswers.length,
    currentAnswers: englishAnswers.filter(question => question.available).length,
    unpublishedTopics: entries.filter(({ data }) => data.locale === 'en' && !isPublishable(data, { entries, sources, claims })).map(({ data }) => data.contentId),
  }]])),
};
console.log(JSON.stringify(result, null, 2));
