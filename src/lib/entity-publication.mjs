import englishEntities from '../data/english-entities.json' with { type: 'json' };
export { englishEntities };
export const englishEntity = id => englishEntities.find(entry => entry.id === id);
import { calendarDate } from './editorial-schema.mjs';
export function isEntityCatalogPublishable(entity, locale, sources) {
  const source = sources.find((source) => source.id === entity.sourceRefs[locale]);
  return entity.catalogStatus === 'verified' && source?.status === 'verified' && ['official', 'official-store'].includes(source.kind) && Boolean(source.url?.startsWith('https://') && calendarDate.safeParse(source.checkedAt).success && source.excerpt);
}

export function isEnglishEntityDetailPublishable(entity, entry, sources) {
  if (!entry || entry.id !== entity.id || entry.status !== 'published' || entry.revision !== entity.revision || entry.translatedFromRevision !== entity.revision || !entry.reviewer?.trim() || !calendarDate.safeParse(entry.reviewedAt).success) return false;
  if (!entry.name?.trim() || !entry.title?.trim() || !entry.description?.trim() || !entry.scope?.trim() || !entry.intro?.trim() || !entry.sections?.length || !entry.sections.every(section => section.id && section.title?.trim() && section.paragraphs?.length && section.paragraphs.every(p => p.trim()))) return false;
  if (!['zh-hans', 'ja'].includes(entry.sourceLocale) || !isEntityDetailPublishable(entity, entry.sourceLocale, sources)) return false;
  const ids = [entity.sourceRefs[entry.sourceLocale], ...(entity.detailSourceRefs || [])];
  return ids.every(id => { const source = sources.find(source => source.id === id); return source?.status === 'verified' && Boolean(source.localized?.en?.title?.trim() && source.localized?.en?.note?.trim()) && entry.sourceChecks?.[id] === source.checkedAt; });
}
export function entityDetailLocales(entity, sources) {
  return /** @type {Array<'zh-hans' | 'ja' | 'en'>} */ (['zh-hans', 'ja', 'en']).filter(locale => isEntityDetailPublishable(entity, locale, sources));
}
export function isEntityDetailPublishable(entity, locale, sources) {
  if (locale === 'en') return isEnglishEntityDetailPublishable(entity, englishEntity(entity.id), sources);
  const review = entity.detailReview?.[locale];
  if (!isEntityCatalogPublishable(entity, locale, sources) || !entity.detailContent?.[locale]?.trim() || review?.status !== 'published' || !review.reviewer?.trim() || !calendarDate.safeParse(review.reviewedAt).success || review.revision !== entity.revision) return false;
  if (locale !== 'zh-hans' && review.translatedFromRevision !== entity.revision) return false;
  const source = sources.find((source) => source.id === entity.sourceRefs[locale]);
  return [source.id, ...(entity.detailSourceRefs || [])].every(id => {
    const reference = sources.find(source => source.id === id);
    return reference?.status === 'verified' && reference.url?.startsWith('https://') && calendarDate.safeParse(reference.checkedAt).success && Boolean(reference.excerpt) && review.sourceChecks?.[id] === reference.checkedAt;
  });
}

export function splitStrongSegments(text = '') {
  return String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) => (part.startsWith('**') && part.endsWith('**') && part.length > 4
      ? { text: part.slice(2, -2), strong: true }
      : { text: part, strong: false }));
}

export function entityImpact(entities, sourceId) {
  return entities.flatMap((entity) => [...Object.values(entity.sourceRefs), ...(entity.detailSourceRefs || [])].includes(sourceId) ? [...Object.keys(entity.sourceRefs), ...(englishEntity(entity.id) ? ['en'] : [])].map((locale) => `/${locale}/${entity.kind === 'character' ? 'characters' : 'kibo'}/${entity.id}/`) : []);
}
