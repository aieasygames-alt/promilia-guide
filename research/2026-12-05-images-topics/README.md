# December 5: supplied artwork and evidence-led topic collection

Checked on December 5, 2026 (Asia/Shanghai). This batch follows the owner's request to illustrate the preceding three topics and collect version/news and player discussion topics. The three topics are Metsa's practical detail, combat/support and home/ranch. Existing publication authorization applies; Codex performed editorial and translation checks, without claiming independent gameplay testing or human language review.

## Artwork implementation

All added artwork already existed locally and was supplied by the owner for site publication. Provenance is in `research/2026-11-27-search-image-artwork.md` and `research/2026-11-28-image-expansion/assets.json`.

- Metsa zh/ja: retain the verified official Metsa hero. Add the supplied `azur-promilia-kibo-companions.webp` within the Kibo pairing section, with its existing localized caption explicitly treating it as companion artwork rather than capture/skill evidence. The rabbit-eared figure is not labeled as Metsa. Other pointed-eared character illustrations were inspected and not relabeled as Metsa.
- Combat zh/ja/en: supplied `azur-promilia-tushan-xiaoyu-profile.webp` as the article illustration, preserving the visible name and logo.
- Home zh/ja/en: supplied `azur-promilia-kibo-night-gathering.webp` as companion/home-themed artwork. It does not illustrate actual ranch slots or yields.
- Reuse existing responsive WebP assets and original aspect ratios. Below-fold pairing artwork is lazy-loaded. Visible image mappings also drive metadata and image sitemap entries; no new binary assets or URLs are needed.

## Official information collected

Read through live browser UI, including source posts rather than relying on search snippets or AI summaries.

