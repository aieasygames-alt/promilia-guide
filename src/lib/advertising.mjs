/** Advertising is deliberately disabled until site review and consent setup are complete. */
export const advertising = Object.freeze({
  enabled: false,
  publisherId: 'ca-pub-6337383259370503',
  adsTxt: 'google.com, pub-6337383259370503, DIRECT, f08c47fec0942fa0',
});

// A page must explicitly identify itself as substantive, published content.
// Indexing status alone never grants permission to load advertising.
export function advertisingPolicy({ kind = 'utility', published = false, noindex = false, preview = false } = {}) {
  const eligible = !preview && !noindex && published && ['guide', 'practical-entity'].includes(kind);
  return { eligible, loadAds: advertising.enabled && eligible };
}
