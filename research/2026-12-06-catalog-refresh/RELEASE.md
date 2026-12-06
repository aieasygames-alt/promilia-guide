# December 6 practical catalog refresh

[PR #45](https://github.com/aieasygames-alt/promilia-guide/pull/45) merged with feature commit **877a7332957ef3e0e017259f6c84d41e524e8f25** from source head9673f8609ac64a68a26239524c14073cf4c4c585. [PR CI](https://github.com/aieasygames-alt/promilia-guide/actions/runs/47597565209) passed190 desktop/mobile tests and Cloudflare preview succeeded before merge. This batch follows the user's request to execute the recommended catalog priorities and the existing development/publication authorization.

## Delivered scope

- Six Chinese/Japanese practical pages: 摩空球／モーキュン, 菜鸡／キャバード, and 艾妮丝／アニス. Cabbird and Anais replace ecology/character draft pages; Mokoon is a new entity using an existing official image.
- Three-language Kibo purpose filters, acquisition summaries, checked dates, and connections to the Kibo/home/combat guides. Five practical Kibo and four practical character entries per catalog. JavaScript-free navigation retains all entries.
- Rechecked official homepage names: twelve characters in each region, kept as separate lists. All eighteen China Kibo introduction panels were opened; twenty-four distinct names remain. The November 26 standard-pool announcement still lists ten five-star and ten four-star characters; its publication date is preserved.
- Ten additional source records, with new IDs for new snapshots. Sources:139,135 verified; shared claims:43,40 verified. No new GSC/Bing collection or field ranking measurement.

## Local checks

Type checking passed with0 errors,0 warnings and1 existing deprecated-API hint;77 unit tests passed. Strict production build and reader-copy audit passed. Targeted production content checks passed198/198 across21 pages; real search,320px fit, images, use filtering and no-JS navigation passed36/36. Six new-page production browser regressions passed12/12 on desktop/mobile.

The first browser run exposed zero-size anchor assumptions in the new tests, corrected to assert the URL and following visible heading. The full suite then found an older test counting the Japanese and Chinese name lists together; it now checks each regional list separately. Final full-suite validation passed190/190 desktop/mobile browser tests. The same-SHA production results appear below.

Production output:100 HTML pages,48 guides,18 Chinese/Japanese practical entity detail pages,83 Pagefind pages and96 sitemap URLs. Preview has116 HTML pages; unreviewed details stay out of the production files, sitemap and search.

## Production verification

The canonical manifest was observed at the full feature SHA above in production mode before validation:

| Check | Result |
| --- | --- |
| Canonical technical checks and permanent redirects |136/136 |
|21 affected pages: validated body, title, index/sitemap, sections, source links and evidence limits |198/198 |
| Actual Chinese/Japanese searches,320px fit, images,3-language use filters and no-JS navigation |36/36 |
| robots.txt and ads.txt compared with pre-round baseline |Unchanged |
| Advertising scripts and slots on affected pages |Absent |

Raw logs, scripts and screenshots are in ignored `artifacts/catalog-refresh-2026-12-06/`. [Feature main CI](https://github.com/aieasygames-alt/promilia-guide/actions/runs/47597999914) passed, including its production-verification job. The record commit itself triggers another deployment: its SHA cannot be embedded in itself, so use `/build-info.json` and the matching main Actions run for the latest identity. That final commit is also checked before handoff.

AdSense application controls, verification metadata, ads.txt and robots.txt are unchanged. Ads remain disabled. These checks do not establish AdSense approval or field Core Web Vitals.

## Evidence limits

Mokoon location references are not a complete capture recording or fixed spawn/card-cost evidence. Cabbird's Japan evolution condition and work ranges are not asserted for the China client;13A location remains unresolved. Anais's base charged-attack branch is distinguished from the2-constellation branch. Inconsistent third-party Kibo-fight template sections were excluded.

Wind Kibo's continuous China launch route remains unverified. Krisha's exact Chinese unlock quest, numeric client coordinates, full uncut unlock/battle/card recording, complete official multilingual table and English client name remain unresolved. Complete production suitability/yields, variant probabilities/pity, shop limits and character material tables are not supplied without evidence. No independent client gameplay or native-language human review is claimed.
