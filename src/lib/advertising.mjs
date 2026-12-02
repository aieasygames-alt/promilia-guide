/** Advertising is deliberately disabled until an eligible account holder completes setup. */
export const advertising = Object.freeze({ enabled: false });

// A page must explicitly identify itself as substantive, published content.
// Indexing status alone never grants permission to load advertising.
export function advertisingPolicy({ kind = 'utility', published = false, noindex = false, preview = false } = {}) {
  const eligible = !preview && !noindex && published && ['guide', 'practical-entity'].includes(kind);
  return { eligible, loadAds: advertising.enabled && eligible };
}