| Source | Date/context | Verified scope | Use |
| --- | --- | --- | --- |
| [China official: 奇波侦查队](https://www.taptap.cn/moment/875057995979949724) | Post shows 11/30 | Dec 3 04:00–Dec 17 03:59 UTC+8; main quest 初见新芽山谷; seven-day unlock; earlier Starlinked Kibo count; example rewards only | Added to resources in three languages |
| [China official: 菜鸡·穹顶翱翔](https://www.taptap.cn/moment/877247355169014816) | Detail update shows 12/02; list relative age and interaction period differ | On sale in shop; merchandise giveaway is separate | Purchase/free-gift distinction, no invented first-publication date |
| [China official: 绮夜誓仪](https://www.taptap.cn/moment/877245423725578000) | Dec 3, 18:00 visible relative to this check | 星虹1180 or RMB88, on sale after Nov26 launch; protagonist 装扮 screen | Regional outfit terms |
| [Japan official: キャバード 大空の飛翔](https://x.com/AzurPromilia_JP/status/2128806873612902749) | Dec4, full timestamp visible | Buy 旅立ちのトランク・軽装, then cumulative login day2 reward; start after Nov26 launch; no end date | Regional outfit terms; not a universal free login reward |
| [Japan official: Akihabara launch event](https://x.com/AzurPromilia_JP/status/2128778202776764731) | Dec4 post, read in official profile | Akihabara Daibiru event space, Dec5 10–17 and Dec6 10–16 | Short-lived social topic, retained in research rather than a new evergreen article |

China homepage and Japan news page were also checked. Their initial lists still surface Nov26 launch/probability notices. This limited review did **not** obtain a new complete maintenance/patch changelog or an independently verified new version number. Recent promotional posts and existing launch features must not be described as newly added in a December patch. Previous Japanese scout-event preview anchors are preserved, while the outdated December1 “not yet open” framing was removed from resources; actual live client state is not claimed.

## Player/social attention: observed snapshots

Counts below are public, rounded where the platform rounds them, and are snapshots on the checking date. They are not unique users, representative sentiment, search volumes or comparable exposure-normalized rates. Recommendation lists are personalized. No all-platform ranking is claimed.

| Source | Visible attention | What it supports |
| --- | --- | --- |
| [落兮Crimerel: ranch Kibo selection](https://www.bilibili.com/video/BV1TU1LzRE6Y/) | Nov29 17:03:46; 29.5万 plays, 1.1万 likes, 2.3万 favorites, 2322 shares | Strong saved-guide interest in ranch selection; title's “highest yield” remains an author claim. No video mechanics or yield table was adopted from metadata. |
| [羡鸠丶: Kibo release guide](https://www.bilibili.com/video/BV1HG1ezwEjp/) | Dec1 19:43:22; 5.2万 plays, 1756 likes, 3157 favorites, 90 shares | Inventory/release and training decisions merit a focused practical guide. Metadata alone does not verify safe release rules. |
| [猪猪小野w: home setup post](https://www.taptap.cn/moment/877318316065030629) | Modified12/02; 5711 views, 283 likes, 47 comments; shown #3 in forum recent-hot sidebar | Read full text. Topics include worker slots, production, home currency and egg selection; fixed “graduation” configurations, caps and offline bug claims need independent validation before adoption. |
| [TapTap game forum](https://www.taptap.cn/app/593829/topic) | Current feed contained multiple butterfly/shiny questions; individual posts have little engagement | Qualitative question discovery only, not proof of broad popularity or of any claimed refresh algorithm. |
| [Japan official protagonist outfit post](https://x.com/AzurPromilia_JP/status/2128429964479655963) | Dec3; profile showed 191529 views, 3330 likes, 578 reposts | Cosmetic/media interest on X; no gameplay conclusion. |
| [Japan Akihabara announcement](https://x.com/AzurPromilia_JP/status/2128778202776764731) | 127663 views, 1062 likes, 295 reposts | Location/event social interest; short expiry. |
| [Japan キャバード skin](https://x.com/AzurPromilia_JP/status/2128806873612902749) | Direct post showed 43430 views, 538 likes, 77 reposts | A useful acquisition-conditions clarification. |
| China official outfit posts above | Forum showed 451 comments/142likes for 菜鸡 and 819comments/270likes for protagonist outfit | Explicit merchandise giveaways incentivize comments; do not equate these with organic demand, purchase intent or positive sentiment. |

The [TapTap curated strategy page](https://www.taptap.cn/app/593829/strategy) independently groups home production, Kibo play and exploration. Some linked older routes are explicitly third-test material, so their inclusion there does not make them launch evidence. Search AI overview results contained unverified code/strength/probability claims and were not used as factual sources.

## Editorial decision and remaining work

Implemented the official scout-event and purchase-condition answers in existing resources pages (revision15→16, zh/ja/en); added four source records and synchronized reader updates. Existing URLs, Japanese-preview deep links and regional distinctions are retained. No new thin news URL, game version label or official English name mapping was created. Advertising remains disabled.

Next queue and estimated repair priority are recorded in `plans/CONTENT-TOPICS-2026-12-05.md`. The next strongest practical opportunities are ranch choices by resource shortfall, safe Kibo inventory/release decisions and shiny-form identification. These require direct gameplay/table verification; the visible view counts only select the research priority. Existing Krisha quest-name/coordinate/full-unedited-video and official multilingual/English-client-name evidence gaps are not filled by unrelated popular posts.

Verification results and publication identifiers are recorded in `verification.json`. Local raw checks remain under ignored `artifacts/images-topics-2026-12-05/`.

Local validation passed: type checking (0 errors/0 warnings, one existing hint), 77 unit tests, 24 affected desktop/mobile browser checks, strict production build (94 HTML / 77 search pages / 90 sitemap URLs), and copy audit (86 pages / 48 guides). Eight illustrated pages passed 16 desktop/mobile image audits with no broken images or horizontal overflow. These are local checks, not field performance measurements.

Published via [PR #38](https://github.com/aieasygames-alt/promilia-guide/pull/38), feature commit `e5fa579f34e9d3c20a81d3e20229db80f08cbd0f`. Pull-request CI passed all 170 desktop/mobile browser tests. The canonical production origin at that exact feature SHA passed 136/136 technical checks and 132/132 content/image/source checks across 11 affected pages. Later records commits may deploy again; current production identity is read from `build-info.json` and verified against that commit. No new full maintenance changelog, gameplay test, field-CWV result or search-growth claim is implied.
