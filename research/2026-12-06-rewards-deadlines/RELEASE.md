# December 6 release verification

[PR #44](https://github.com/aieasygames-alt/promilia-guide/pull/44) merged with feature commit **804e458eed3010006c0384b456c049393ce7a658**. Source branch head was6ff93d7d16a8f8ca73ac01e68ed357eaf64d7901. [PR CI](https://github.com/aieasygames-alt/promilia-guide/actions/runs/47590366178) passed, including178 desktop/mobile browser tests. Cloudflare preview also succeeded before merge. The source has been fast-forwarded into local main.

## Local validation

- Type checking:0 errors,0 warnings,1 existing deprecated-API hint.
- 77 unit tests and42 affected desktop/mobile browser tests passed.
- Strict release build and reader-copy audit passed. Review removed editorial-process phrasing from the public prose.
- Final production-output check:86/86, including all three languages’ primary sources, six deadline rows, old/new anchors, region boundaries, and absence of literal strong-markup delimiters. A Japanese emphasis delimiter issue found in screenshot review was corrected before merge.
- Three-language search,320px layout and no-JS navigation:12/12. Screenshot review confirms the pass section is readable in the existing scrollable table layout.
- 94 production HTML,48 guides,77 Pagefind pages,90 sitemap URLs. Sources129,125 verified;43 claims,40 verified. No new shared claim content.

## Canonical production verification

The live manifest was first checked for the full feature SHA above in production mode, followed by:

| Check | Result |
| --- | --- |
| Main-origin technical checks and permanent redirects |136/136 |
| Three resources pages equal the validated body/title/canonical; source links, deadlines, anchors and limits |86/86 |
| Actual three-language search navigation,320px document fit and no-JS section navigation |12/12 |
| robots.txt and ads.txt compared with pre-round baseline |Unchanged |
| Ad scripts and slots on affected pages |Absent; ads disabled |

Raw local reports and screenshots are in ignored `artifacts/rewards-deadlines-2026-12-06/`. These are functional checks, not field Core Web Vitals or ranking measurements. No new GSC/Bing data was collected in this round.

The release-record commit may trigger another deployment. Its exact SHA cannot be embedded in itself: use `/build-info.json` and the matching main Actions run for the latest production identity. The feature-SHA results above remain the measured release record. The latest record-only commit is also checked in this task before handoff.

## Preserved limits

The pass weekly cap number, complete reward ladder, prices, catch-up and claim grace rules remain unverified. Its Monday04:00 task reset does not establish another mode’s reset. Community submission is a random prize draw, with the original unspecified timezone retained, separate from in-game points.

Wind Kibo’s continuous China launch route and direct current client name were not verified by the mixed-label playlist slide. Krisha’s exact Chinese unlock quest, numeric client coordinates, complete uncut unlock/battle/card recording, official full multilingual table and English client name remain unresolved. Existing evidence is retained with its source scope. No AdSense application controls, verification meta or ads.txt content were changed.
