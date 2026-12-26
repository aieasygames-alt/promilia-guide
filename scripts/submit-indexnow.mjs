import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { load } from 'cheerio';

const HOST = 'promiliaguide.com';
const ORIGIN = `https://${HOST}`;
const KEY = process.env.INDEXNOW_KEY || 'b75df5f80b1d85cf0509daf00db815f3';
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINTS = ['https://api.indexnow.org/indexnow'];

function parseArgs(argv) {
  const opts = { mode: 'changed', since: 'HEAD~1', urls: [], dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--all') opts.mode = 'all';
    else if (arg === '--changed') opts.mode = 'changed';
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--since' && argv[i + 1]) opts.since = argv[++i];
    else if (arg.startsWith('--since=')) opts.since = arg.slice('--since='.length);
    else if (arg === '--urls' && argv[i + 1]) {
      opts.mode = 'urls';
      opts.urls = argv[++i].split(',').map((u) => u.trim()).filter(Boolean);
    } else if (arg.startsWith('--urls=')) {
      opts.mode = 'urls';
      opts.urls = arg.slice('--urls='.length).split(',').map((u) => u.trim()).filter(Boolean);
    }
  }
  return opts;
}

async function readSitemapUrls() {
  const sitemapContent = await readFile('dist/sitemap.xml', 'utf8');
  const $ = load(sitemapContent, { xmlMode: true });
  return [...new Set($('loc').map((_, el) => $(el).text().trim()).get())].filter((url) => url.startsWith(ORIGIN));
}

function getChangedFiles(since) {
  const files = new Set();
  try {
    const diffOut = execFileSync('git', ['diff', '--name-only', `${since}..HEAD`], { encoding: 'utf8' });
    for (const line of diffOut.split(/\r?\n/)) if (line.trim()) files.add(line.trim());
  } catch (err) {
    console.warn(`[IndexNow] Could not diff ${since}..HEAD:`, err.message);
  }
  try {
    const statusOut = execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' });
    for (const line of statusOut.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const file = line.slice(3).trim();
      if (file) files.add(file.includes(' -> ') ? file.split(' -> ')[1].trim() : file);
    }
  } catch {
    // Ignore working-tree status errors outside a git checkout.
  }
  return [...files];
}

function extractChangedEntityIds(since) {
  const ids = new Set();
  const collectFromDiff = (args) => {
    try {
      const diff = execFileSync('git', args, { encoding: 'utf8' });
      let currentId = null;
      for (const line of diff.split(/\r?\n/)) {
        const idMatch = line.match(/"id":\s*"([a-z0-9-]+)"/);
        if (idMatch && !line.startsWith('-')) currentId = idMatch[1];
        if ((line.startsWith('+') || line.startsWith('-')) && !line.startsWith('+++') && !line.startsWith('---')) {
          if (currentId) ids.add(currentId);
        }
      }
    } catch {
      // Ignore diff errors.
    }
  };
  collectFromDiff(['diff', '-U5', `${since}..HEAD`, '--', 'src/data/entities.ts']);
  collectFromDiff(['diff', '-U5', '--', 'src/data/entities.ts']);
  return ids;
}

function mapFilesToUrls(changedFiles, sitemapUrls, since) {
  const urlSet = new Set(sitemapUrls);
  const selected = new Set();
  const addIfPresent = (path) => {
    const full = path.startsWith(ORIGIN) ? path : `${ORIGIN}${path}`;
    if (urlSet.has(full)) selected.add(full);
  };

  let layoutChanged = false;
  for (const file of changedFiles) {
    let match;
    if ((match = file.match(/^src\/content\/guides\/(zh-hans|ja|en)\/([a-z0-9-]+)\.md$/))) {
      const [, locale, slug] = match;
      addIfPresent(`/${locale}/guides/${slug}/`);
      addIfPresent(`/${locale}/systems/${slug}/`);
      if (slug === 'kibo-guide') addIfPresent(`/${locale}/systems/kibo/`);
      continue;
    }
    if (file === 'src/data/entities.ts') {
      const changedIds = extractChangedEntityIds(since);
      for (const id of changedIds) {
        for (const locale of ['zh-hans', 'ja', 'en']) {
          addIfPresent(`/${locale}/characters/${id}/`);
          addIfPresent(`/${locale}/kibo/${id}/`);
        }
      }
      for (const locale of ['zh-hans', 'ja', 'en']) {
        addIfPresent(`/${locale}/characters/`);
        addIfPresent(`/${locale}/kibo/`);
      }
      continue;
    }
    if (file === 'src/data/redeem-codes.json') {
      for (const locale of ['zh-hans', 'ja', 'en']) addIfPresent(`/${locale}/guides/redeem-codes/`);
      continue;
    }
    if (file === 'src/data/banner-schedule.json') {
      for (const locale of ['zh-hans', 'ja', 'en']) {
        addIfPresent(`/${locale}/guides/banner-schedule/`);
        addIfPresent(`/${locale}/guides/banner-rules/`);
        addIfPresent(`/${locale}/`);
      }
      continue;
    }
    if (file === 'src/data/site-updates.json') {
      for (const locale of ['zh-hans', 'ja', 'en']) addIfPresent(`/${locale}/updates/`);
      continue;
    }
    if (file === 'src/data/faq.json') {
      for (const locale of ['zh-hans', 'ja']) addIfPresent(`/${locale}/faq/`);
      continue;
    }
    if (file === 'src/data/english-faq.json') {
      addIfPresent('/en/faq/');
      continue;
    }
    if (file === 'src/data/terms.json') {
      for (const locale of ['zh-hans', 'ja', 'en']) addIfPresent(`/${locale}/glossary/`);
      continue;
    }
    if (file === 'src/pages/[locale]/index.astro') {
      addIfPresent('/zh-hans/');
      addIfPresent('/ja/');
      continue;
    }
    if (file === 'src/pages/[locale]/[page].astro') {
      for (const locale of ['zh-hans', 'ja']) {
        for (const hub of ['guides', 'systems', 'characters', 'kibo', 'updates', 'about', 'editorial-policy', 'contact']) {
          addIfPresent(`/${locale}/${hub}/`);
        }
      }
      continue;
    }
    if (file === 'src/pages/en/index.astro') {
      addIfPresent('/en/');
      continue;
    }
    if (file === 'src/pages/index.astro') {
      addIfPresent('/');
      continue;
    }
    if (file === 'src/layouts/Base.astro') {
      layoutChanged = true;
    }
  }

  // If a shared layout changed and no specific pages matched, submit only the primary hub pages to avoid batch spam.
  if (layoutChanged && selected.size === 0) {
    for (const path of ['/', '/zh-hans/', '/ja/', '/en/', '/zh-hans/guides/', '/ja/guides/', '/en/guides/global-release/']) {
      addIfPresent(path);
    }
  }

  return [...selected];
}

async function getUrlsToSubmit(opts) {
  if (opts.mode === 'urls') {
    return [...new Set(opts.urls)].filter((url) => url.startsWith(ORIGIN));
  }
  const sitemapUrls = await readSitemapUrls();
  if (opts.mode === 'all') {
    return sitemapUrls;
  }
  const changedFiles = getChangedFiles(opts.since);
  const mapped = mapFilesToUrls(changedFiles, sitemapUrls, opts.since);
  console.log(`[IndexNow] Changed-file mode (--since ${opts.since}): ${changedFiles.length} file(s) -> ${mapped.length} URL(s).`);
  return mapped;
}

async function submitIndexNow() {
  const opts = parseArgs(process.argv.slice(2));
  const urls = await getUrlsToSubmit(opts);

  if (urls.length === 0) {
    console.log('[IndexNow] No matching sitemap URLs to submit. Exiting cleanly.');
    return;
  }

  console.log(`\n[IndexNow] Mode: ${opts.mode}${opts.dryRun ? ' (DRY RUN)' : ''}`);
  console.log(`[IndexNow] Preparing to submit ${urls.length} URL(s) for host: ${HOST}`);
  console.log(`[IndexNow] Key Location: ${KEY_LOCATION}\n`);

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  if (opts.dryRun) {
    console.log('[IndexNow] Dry-run payload:');
    console.log(JSON.stringify({ endpoints: ENDPOINTS, payload }, null, 2));
    return;
  }

  const results = [];
  for (const endpoint of ENDPOINTS) {
    console.log(`[IndexNow] Submitting to: ${endpoint} ...`);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'User-Agent': 'PromiliaGuide-IndexNowSubmitter/2.0',
        },
        body: JSON.stringify(payload),
      });

      const status = response.status;
      const text = await response.text();
      const success = [200, 202].includes(status);

      results.push({ endpoint, status, success, text });
      console.log(`  -> Status: ${status} (${success ? 'SUCCESS/QUEUED' : 'FAILED'})`);
      if (text && !success) console.log(`  -> Response: ${text}`);
    } catch (err) {
      console.error(`  -> Network/Fetch Error for ${endpoint}:`, err.message);
      results.push({ endpoint, status: 0, success: false, error: err.message });
    }
  }

  console.log('\n[IndexNow] Summary:');
  for (const res of results) {
    console.log(`  - ${res.endpoint}: HTTP ${res.status} ${res.success ? '✔' : '✖'}`);
  }

  const anySuccess = results.some((r) => r.success);
  if (!anySuccess) {
    console.warn('\nNote: If verification failed with 403 or 400, make sure the key file at https://promiliaguide.com/' + KEY + '.txt is deployed and publicly accessible on your production CDN.');
    process.exitCode = 1;
  } else {
    console.log('\n[IndexNow] Successfully submitted URLs via api.indexnow.org!');
  }
}

submitIndexNow().catch((err) => {
  console.error('[IndexNow] Fatal error:', err);
  process.exit(1);
});
