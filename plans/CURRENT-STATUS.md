# 当前交付状态

## 2026-12-31 v1.7.0 Ver.1.1 镜花州与丁香预告、12/31 归档与热搜痛点补强（本地验收通过，已提交）

依据 2026-12-31 直接核对的官方公告与第三方攻略（`src/data/sources.json` 新增 **8 条** `2026-12-31` 已核验来源，未改动任何既有来源的 `checkedAt`：`jp-official-dev-letter-2026-12-31`、`jp-official-dingxiang-x-2026-12-31`、`jp-game8-v11-2026-12-31`、`jp-game8-dingxiang-2026-12-31`、`jp-game8-tier-list-2026-12-31`、`jp-game8-factor-mutation-2026-12-31`、`jp-game8-shiny-kibo-2026-12-31`、`jp-game8-farm-expand-2026-12-31`），完成 `v1.7.0` Ver.1.1 预热与年末纠偏包：
- **卡池日历与首页看板更新**：[banner-schedule.json](file:///Users/robert/Documents/AzurPromilia/src/data/banner-schedule.json)、[BannerSchedule.astro](file:///Users/robert/Documents/AzurPromilia/src/components/BannerSchedule.astro) 与 [WikiHomeDashboard.astro](file:///Users/robert/Documents/AzurPromilia/src/components/WikiHomeDashboard.astro) 移除已结束的 `dec31-web-events` 倒计时，在 `upcoming` 新增 **`dingxiang-char-preview`**（预计 2027-01-05 Ver.1.1 丁香），新增 `ver11-launch` 切换节点并更新首页热搜与快捷卡（保留 `symphoria`、`staray`、`hanyouyou` 回归样例不变）。
- **上线 Ver.1.1「丁香」三语事前准备页（实用角色 `19→20`，全语种实用实体详情 `34→35`）**：同步写入 `entities.ts`、`english-entities.json`、`entity-wiki-meta.ts`、`CharacterGuideIndex.astro`（附法兰塔 Game8 12/17 修复升 S 提示）、`[locale]/index.astro` 与 `en/index.astro`，依据官方 X 原帖（`2137066080736846090`，CV `湊みや`）与 Game8 12/28 整理（韩服官方介绍图 5★ 暗·冰 破坏）撰写 4 节事前攻略，严格区分未官宣的技能倍率与正式池名。
- **八组核心三语指南深化（24 篇）**：`banner-schedule.md`（rev `5→6`，归档 12/31 并新增 `#ver11-dingxiang-prep` 源千代 vs 丁香决策表）、`resources.md`（rev `25→26`，同步官方开发来信 `news/5306`、镜花州 6 地标与 `終刻の風塁`）、`redeem-codes.md`（rev `10→11`，刷新 12/31 核对与 `#ver11-code-watch`）、`tier-list.md`（rev `5→6`，新增 `#dec17-skill-fixes` 记录法兰塔 A→S 与 5 名角色修复）、`reroll.md`（rev `12→13`，新增 `#ver11-selector-check`）、`kibo-guide.md`（rev `26→27`，新增 `#kibo-factors-shiny-rules` 区分星彩/異彩与 `輝くキボ`、因子变异 8 槽/`因子の実` 及 Ver.1.1 小屋 20→80/3 秒保护）、`home.md`（rev `15→16`，新增 `#farm-expansion-steps` 扩建许可交 `リリカ` 与 Ver.1.1 好友农园/俯视建造/装饰区预告）、`requirements.md`（rev `20→21`，直连 `news/5306` 性能与包体优化计划）。
- **FAQ、术语表与更新日志同步**：`faq.json`（`41→45`）与 `english-faq.json`（`48→52`）新增 `ver11-launch-changes`、`dingxiang-vs-chiyo`、`kibo-shiny-vs-factors`、`farm-expansion-permit`；`terms.json` 扩至 **`58` 项**；`site-updates.json` 顶部新增 `2026-12-31` `v1.7.0` 条目。
- **测试与本地全量验收**：同步更新 9 个测试文件；`content:status`（`60/60` 可发布，`0` 待审／待同步，来源 **`194/198`** 已核验，事实 `40/43` 已核验）、`content:coverage`（`verifiedCharacterProfiles: 21`，三语 `publishedPracticalEntityDetails: 35`，`questions: 45/45/52`）、`astro check`（`0 errors`、`0 warnings`、`1 hint`）、单元测试 **`81/81`**（含 `site-verification.test.mjs`）、Playwright **`232/232`**（初跑 `230/232`，暗属性筛选项 `3→4` 更新后 `wiki-ui.spec.ts` `8/8` 全绿）、`build:preview`（`214` HTML 页 / Pagefind `190` 页 / `59727` 词）、`build:release`（生产模式 **`206`** HTML 页 / Pagefind `3` 语种 / `190` 页 / `59710` 词）、`FAQPage` JSON-LD 校验（`45`/`45`/`52`）、`audit:copy`（`passed: true`，`failed: []`）。

## 2026-12-26 v1.5.0 年末双节点与热搜痛点补缺包（本地验收通过，发布上线）

依据 2026-12-26 直接抓取核对的 AppMedia 活动/商店攻略（`src/data/sources.json` 新增 3 条 `2026-12-26` 已核验来源：`jp-appmedia-hanai-event-2026-12-26`、`jp-appmedia-starlight-shop-2026-12-26`、`jp-appmedia-shuryo-event-2026-12-26`，未改动任何既有来源的 `checkedAt`），完成 `v1.5.0` 年末双节点与高热痛点补缺：
- **12/31 + 1/5 双截止倒计时**：在 [banner-schedule.json](file:///Users/robert/Documents/AzurPromilia/src/data/banner-schedule.json)、[WikiHomeDashboard.astro](file:///Users/robert/Documents/AzurPromilia/src/components/WikiHomeDashboard.astro) 与 [BannerSchedule.astro](file:///Users/robert/Documents/AzurPromilia/src/components/BannerSchedule.astro) 新增 `dec31-web-events`（巢穴探索与日服「キボキャンプ大作戦」12/31 截止），同步保留 `1/5` 源千代/花逢ひ/星灯り交換所/游记截止。
- **五大核心三语指南深化（15 篇，保持原 `title`/`description` 不变）**：`resources.md`（rev `24→25`，新增 `#hanai-endings`：`花逢ひ` 全 5 结局 S=800 条件、`星灯り交換所` 兑换优先级与 `青華の幼狐 → 梦华九尾` 内链、`刃鳴散る！狩猟の祭典` 3 条要点、Ver.1.1 同步至 `12/26` 未官宣）；`banner-schedule.md`（rev `4→5`，刷新 `#jan5-checklist` 并显式标出日服 12/11 致歉五星自选 `旅仲間の誘い・星輝`）；`kibo-guide.md`（rev `24→25`，新增 `#potential-training-rules` 星识 Lv.20+ 潜能陪练防早进化与 `閃光因子` 保留避坑）；`combat.md`（rev `13→14`，新增 `#abyss-dual-teams` `汐变圜影` 双队备战与无敌帧爆发时机）；`home.md`（rev `14→15`，补记 12/17 维护制粉所上限 `500`/槽、`2,000` 合计与 `ポポクッキー（小）` 调整）。
- **FAQ、术语表与更新日志同步**：`faq.json`（`38→41`）与 `english-faq.json`（`45→48`）新增 `hanai-five-endings`、`kibo-potential-sparring`、`abyss-reset-teams`；`terms.json` 扩至 **`52` 项**；`site-updates.json` 顶部新增 `2026-12-26` `v1.5.0` 条目。
- **测试与本地全量验收**：更新 4 个测试文件；`content:status`（`60/60` 可发布，`0` 待审／待同步，来源 `186/190` 已核验，事实 `40/43` 已核验）、`content:coverage`（三语 `publishedPracticalEntityDetails: 34`，`questions: 41/41/48`）、`astro check`（`0 errors`、`0 warnings`）、单元测试 `81/81`（含 `site-verification.test.mjs` `7/7`）、Playwright **`232/232`**、`build:release`（生产模式 `203` HTML 页、Pagefind `3` 语种 / `187` 页 / `58002` 词）、`FAQPage` JSON-LD 校验（`41`/`41`/`48`）、`audit:copy`（`passed: true`，`failed: []`）。

## 2026-12-19 v1.4.0 内容扩展包（P2，本地验收通过，发布上线）

依据 2026-12-19 直接抓取核对的 AppMedia 个体页面（`src/data/sources.json` 新增 5 条 `2026-12-19` 已核验来源：`jp-appmedia-nebulion-2026-12-19`、`jp-appmedia-gokukimen-2026-12-19`、`jp-appmedia-kokuhakumuan-2026-12-19`、`jp-appmedia-mukakyubi-2026-12-19`、`jp-appmedia-giganshaura-2026-12-19`，未改动任何既有来源的 `checkedAt`），完成 P2 内容扩展包：
- **5 只主力战斗奇波三语实用详情上线（实用奇波 `10→15`，奇波图鉴 `11→16`，全语种实用实体详情 `29→34`）**：新增 **ネビュリオン（`nebulion`，No.199）**、**狱鬼面（`gokukimen`，No.159）**、**黑白无安（`kokuhakumuan`，No.123）**、**梦华九尾（`mukakyubi`，No.183）** 与 **ギガンシャウラ（`giganshaura`，No.162）** 各 5 节完整实用攻略（同步写入 `entities.ts`、`english-entities.json`、`entity-wiki-meta.ts`、`KiboGuideIndex.astro` 与 `en/index.astro`）；`entity-wiki-meta.ts` 新增 `'land'` 坐骑类型，`KiboGuideIndex.astro` 属性筛选补齐 `fire`、`lightning`、`earth`。
- **三语指南互链、术语表与更新日志**：`tier-list.md`（rev `4→5`）与 `kibo-guide.md`（rev `23→24`）接通 5 只新奇波内链（保持原 `title`/`description` 不变以保护 `12/24` GSC 观察窗）；`terms.json` 增至 **`48` 项**；`site-updates.json` 顶部同步更新至 `v1.1–v1.4`。
- **三语 FAQ 热搜问答扩充**：`faq.json`（`zh-hans`/`ja`：`33→38`）新增源千代配队、常驻自选避开佩佩与「修行中」、Ver.1.1 优化预告与兑换码、农园扩建与 Lv.18 沃土、奇波养成优先级；`english-faq.json`（`en`：`39→45`）同步新增上述 5 条及 `ps5-steam-status`（PS5/PS4/Steam 现状）。
- **测试与本地全量验收**：同步更新 9 个测试文件；`content:status`（`60/60` 可发布，`0` 待审／待同步，来源 `183/187` 已核验，事实 `40/43` 已核验）、`content:coverage`（三语 `publishedPracticalEntityDetails: 34`）、`astro check`（`0 errors`、`0 warnings`）、单元测试 `81/81`（含 `site-verification.test.mjs` `7/7`）、Playwright **`232/232`**、`build:release`（生产模式 `203` HTML 页、Pagefind `3` 语种 / `187` 页 / `57084` 词）、`FAQPage` JSON-LD 数量校验（`38`/`38`/`45`）、`audit:copy`（`passed: true`，`failed: []`）。

## 2026-12-19 v1.3.1 审计修补：P0 时态/日志同步 + 低风险 P1（`FAQPage` / 术语表 / 来源多语）

基于 `v1.3.0` 全站重审计结果，完成不干扰 `12/24` GSC 观察窗的 P0 与低风险 P1 修补（本地验收通过，提交并推送至 `origin/main`）：
- **更新日志与过期口径清理（P0）**：[site-updates.json](file:///Users/robert/Documents/AzurPromilia/src/data/site-updates.json) 顶部补齐 `2026-12-19`（`v1.1`–`v1.3`）三语更新记录；更新 [faq.json](file:///Users/robert/Documents/AzurPromilia/src/data/faq.json) 与 [english-faq.json](file:///Users/robert/Documents/AzurPromilia/src/data/english-faq.json) 的 `first-story-event`（`12/17` 改为已结束并切换至源千代）与英文 `character-skill`（更新为 `19` 名角色）；修正 [en/about.astro](file:///Users/robert/Documents/AzurPromilia/src/pages/en/about.astro) 旧 `Dec 17` 表述；同步刷新三语 `resources.md`（rev `23→24`），将正文「奇波侦查队／キボ偵察隊」标注为 `12/17` 已结束历史归档。
- **`FAQPage` 结构化数据（P1）**：在 [faq.astro](file:///Users/robert/Documents/AzurPromilia/src/pages/[locale]/faq.astro) 与 [en/faq.astro](file:///Users/robert/Documents/AzurPromilia/src/pages/en/faq.astro) 输出完整 `Organization + WebPage + BreadcrumbList + FAQPage` JSON-LD（仅收录 `available` 问答）。
- **术语表与来源多语补全（P1）**：[terms.json](file:///Users/robert/Documents/AzurPromilia/src/data/terms.json) 由 `33` 项扩至 **`43` 项**（新增 7 名近期角色 + `妖影斬り`、`修行中`、`沃土`）；[sources.json](file:///Users/robert/Documents/AzurPromilia/src/data/sources.json) 补齐最后 **`2` 条 `ja` 与 `15` 条 `en`** 本地化元数据（未改动任何 `checkedAt`），实现 `178/178` 已核验来源三语元数据 100% 完备。
- **测试与本地全量验收**：更新 [localization-completion.spec.ts](file:///Users/robert/Documents/AzurPromilia/tests/browser/localization-completion.spec.ts)（`33→43`）；`content:status`（`60/60` 可发布，`0` 待审／待同步，`178/182` 来源）、`astro check`（`0 errors`、`0 warnings`）、单元测试 `81/81`（含 `site-verification.test.mjs` `7/7`）、Playwright **`232/232`**、`build:release`（生产模式 `188` HTML 页）、`audit:copy`（`passed: true`，`failed: []`）。

## 2026-12-19 v1.3.0：全站角色／系统闭环与 `1/5` 截止清账清单（本地验收通过，发布上线）

依据 2026-12-19 直接抓取核对的 AppMedia 实装攻略（`src/data/sources.json` 新增 4 条 `2026-12-19` 已核验来源：`jp-appmedia-falanta-2026-12-19`、`jp-appmedia-mitty-2026-12-19`、`jp-appmedia-katal-2026-12-19`、`jp-appmedia-codes-2026-12-19`，未改动任何既有来源的 `checkedAt`），完成 `v1.3.0` 全站内容闭环（提交并推送至 `origin/main`）：
- **3 名新角色三语实用详情上线（实用角色 `16→19`，全语种实用实体详情 `26→29`）**：新增 **法兰塔（`falanta`，生天目仁美）**、**米蒂（`mitty`，日高里菜）** 与 **卡塔露（`katal`，宫下早纪）** 各 5 节完整实用攻略（同步写入 `entities.ts`、`english-entities.json`、`entity-wiki-meta.ts`、`CharacterGuideIndex.astro` 与 `en/index.astro`），实现 **10 名常驻五星 100% 全覆盖、节奏榜 SS/S/A 级 100% 全覆盖、当期源千代池 3 名 UP 100% 全覆盖**。
- **六组三语核心指南刷新（共 18 篇）**：`tier-list`（rev `3→4`，接通法兰塔/米蒂/卡塔露内链）；`anima`（rev `1→2`，清理 12/17 预览旧措辞并补齐 10 名常驻五星专属表全量内链）；`equipment`（rev `1→2`，角色套装速查表扩充至全部 19 名已收录角色）；`redeem-codes`（rev `8→9`，12/19 复核 `AZPR1126` 第三方实测奖励并新增 Ver.1.1 前瞻兑换码未开播提示）；`banner-schedule`（rev `3→4`，新增 `#jan5-checklist` 维护前必清检查表并链接诺诺/卡塔露）；`resources`（rev `22→23`，关联 `#jan5-checklist` 与兑换码追踪）。
- **路线图落盘与测试同步**：新建 [VERSION-PLAN-2026-12-19.md](VERSION-PLAN-2026-12-19.md)（固化 `v1.1.0`～`v1.4.0` 与 `12/24` GSC 触发条件）；同步更新 `tests/english-entities.test.mjs`、`wiki-ui.spec.ts`、`character-practical.spec.ts`、`content-hubs.spec.ts`、`localization-completion.spec.ts` 与 `site.spec.ts`。
- **本地全量验收结果**：`content:status`（`60/60` 可发布，`0` 待审／待同步，来源 `178/182` 已核验，事实 `40/43` 已核验）、`content:coverage`（三语 `publishedPracticalEntityDetails: 29`）、`astro check`（`0 errors`、`0 warnings`）、单元测试 `81/81`（含 `english-entities` `3/3` 与 `site-verification.test.mjs` `7/7`）、Playwright 浏览器测试 **`232/232`**（desktop + mobile，全绿通过）、`build:release`（生产模式 `188` HTML 页、Pagefind `3` 语种 / `172` 页 / `55169` 词）、`audit:copy`（`passed: true`，`failed: []`）。

## 2026-12-19 v1.2.0：4 名核心角色扩展与五大高频指南深化（本地验收通过，发布上线）

依据 2026-12-19 直接抓取核对的 AppMedia 实装攻略（`src/data/sources.json` 新增 8 条 `2026-12-19` 已核验来源：`jp-appmedia-rubina-2026-12-19`、`jp-appmedia-moren-2026-12-19`、`jp-appmedia-nono-2026-12-19`、`jp-appmedia-peipei-2026-12-19`、`jp-appmedia-kibo-training-2026-12-19`、`jp-appmedia-farm-expand-2026-12-19`、`jp-appmedia-farm-level-2026-12-19`、`jp-appmedia-farm-soil-2026-12-19`，未改动任何既有来源的 `checkedAt`），完成 `v1.2.0` 内容扩展与指南深化（提交并推送至 `origin/main`）：
- **4 名新角色三语实用详情上线（实用角色 `12→16`，全语种实用实体详情 `22→26`）**：在 `entities.ts`、`english-entities.json`、`entity-wiki-meta.ts`、`CharacterGuideIndex.astro` 与 `en/index.astro` 新增 **红宝石（`rubina`，水树奈奈）**、**墨染（`moren`，佐仓绫音）**、**诺诺（`nono`，岩井映美里）** 与 **佩佩（`peipei`，小山内怜央）** 各 5 节完整实用攻略，并同步更新三语 `tier-list`（rev `2→3`）榜单互链。
- **五大高频三语指南深化（共 15 篇）**：`kibo-guide`（rev `22→23`，新增 `#kibo-progression-priority` 六维奇波养成优先级表与奇波斗技说明）；`home`（rev `13→14`，新增 `#farm-expansion-and-soil` 农园扩建、升级与纤维 0 经验避坑、Lv.18 沃土解锁）；`requirements`（rev `18→19`，新增掉帧／卡顿／发热／黑屏排查表与 Ver.1.1 优化预告追踪）；`support`（rev `6→7`，新增工单提交前跳转性能排查清单与 Ver.1.1 追踪）；`platforms`（rev `14→15`，开头补充 PS5／主机与 Steam 现状直答）。
- **测试同步**：更新 `tests/english-entities.test.mjs`、`tests/browser/wiki-ui.spec.ts`、`tests/browser/character-practical.spec.ts`、`tests/browser/content-hubs.spec.ts`、`tests/browser/localization-completion.spec.ts` 与 `tests/browser/site.spec.ts` 断言。
- **本地全量验收结果**：`content:status`（`60/60` 可发布，`0` 待审／待同步，来源 `174/178` 已核验，事实 `40/43` 已核验）、`content:coverage`（三语 `publishedPracticalEntityDetails: 26`）、`astro check`（`0 errors`、`0 warnings`）、单元测试 `81/81`（含 `site-verification.test.mjs`）、Playwright 浏览器测试 `232/232`（desktop + mobile，全绿通过）、`build:release`（生产模式 `179` HTML 页、Pagefind `3` 语种 / `163` 页 / `54224` 词）、`audit:copy`（`passed: true`，`failed: []`）。

## 2026-12-19 v1.1.0：12/17 源千代正式切池、实装攻略转正与三语节奏榜／自选更新

依据 2026-12-18～19 直接抓取核对的 Game8 与 AppMedia 实装资料（`src/data/sources.json` 新增 7 条 `2026-12-19` 已核验来源：`jp-game8-chiyo-2026-12-19`、`jp-appmedia-chiyo-2026-12-18`、`jp-appmedia-tier-list-2026-12-19`、`jp-appmedia-banner-schedule-2026-12-18`、`jp-appmedia-standard-selector-2026-12-18`、`jp-appmedia-maintenance-2026-12-18`、`jp-appmedia-v11-update-2026-12-18`，未改动任何既有来源的 `checkedAt`），完成 `v1.1.0` 正式切池与实装内容升级：
- **卡池日历与首页看板切池**：更新 `src/data/banner-schedule.json`、`BannerSchedule.astro`、`WikiHomeDashboard.astro`、`QuickSearchModal.astro`、`CharacterGuideIndex.astro`、`database.astro` 与英文实体页链接——将 **源千代「焔心を秘めし刀」（4★陪跑：ノノ／カタル）与「孤剣は鞘へ（妖影斬り）」** 切入 `active`（实时倒计时指向 `2027-01-05`），将首期涂山小玉/花之舞归档至 `archived`，移除已结束的 `kibo-scout` 截止项并新增 `chiyo-phase-end`。
- **源千代三语实用详情转正为实装完整攻略（rev `2→3`，`4→5` 节）**：同步更新 `entities.ts`、`english-entities.json`、`entity-wiki-meta.ts`（含 `xiaoyu`、`lanko`、`chiyo` 徽章与快捷卡片），新增 `#rotation`（业火积攒与鬼手连段、暗刻印 2+ 增伤 +50%、闪避不断连）与 `#equipment`（`秘刃の破勢` 4 件套、`妖影斬り` 面板与 4 组替代、`ナイトフォール`/`ネビュリオン`），补齐 0凸璐璐卡 / 1凸兰香子配队分流、1/2 凸关键节点与突破材料总计。
- **四组核心三语指南同步刷新（共 12 篇）**：`banner-schedule`（rev `2→3`）、`tier-list`（rev `1→2`，源千代 SS 首位入榜与 6 套阵容）、`reroll`（rev `11→12`，抽源千代优先选兰香子、避开活动免费佩佩）、`resources`（rev `21→22`，补 12/14「朝露の贈りもの」登录装扮、12/17 已截止项整理与 Ver.1.1 预告摘要）。
- **回归测试更新**：同步更新 `localization-completion.spec.ts`、`character-practical.spec.ts` 与 `post-launch.spec.ts` 断言。

## 2026-12-10 近期时间节点推进：12/17 源千代情报增补、实时倒计时与 GSC 复核方案（待提交）

先补记前序正式发布记录：Phase 1–3 游戏 Wiki UI/UX 升级已通过提交 `ac2e753` 与 Linux 320px 搜索网格修复 `1df0de3` 部署上线；Cloudflare Pages 已切换至 `1df0de375ed6e2baf8bf17609815d14adefb9c15`，主域名 `site:verify` `142/142`、IndexNow 139 条 URL 与 GitHub Actions `Validate site`（run `48461388981`）均已全绿通过。

本轮直接推进近期两个核心时间节点（12/17 换池与 12/22–24 GSC 14 天复核），当前改动保留在本地待提交审核：
- **新增 12/10 已核验第三方来源（`jp-game8-chiyo-2026-12-10`）**：核对 `https://game8.jp/azurpromilia/851705` 后，全站已核验来源增至 `149/153`（事实保持 `40/43`）。补入 12/17–1/5 伴生限定五星灵子 **「妖影斬り」**（`孤剣は鞘へ`）、日文声优 **M・A・O**、剧情活动「刃鳴散る！狩猟の祭典」、衣装「緋夜の潜行」，以及 11/20 官方直播开发中展示的「鬼手／業火／回避不中断普攻连段（乱刀・断界）」与上线前破韧「追い打ち」配队假设；未官宣的技能倍率、维护精确小时与国服命名仍严格保持待核。
- **按证据成熟度扩充 Backlog（2 名/种实体详情转正：18 → 20）**：依据 2026-12-10 直接抓取核对的 AppMedia 与 Game8 正式服资料，新增 `jp-appmedia-terara-2026-12-10` 与 `jp-game8-bluda-2026-12-10` 两条已核验来源（全站来源累计 **`151/155` 已核验**），将 **忒拉拉／テララ（`terara`）** 与 **布鲁达／ブルーダ（`bluda`）** 同步转正为三语实用详情页（每语种 `10` 名角色 + `10` 种奇波、全站 `60` 篇实用实体详情页；分别记录 `炎舞` 回血机制/`ファイルーズあい`、`No.137`/水伤特性 `飛び散る水しぶき` 与 Game8 仍标 `準備中` 的主动技边界）。`symphoria`、`staray` 与 `hanyouyou` 作为草稿/未核实回归门槛样例刻意保留不转正。
- **卡池日历与首页实时倒计时**：更新 `src/data/banner-schedule.json`、`BannerSchedule.astro` 与 `WikiHomeDashboard.astro`，为 12/17 换池与 12/17 奇波侦查队／1/5 游记活动补充实时剩余倒计时标签（`[data-banner-countdown]`）及独立活动截止栏（`[data-deadline-strip]`）；无 JavaScript 时安全隐藏，抵达截止时刻自动止步不冒充在线状态。
- **节点执行与复核手册**：新增 [MILESTONE-2026-12-17-AND-GSC-REVIEW.md](MILESTONE-2026-12-17-AND-GSC-REVIEW.md)，固化 12/17 换池日文件修改清单与 12/22–24 满 14 天 GSC 对比窗口方案。

## 2026-12-09 提前准备 12/17 源千代与常青卡池日历（已审计并准备上线）

依据 `2026-12-09` 复核的官方公告与日本 AppMedia 日程资料（`src/data/sources.json` 新增 `jp-appmedia-banner-schedule-2026-12-09`、`jp-appmedia-standard-selector-2026-12-09`，累计 `148/152` 已核验来源），新增 **12/17 源千代预备专题与常青卡池日历**（全站攻略/系统文 `48→51` 篇，实用实体详情 `17→18` 名/种、全站 `54` 篇；术语表 `25→27` 项）：
- **常青卡池日历与试算器（三语 `guides/banner-schedule/`）**：新增 `src/data/banner-schedule.json` 与 `src/components/BannerSchedule.astro`，明确区分涂山小玉/花之舞 **12月17日 03:59 (UTC+8) / 04:59 (JST) 官方结束时刻** 与 AppMedia 刊载的 **12/17–1/5「焔心を秘めし刀」（源千代）／「孤剣は鞘へ」** 第三方日程，提供 90/80 抽同池跨期保底差额试算工具，并汇总 12/17 奇波侦查队与 1/5 游记/剧情/感谢礼截止。
- **源千代三语事前准备页（`characters/chiyo/`）**：基于国服/日服官网公开角色展示（暗属性·爆发·五星）及 AppMedia 日程/自选提示，整理跨期垫抽核对、为暗队暂留 50 抽常驻自选（观望搭配 `兰香子 / 蘭香子`）、避开活动免费 `佩佩` 等内容；未官宣之声优、技能倍率、材料、国服池名与伴生灵子名明确标为待 12/17 上线后核实。
- **跨页联动**：同步更新三语 `banner-rules`、`reroll`、`resources`、英文发布计划、路由标签与英文首页简介。

## 2026-12-09 第一批与第二批实用实体扩充、声优与料理金策补充（并入 12/09 发布批次）

依据近期搜索线索与站点结构，在 `src/data/sources.json` 累计新增 11 条 AppMedia 已核验来源（12 月 9 日核对；来源总数 146/150 已核验），完成两批三语实用内容扩充（每语种实用实体详情 9→17 篇，全站共 51 篇实用实体详情页；术语表 17→25 项）：
- **奇波详情新增／转正（4 种，三语共 12 页）**：**怯影之翼／ナイトフォール（Vespervamp）**由 `draft` 转正；新增 **ロイレー（No.165A，夏儿羁绊 Lv.6 专属坐骑）**、**阿玛尔蒂亚（アマルテイア，No.197 幻域兽）**、**风音花／フルネフィ（No.42）**，并在三语 `systems/kibo` 与目录筛选双向接通。
- **角色详情新增／转正（4 名，三语共 12 页）**：新增 **夏儿／シャル（Charle）**、**主人公（星临者）**、**兰香子（蘭香子）**，并将 **姬瑟贝露／キャスベル（Cathbelle）**由 `draft` 转正，在三语 `systems/combat` 接通互链。
- **首屏声优展示**：为 `艾妮丝`、`メーツァ`、`夏儿`、`主人公（女）`、`姬瑟贝露`、`兰香子` 补入日文声优数据，并在角色页面首屏渲染 `[data-entity-cv]`。
- **家园料理金策**：三语 `systems/home` 补充 `#japan-cooking-potaufeu`，区分早期調理鍋与星識 Lv.35 調理場、星識 Lv.40 ポカポカポトフ售卖思路及捕获取向料理与行商の手記行情查看。
- 核查线上 `ads.txt`：`https://promiliaguide.com/ads.txt` 实测返回 HTTP/2 200（59 字节），`http://` 与 `https://www.` 均 301 到主域名，`robots.txt` 允许抓取，HTML `google-adsense-account` meta 匹配。AdSense 后台显示 `Not found` 源于 `Dec 2, 2026 5:32 AM GMT` 上次抓取与刚上线时间差及当前 `Getting ready` / 广告关闭状态，无需改动 `public/ads.txt` 或关闭广告配置。

## 2026-12-08 内容补充实施（已验收，待推送发布）

已在三语下载指南补充卸载客户端与删除账号的区分，并按日本预下载／账号删除条款、国服旧测试客户端更换说明范围分流；没有声称重装可重置或恢复进度。三语奇波系统指南把繁中版潜能训练补给截图的入口、周限购与地区边界做成直达内容，并加入柯瑞夏／セレーシャ中国本土与日本路线速览；精确国服任务名、数字坐标和官方多语对照仍保持未核。角色材料导航继续沿用现有战斗页流程和繁中范例，没有新增未经核实的材料表。验证进行中，详见[内容补充队列](CONTENT-SUPPLEMENT-2026-12-08.md)。

## 2026-12-08 下一轮内容补充队列（已实施）

完成新一轮内容缺口梳理并实施前三项：日语卸载客户端与删除账号分流、奇波潜能训练补给入口、柯瑞夏双地区路径速览；优先更新已有页面，不新增薄页。角色材料导航沿用现有指南，未重复制表；日周资源预算、掉率和强度榜等待完整证据。详见[内容补充思路](CONTENT-SUPPLEMENT-2026-12-08.md)。

## 2026-12-08 GSC 页面呈现优化（已验收，待推送发布）

依据近期GSC导出，调整日语战斗与兑换码、英语设备／地区入口及メーツァ／モフリーネ详情的搜索标题、摘要或首屏答案；为日语战斗新增国服案例锚点，并维护「メッツァ」检索变体但不称其为官方名。兑换码首屏明确官方公告期限与当前有效状态未核实。原URL和地区证据边界保持。生产及预览构建、内容／类型／单元／文案检查通过；预览浏览器全量204/206，旧H1断言修正后目标用例10/10通过。尚未部署。范围、限制及复核口径见[GSC页面改进批次](SEARCH-DEMAND-UPDATE-2026-12-08.md)。

## 2026-12-06 索引发现与扫描告警修复

已重新提交现有Sitemap，Google当日读取成功、发现109个URL；11个旧noindex与新增英文详情的索引请求已接收，英文菜鸡请求遇日额度限制后停止，接收不等于已索引。精简22个英文document title的重复站名后缀，构建防止新增英文长标题；公开联系组件增加Cloudflare官方局部例外，线上保留直接邮箱／mailto并移除保护地址链接。正文H1、来源与修订日期、语言关系、装饰图alt及广告设置保持。本地81单元、206桌面／手机浏览器、类型与严格构建、文案审计及551项对照通过。

已通过[PR #48](https://github.com/aieasygames-alt/promilia-guide/pull/48)上线，功能SHA`299aec15c760a0c8490fe27c8c1549e90d2ae8e7`的main质量／生产CI通过；同SHA主域名技术136/136、113页内容与索引1,631/1,631、邮箱320px／无JS48/48通过。Bing新扫描`1206-index-fixes`已排队，保留旧扫描对照；不能声称后台告警已消失。逐项名单、配额及发布验收见[本批发布记录](../research/2026-12-06-index-scan-fixes/RELEASE.md)，后续记录提交以manifest及同提交Actions为准。

## 2026-12-06 三项多语言改进

补齐4角色、5奇波英文独立实用详情；目录、官方介绍图卡、搜索、sitemap和语言切换接入同一来源／译文修订门槛。英语下载与平台页加入地区和设备筛选，选择随三语切换保留，默认全部已覆盖地区；新增英文修订入口、6个FAQ意图短答（33→39），术语表3→17项并标明官方地区字样／资源标识／解释用语。日英页头与页尾使用对应作品名文字。

81单元、206桌面／手机浏览器、类型与严格构建、文案审计通过；113正式HTML、48攻略／系统文、27实用详情、96搜索页、109 Sitemap URL；113页／48稿2,289语言结构检查通过。已通过[PR #47](https://github.com/aieasygames-alt/promilia-guide/pull/47)上线，功能SHA `975bd1f765ed8d8b9c6fb5c3d7530dc6865b9b49`，main质量与生产CI均通过；同SHA主域名技术136/136、113页内容1,140/1,140及搜索／小屏／无JS15/15通过。复用原来源日期，未冒称独立母语人工审校或游戏实测，AdSense仍关闭。发布及线上验收见[实施与发布记录](../research/2026-12-06-localization-completion/README.md)；后续记录提交以manifest和同提交Actions为准。以下保留历史批次范围。

## 2026-12-06 多语言、本地化与完整度重审

完成100正式页语言关系及16主题48稿覆盖盘点；修正日文工具／进化前／后缀等表达、英文モフリーネ名称和语言标签、角色范围漏列及三语关于说明。英语FAQ26→33，补版本语言、官方下载、校验、预算、材料、重复奇波和刷新入口；中日同步游记与小屋新说明。明确英语仍缺9个独立详情、下载筛选和部分独立栏目，问数相同不代表语义全对等。保留旧锚点及原来源日期，广告关闭、未操作AdSense。

本地类型0错误／0警告（1既有提示）、78单元、196浏览器、严格构建与文案审计通过；100页／48稿1,989语言结构检查通过。正式100 HTML、48稿、18中日详情、83搜索页、96 Sitemap URL。已通过[PR #46](https://github.com/aieasygames-alt/promilia-guide/pull/46)上线，功能SHA `e9bf229d7a1ed957ee129f73f42e439f468d4b8b`；PR及main质量／生产验收均通过，同SHA主域名技术136/136、100页内容810/810及实际搜索／窄屏／无JS15/15通过。详见[本轮审计与发布记录](../research/2026-12-06-multilingual-audit/README.md)，未声称独立母语审校或游戏实测。后续记录提交以manifest及同提交Actions为准。

## 2026-12-06 图鉴实用资料更新

新增摩空球、菜鸡、艾妮丝中日6页实用详情，补位置与照料、产蛋与耕作、治疗与重击支援；三语奇波目录增加用途筛选、获取方式和攻略日期，角色目录及kibo/home/combat同步接通。复查两地官网各12名角色、国服18份奇波介绍图／24个不同名称及常驻公示；名单保持地区范围，历史属性快照不冒充当前全表。新增10条来源，广告保持关闭，未操作AdSense申请或重新读取GSC/Bing。

类型0错误／0警告（1既有提示）、77单元、正式构建和文案审计已通过；21页正文与边界198/198、搜索／320px／图片／筛选／无JS36/36、正式新详情浏览器12/12通过。正式100 HTML、48攻略、18中日实用详情、83搜索页、96 Sitemap URL。全量190项桌面／手机浏览器回归通过；已通过[PR #45](https://github.com/aieasygames-alt/promilia-guide/pull/45)上线，功能SHA `877a7332957ef3e0e017259f6c84d41e524e8f25`，PR全量190浏览器通过，主域名同SHA技术136/136、21页内容198/198及线上搜索／窄屏／图片／筛选／无JS36/36通过。见[本批研究及发布记录](../research/2026-12-06-catalog-refresh/README.md)。后续记录提交的最新SHA以manifest和对应Actions为准。风音花、柯瑞夏及刷新概率、13A地点等未核范围继续保留。

## 2026-12-06 活动期限与国服游记规则补充

三语福利resources 19→20：新增首期卡池／侦查队／剧情／游记六项截止对照，直接核国服游记日常与周常刷新、本期任务点数不计周上限、基础／付费档区别，并区分社区「奇波星结大作战」抽奖。新增两条官方来源；不将游记重置套给副本、商店或其他地区。风音花候选公测合集仍显示岚音花说明卡，柯瑞夏检索回到既有材料；未取得新的连续路线或精确解锁关联，不补造证据。广告关闭，AdSense申请未操作。见[本批研究与验证](../research/2026-12-06-rewards-deadlines/README.md)。本地类型0错误／0警告（1既有提示）、77单元、42相关浏览器、正式构建与文案审计通过；三语正式产物86/86，窄屏／搜索／无JS12/12。已通过[PR #44](https://github.com/aieasygames-alt/promilia-guide/pull/44)发布，功能SHA `804e458eed3010006c0384b456c049393ce7a658`；PR全量178浏览器通过，该SHA主域名技术136/136、三语内容86/86及搜索／窄屏／无JS12/12通过。后续记录提交的最新SHA以manifest和对应Actions为准。

## 2026-12-05 全站内容重审查

完成94个HTML的逐页结构／用途矩阵、16主题三语关键内容与43共享事实的交叉复核，形成80项共享评估；不声称全部127条来源本轮重新打开或独立游戏实测。9主题27篇语言稿修正活动时态、历史下载优化公告、国服App Store 1.0.2／3.9GB、日服旧包体日期与共享日本发行摘要；同步No.42／86位置引用、FAQ和角色／奇波目录范围。保留9个旧锚点、现有URL与广告关闭，未操作AdSense申请。

本地类型0错误／0警告（1既有提示）、77单元、178浏览器、严格构建、文案审计及94页488检查通过。仍缺柯瑞夏完整任务／坐标／连续录像／官方多语表与英文客户端名，风音花中文连续路线，以及部分概率／商店／派工实测。报告、证据边界与实际发布状态见[全站复审记录](../research/2026-12-05-content-reaudit/README.md)。 已通过[PR #43](https://github.com/aieasygames-alt/promilia-guide/pull/43)发布，功能SHA `f006de25e498018e31fc6a45b6cc2babbd190b6b`；该SHA主域名技术136/136、94页内容568/568、三语搜索／窄屏9/9通过。后续记录提交的最终SHA以manifest及同提交Actions为准。

## 2026-12-05 家园派工优先级实施

按用户「按照你建议的优先级来补充内容」完成P0、P1与页面内P2：三语home 10→11补燃火／手工／照料建筑候选、专用词条范围、照料三用途及四类非食材反查；三语kibo-guide 18→19补摩空球投食点用途和互链。新增三语自填清单，检查逐岗缺口／多排、人数超额和重复个体，候选仅备忘，无账号读取或持久保存。维持原URL及广告关闭，未操作AdSense。第三方工具只作为归因候选，不采用日均、数值倍率、23／32为上限或工具X/Y为客户端坐标。见[实施证据](../research/2026-12-05-taptap-content-gap/IMPLEMENTATION.md)与[计划](TAPTAP-HOME-CONTENT-PLAN-2026-12-05.md)。

本地类型检查0错误／0警告（1个既有deprecated API提示）、77单元、48相关桌面／手机浏览器、严格构建与文案审计通过；6页正文／来源／锚点／边界143/143通过。320px清单和正文已查看，页面与表格无横向溢出，无JS备用操作可读。正式94 HTML、48攻略、77搜索页、90 Sitemap URL保持。已通过[PR #42](https://github.com/aieasygames-alt/promilia-guide/pull/42)发布，功能SHA `a2e0714642a85c4048520ae51d6769580131e217`，PR全量178浏览器通过。该SHA主域名技术136/136、6页正文143/143、线上交互／窄屏／无JS／搜索23/23通过；搜索「空脉叶片」可达家园新增材料段。后续仅记录提交的最终SHA以manifest及同提交Actions为准。

## 2026-12-05 卡片、周期商店与官方KRISHA补证

三语奇波／福利17→18，补幻彩的星结卡实机效果原文、幻域兽共享周次数与野外特殊形态限制、日渡尘影三项价格与本期限购及360代币两蛋预算。日本官方原帖与宣传图已核セレーシャ／KRISHA，图鉴改为官方宣传图拼写，英文客户端名仍待核；柯瑞夏中日详情2→3。完整图标、概率、保底、商店及固定重置、中文精确任务与坐标和无剪辑录像仍未齐。广告保持关闭。详见[本批研究](../research/2026-12-05-evidence-followup/README.md)。 已经由[PR #41](https://github.com/aieasygames-alt/promilia-guide/pull/41)发布，功能SHA `7dcc17dc95f5dce3f936c4155903fbfe8b69d213`；77单元、40本地相关浏览器、PR全量170浏览器、类型、严格构建与文案审计通过。主域名同SHA技术136/136、12页内容154/154通过，另中日6页320px检查通过。94 HTML、48攻略、77搜索页、90 Sitemap URL保持；记录提交后的最终SHA以manifest及同提交Actions为准。

## 2026-12-05 奇波特殊形态与日渡尘影周期奖励

已有奇波／福利三语16→17，新增辨识检查表、官方常驻／轮替与单双队伍规则、第二周资源检查。保留概率、图标全表、卡片保证、固定重置时间和完整商店规则的未核实项；未更改广告。77单元、40相关浏览器、类型、严格构建和文案审计通过，320px表格与日语目录跳转已检查。来源与发布验收见[研究记录](../research/2026-12-05-variants-weekly/README.md)。 已经由[PR #40](https://github.com/aieasygames-alt/promilia-guide/pull/40)发布，功能SHA `851264ade67cc9f6dce12848f81a8cf5d942027c`；PR全量170浏览器通过，主域名同SHA技术136/136、6页内容117/117通过。正式搜索可达新正文，robots与ads.txt保持；后续记录提交以manifest及同提交main CI为准。

## 2026-12-05 国服牧场缺料与奇波小屋整理

本轮home三语修订9→10，补蜜汁／奶／蛋放养候选和照料分工；kibo三语15→16，补用途保留表、锁定核对和重复个体比较。直接操作TapTap材料筛选并查看B站相关实机片段，日均收益、批量选择全流程、返还与撤回仍未验证。无新URL、无广告设置变更。见[研究记录](../research/2026-12-05-ranch-storage/README.md)。已通过[PR #39](https://github.com/aieasygames-alt/promilia-guide/pull/39)发布，功能SHA `432f5eb4d851b52f25a8527ad25519baf1923f21`；77单元、40相关本地浏览器、PR全量170浏览器、严格构建与文案审计通过。该SHA主域名技术136/136、6页正文／来源／边界102/102通过。修复更新列表测试对上一批标题的固定断言，现检查当前标题、日期顺序和可访问链接。正式94 HTML、48攻略、77搜索页、90 Sitemap URL保持，广告关闭；后续记录提交以线上manifest和同提交Actions为准。

## 2026-12-05 既有素材配图与近期选题补充

已按用户要求为メーツァ中日详情、三语战斗与家园共8页补既有用户图片；メーツァ保留官方人物主图，奇波旅伴插画不冒认人物或机制。福利页三语修订16，补国服「奇波侦查队」04:00 UTC+8日程、主线前置、提前星结计分，以及国服商城装扮和日本礼包第2天登录领取条件；清除日本预告段过时表述并保留旧锚点。

本批收集两地官方活动／装扮和B站、TapTap、X的公开讨论信号，下一轮优先牧场按缺口选奇波、爆仓与放生、特殊形态辨识；播放／收藏只决定研究优先级，不证明标题的收益／刷新机制。未取得新的完整维护补丁日志；路线、坐标与官方多语对照缺口保留。见[研究与来源](../research/2026-12-05-images-topics/README.md)和[选题计划](CONTENT-TOPICS-2026-12-05.md)。

本地77单元、24相关浏览器回归、16桌面／手机图片检查、类型、正式构建与文案审计通过。通过[PR #38](https://github.com/aieasygames-alt/promilia-guide/pull/38)发布，功能SHA `e5fa579f34e9d3c20a81d3e20229db80f08cbd0f`；PR全量170浏览器测试通过，主域名同SHA技术136/136、11页正文／图片／来源132/132通过。正式94 HTML、48篇攻略、77搜索页、90 Sitemap URL不变，广告关闭。后续记录提交会继续部署，最新SHA以manifest及同提交验收为准。

## 2026-12-05 搜索需求与メーツァ／牧场补充

实际读取GSC及Bing近期后台与导出，按可用完整日期区分搜索类型及查询／页面，原始业务数据仅在本机忽略目录。已补中日メーツァ详情（3→4）、三语战斗（9→10）和家园（8→9），新增种子回收排查、木风刻印奇波比较、日本牧场解锁、食材生产者与回收岗位；角色目录与更新记录接通。来源与口径见[本批研究](../research/2026-12-05-search-intent/README.md)。无新攻略URL或广告设置修改；不把12月3日更新归因为尚未覆盖该日期的数据增长。

本地类型、77单元、24项相关桌面／手机浏览器测试、严格正式构建与文案审计通过，正式94个HTML、48篇攻略、77个搜索页、90条Sitemap URL保持。已通过[PR #37](https://github.com/aieasygames-alt/promilia-guide/pull/37)发布，功能SHA `009cb1022fac9c0cc8880513affa171f2eff5fa9`；PR全量170浏览器测试成功，主域名同SHA技术136/136、11页正文／来源／目录等89/89通过。后续记录提交以线上manifest及Actions为准；以下为历史批次。

## 2026-12-03 风音花、摩空球与柯瑞夏第三方续查

新增No.42／86日本向分布原图、两条摩空球公测位置／追踪实录，以及柯瑞夏第二分集“抓捕全流程”（21:54）的入口。三语奇波系统文14→15，柯瑞夏中日详情1→2。长分集约一分钟后遇登录限制，尚未核全段及片尾；中文精确任务名、数字坐标、官方多语表与英文客户端正式名继续待证。风音花可按编号看第三方分布图，中文连续带跑仍未核。未用旧二测“岚音花”资料证明公测更名。见[本次来源与范围](../research/2026-12-03-kibo-evidence/README.md)。 已通过[PR #36](https://github.com/aieasygames-alt/promilia-guide/pull/36)上线，功能SHA `26580be08b3a2bf8c4ba5ada3ba7e83311a5d7a0`；该SHA技术136/136、5页正文／新来源及边界等51/51通过。类型、77单元、8项本地正式产物回归、严格构建与文案审计通过，PR全量CI成功。94个HTML、77搜索页、90条Sitemap URL保持；后续记录提交SHA以线上manifest为准。

## 2026-12-03 小玉、枫糖与森彩灵蝶下一轮补充

新增中日小玉、枫糖／メイプル实用详情4个URL，补配队替代、状态与刻印操作、奇波及装备选择；已有森彩灵蝶详情加入日本No.171モルフォーレ主线、FURY、鞍具和飞行许可，保留国服来源与条件边界。三语战斗和奇波系统文、角色目录与更新记录同步。中日每语言7份角色资料、3份角色实用详情，奇波7份资料、3份实用详情；48篇攻略保持。

本地77单元／170浏览器测试、类型检查、严格正式构建与文案审计通过。正式94个HTML、90条Sitemap URL、77个搜索页，桌面／手机视觉和正式搜索点击通过。已通过[PR #35](https://github.com/aieasygames-alt/promilia-guide/pull/35)上线，功能提交`51877cf542a85990246a86c701035ec9d4a1accd`；主域名同SHA技术136/136、93页正文与边界等492/492通过，线上日本语搜索可进入小玉新详情。正式产物另16项相关浏览器回归通过，main质量及生产CI成功。IndexNow的90个URL通知获两入口HTTP 200，仅代表接收。没有重新读取GSC／Bing或更改AdSense后台；后续记录提交的SHA以线上manifest为准。见[本批研究与验证](../research/2026-12-03-character-kibo/README.md)。

## 2026-12-02 奇波实用图鉴补充

按用户确认的计划新增森彩灵蝶、柯瑞夏中日实用详情（4个URL），完善已有绒心布里尼中日详情排查；三语目录增加按获取与用途查找入口，官方介绍图卡片接通攻略。三语kibo-guide修订12→13。名称资源标识与客户端英文名分别说明，跨语言身份匹配与地区规则保留边界，没有补造坐标、任务名、配方或概率。

本地77单元／162浏览器全量及68项后续相关回归通过，类型、严格生产构建与文案审计通过；生产90个HTML、86条Sitemap URL，48篇攻略保持。已通过[PR #34](https://github.com/aieasygames-alt/promilia-guide/pull/34)上线，功能提交`d530cf19f9033c4a9ee5e2a51d97d64bf1844564`，main质量及生产CI成功。主域名同SHA技术136/136、89个公开HTML正文与边界373/373通过；实际搜索可进入森彩灵蝶新详情。旧星鳐URL仍200但noindex、不可搜索且不在当前产物／Sitemap，不记为已删除。结果见[本批研究与交付记录](../research/2026-12-02-kibo-catalog/README.md)；后续记录提交SHA以线上manifest为准。

## 2026-12-02 客服与账号排查小批更新

本批更新三语support与三份现有离线故障表：增加换设备后角色缺失的地区／渠道／登录方法／UID对照和客服交接，更新家园停产、奇波未出现、日常锁定与活动未到账的分流。直接重读中日FAQ，未进行账号恢复、工单提交、游戏实测或独立母语审校。来源依赖同步，标题和URL保留。实施与验收见[本批记录](../research/2026-12-02-support-refresh/README.md)。

已通过[PR #33](https://github.com/aieasygames-alt/promilia-guide/pull/33)发布，功能提交`a8186dbd0fc2fffe30569a361a573b8db71ae8a4`；主域名同SHA技术136/136、85个公开HTML内容与边界272/272通过。三语正文和三份txt一致，浏览器搜索“换设备”首条能进入新增流程。本地77单元／154浏览器测试通过，正式86个HTML，48篇攻略与82条Sitemap URL不变；后续仅记录提交的SHA以线上manifest为准。

本批基线为`0546641`：已有ads.txt与发布商验证meta、广告仍关闭，薄实体页已由最新代码排除正式产物；下方PR32的102个HTML与未配置验证信息是较早快照。本批保持验证文件、robots、索引门槛与导航实现，当前线上SHA以`/build-info.json`为准。


## 2026-12-02 隐私、联系与实用工具发布批次

已按用户要求通过[PR #32](https://github.com/aieasygames-alt/promilia-guide/pull/32)上线，功能提交`754097d35e4648e02951ca5c83ce740696c09f28`。三语隐私页、三类实用工具、真实联系邮箱、图片图注清理及禁广告检查已发布，广告保持关闭。发布前77单元／154浏览器测试及102个HTML生产构建通过；主域名同提交技术136/136、101页内容与边界624/624通过，main质量及生产验收均成功。浏览器实测邮箱与订单计算正常。授权及[实际发布记录](../research/2026-12-02-adsense-audit/RELEASE.md)已保存。以下“未部署”是此前阶段快照，后续文档维护仍会部署，当前版本以线上清单和对应Actions为准。

## 2026-12-02 AdSense准备修复：本地验证通过，未部署

同日联系渠道补充：已将用户提供的 `minigameuser3@gmail.com` 配置为三语隐私与反馈的默认邮箱。提供的发布商ID仅记录为待成年人账户持有人处理的信息，未加载广告脚本、关联账户或启用广告。见[联系渠道续记](../research/2026-12-02-adsense-audit/CONTACT-FOLLOWUP.md)；下文邮箱待配置是补充前快照。

按用户指示新增三语隐私页及全站入口；家园订单、奇波捕获预算和战斗排查工具进入三语共9篇既有系统文。图片保留，去掉重复的素材提供者标签，保留版权和有用语境。新增广告白名单与构建检查，16个薄详情及搜索等页面显式禁广告；当前所有广告仍关闭。支持配置真实私密联系邮箱，但尚未填入实际地址。

类型检查0错误／0警告、77项单元测试、154项完整桌面／手机浏览器测试、14项生产专项复验、严格正式构建、文案审计和本地HTTP验收通过。正式产物102个HTML、Sitemap82条，48/48攻略可发布。未提交、推送、部署或申请AdSense；CMP、真实账户／发布商ID及上线后广告布局需在接入时落实。详见[修复与验证记录](../research/2026-12-02-adsense-audit/IMPLEMENTATION.md)。

## 2026-12-02 同日续查：新增公测投卡与获得录像

已直接核对三颗西柚树12月1日05:52公测录像：约04:49起有瞄准和选卡，05:46可见柯瑞夏NEW获得界面。三语奇波攻略修订10→11，补上操作参考和时间点，新增1条社区来源。完整主线解锁过程及逐帧剪辑连续性仍未验证，不提供固定卡数或必成概率。

中文主线合集第23分集列第二章第六幕“风暴阴霾之下”，可作为任务名候选，但缺与柯瑞夏解锁直接关联的提示；地图未取得可靠数字坐标。官方多语表和英文客户端名称仍未找到，社区译名未采用。详见[本次续查](../research/2026-12-02-krisha-route/FOLLOWUP.md)。以下首轮的“缺完整战斗投卡录像”属于当时快照，已由本次关键片段补证推进。此次本地类型、内容及译文修订、正式构建、文案审计与三语新来源／时间点检查均通过，48/48攻略可发布、来源102／98已核；本次线上验收另看对应提交与Actions。

## 2026-12-02 柯瑞夏路线与名称补证已上线

已取得中文公测版图鉴视频、当期玩家主线解锁讨论和中文个体数据库，并重读AppMedia日文个体页。No.196、木／光、外观与两项具体特性支持「柯瑞夏 ↔ セレーシャ」的第三方交叉对应；中文资料支持弗利斯当地主线、丰饶谷地南侧标记及两只幻域兽共享每周一次捕获次数。已补入三语奇波系统文，来源及边界见[本次补证记录](../research/2026-12-02-krisha-route/README.md)。

中文精确任务全名、固定等级、数字坐标、完整战斗投卡录像和英文客户端正式名称仍待补齐；不把日文任务名或旧测试资料移作国服证明。下文12月1日“待补”是当时快照。

[PR #29](https://github.com/aieasygames-alt/promilia-guide/pull/29)已合并，功能提交`c6fbc3836d0514c4f02dcf9bf1712d7d2a64a5e8`已在正式站验收：同SHA技术136/136，三语正文均与本地构建一致，关键来源链接齐全；实际搜索“柯瑞夏”返回3项，第一项可进入新增路线。IndexNow提交79个URL，两入口HTTP 200，仅代表通知接收。类型检查0错误/0警告、73单元测试、140浏览器测试和文案审计通过。48/48攻略可发布，来源101／97已核。详见[验收摘要](../research/2026-12-02-krisha-route/verification.json)；后续记录维护提交也会部署，当前版本以线上manifest及对应Actions为准。

## 2026-12-01 搜索需求版本已上线，生产验收通过

本次修订三语言配置、小玉战斗、奇波系统、入门、活动资源共15篇语言稿；新增中日绒心布里尼／モフリーネ实用详情（同一已有URL），补地图筛选、选蛋孵化、光刻印用途，并保持原索引发布门槛。韩国官方PC建议160GB／安装约85GB与中日120GB分列；日服日常和12月3日活动按来源范围整理。总文章48/48可发布、待审0、过期0；来源98／94已核，事实43／40有效；实用实体详情中日各2篇。无独立游戏实测或独立母语审校的新声明。

[执行结果](SEARCH-DEMAND-UPDATE-2026-12-01.md)与[证据／验收记录](../research/2026-12-01-version-update/README.md)记录实际范围。四个重点页的GSC过滤数据和URL检查已读；原始指标保留忽略目录。柯瑞夏正式服路线仍待完整证据，未硬套日文名称或旧测试视频。

已通过[PR #27](https://github.com/aieasygames-alt/promilia-guide/pull/27)上线，功能提交`423af599a68c37b1bcdbe36c53ada2ef09ff4fa0`。[main质量与生产部署检查](https://github.com/aieasygames-alt/promilia-guide/actions/runs/46666909326)成功；主域名同SHA技术136/136通过，17个受影响页面正文与本地构建一致，另2个薄简介索引边界通过。日语实际搜索返回4项且详情可达；IndexNow提交79个sitemap URL，两入口均HTTP 200，仅表示通知接收。发布后的文档维护提交也会自动部署，当前SHA以线上build-info.json及对应Actions为准。下文盘点与历史数字为实施前快照。

## 2026-12-01 当前盘点与下一版准备

线上与本地HEAD均为`7b8726e2102b60006e78e1ef8d7ade02f263620a`（11月28日生产构建）。当前为简中／日语／英语三语言，各16篇攻略及系统文章，合计48/48可发布、待审0、过期0；来源90条／86条已核对，事实43项／40项有效。中日每语言33问FAQ、各1篇可发布实用实体详情，英语26问FAQ。目录名单／介绍图与实用实体详情分别计数。

已读取GSC与Bing近期原始数据，并完成[12月1日下一版准备](SEARCH-DEMAND-UPDATE-2026-12-01.md)。下一步先维护地区下载、码／福利／客服，再深化小玉与少量实体；家园、英语系统、森彩灵蝶、米砂及图片扩展已有11月28日成果，不再按未开发处理。原始业务指标保留本机忽略目录。本轮只更新规划和盘点记录，没有改动公开攻略或部署。下方双语、30篇等为历史批次快照。

## 2026-11-25 当前全部开发内容发布

用户明确要求全部开发内容上线及线上验证，并允许后续逐步修复。已记录8篇中日文当前新稿／修订的本次会话发布确认，正式文章增至30篇；双语图鉴、每语言26问FAQ、栏目导航、地区筛选修复、标题搜索及来源维护一并发布。实体详细机制与实机未知事项继续按证据边界标注。本次确认不另称独立语言审校或游戏实操完成。

发布授权、构建及生产验收见[本批发布记录](../research/2026-11-25-full-release/README.md)。 已经由PR #7上线，功能SHA `f8a3e5f3ab362c59bc59821699740075c486641b`；main质量与部署验收成功，同SHA技术98/98、正文和索引边界160/160通过，4份下载字节匹配及双语实际搜索、320px交互点验正常。下方“未推送、待审”等描述是此前开发阶段的历史快照。

## 2026-11-24 后续：登录、国服故障处理与客服分流

新增support中日文2篇；getting-started、download、requirements各中日文2篇待审修订，共8篇语言稿。补国服实名登录、PC校验与资源失败、闪退、准确游戏内客服路径和渠道账号分流；与日本启动器、日语咨询及回复条件分开。新增1条来源、2条事实。新稿与修订均为draft，未继承旧审核；本轮未推送或部署，原28篇正式文章继续保留。

已修复文章标题未进入站内检索正文的问题，双语标题搜索通过。完整回归0错误/0警告、66单元测试与62浏览器测试通过；预览80个HTML/44搜索页，正式74个HTML/42搜索页，本地正式HTTP 79/79通过。编辑预览30篇中22可发布/8待审/0过期，正式模式28可发布/2新稿待审。详见[本轮交付、证据与指纹](../research/2026-11-24-login-support/README.md)。首日任务链、家园生产、野外捕获及具体养成数值仍待补证，下方为此前批次记录。

## 2026-11-24 栏目完成度补齐：本地开发已验证

在已上线基线`7fb974772c4254a948d5ec85484b30d8404536c2`之后，新增双语图鉴、每语言26问FAQ、5条日本官网地区设定及攻略/系统任务导航；更新页按实际28篇语言稿更新，区分官方公告与本站记录。修复Metsa的地区筛选、日文FAQ失效引用和相关问题入口。每语言11篇攻略、3篇系统指南、5名角色介绍、5种奇波介绍；实用角色/奇波完整详情仍为0，不将设定资料称为完整玩法攻略。

本地分支`codex/content-completeness-20261124`，本批未提交、推送或部署。完整回归通过：类型检查0错误/0警告、66项单元测试、58项桌面/手机浏览器测试；预览78个HTML、正式74个HTML，两种构建各42个搜索页。详见[本轮交付与验证](../research/2026-11-24-content-completeness/README.md)和[栏目完成度及后续优先级](CONTENT-COMPLETENESS-2026-11-24.md)。问答“依赖有效”不等于所有玩法已实测，其中明确说明的未知项仍待核实。下方为此前发布及开发历史。

## 2026-11-24 此前全部开发内容已上线，生产验证通过

用户明确要求全部开发内容推送上线并做好线上验证，已据此将当前22篇中日文新稿／修订提升为正式稿，9项共享事实同时提升并清空覆盖。合计28/28篇可发布、待审0、过期0；来源50（46 verified）、事实38（有效34）。逐篇前后指纹及授权见[本批发布记录](../research/2026-11-24-full-release/README.md)。

本次确认覆盖当前正文与译文，不另称独立语言校阅或游戏实操完成。已通过PR #6上线，功能发布SHA为`23148a57814123a4a53e41561c0b96597023b5d0`。main质量检查和Pages生产验收成功，主域名同SHA技术检查86/86、正文与边界132/132、4份下载字节匹配及双语搜索交互验证通过；完整本地61项单元、50项浏览器测试通过。实际部署和验收见[本批摘要](../research/2026-11-24-full-release/verification.json)。后续记录维护提交仍自动部署，当前版本以线上build-info.json和对应Actions为准。下方22篇／20篇待审为开发阶段历史。

## 2026-11-24 后续：测试充值返还与账号领取条件

新增recharge-return中日文2篇，resources、getting-started、reroll中日文6篇继续修订。国服FAQ第3/4节补原充值账号、渠道与iOS领取、200%／150%／125%分段、凭证、创角和邮件两项365天，以及全部解锁的预约／社媒邮箱奖励；日本首抽另引删除后不可恢复条款。详见[本批交接与全部22篇指纹](../research/2026-11-24-account-rewards/README.md)。

当前内容共28篇：生产选择26可发布／2新稿待审，正式输出仍为26篇原已审稿；预览6可发布／22待审（11主题），过期0。来源50（46 verified），事实38，生产有效30／预览34，待审共享覆盖9项。新draft位于guides，不自动进入生产；20篇旧URL改稿继续在revisions。未推送、部署、查询个人账单或填写新审核。下方20篇为上一批状态。

## 2026-11-24 后续：下载失败、启动与闪退处理

按日本官方FAQ第4/5节及公开客服页，继续修订download、requirements、getting-started中日文6篇；校验、追加数据、设备闪退分别处理，补实际安装盘、SSD、客服语言与本地故障记录表。仍为10主题20篇待审，生产26篇原已审稿，未增加URL、推送或部署。最新全量指纹与核验见[本批交接](../research/2026-11-24-launch-troubleshooting/README.md)。

来源48（44 verified）、事实35、共享覆盖仍9项；生产有效27、预览31，事实与译文过期0。新故障事实只被待审稿引用。正式客户端复现、账号恢复菜单与日本卡池全文仍待独立证据；客服入口存在不等于已提交或受理。

## 2026-11-24 后续：日本预约邮件与奇波来源补证

已重读日本FAQ第3节与预约页，补预约特典开服后游戏内邮件、六个人数档位、クロディーメ与巢穴キラミィ区分。20枚是页面三个档位列值合计，不是限定抽数或每轮重领奖励。resources、getting-started、reroll、kibo-guide各中日文8篇继续修订，合计10主题20篇待审；[本批交付及全部最新指纹](../research/2026-11-24-jp-rewards/README.md)替代此前部分文章快照。

来源47（43 verified）、事实34、共享事实覆盖9项；生产26篇可发布、预览6可发布/20待审，过期0；有效事实生产26、预览30。新增事实只在草稿被引用，生产旧正文保持基线。本批未推送、部署或记录新的审核通过。日本卡池本轮仍无独立完整规则。

## 2026-11-24 下一轮：国服当期卡池规则与首抽资源修订

已读国服两项11月24日正式公告：角色「桃笺为契」连续70次未得后递增、90次必得限定五星；灵子「绯影入怀」60次后递增、80次必得。各自同类共享/继承，获得对应限定五星后重置，均至12/17 03:59 UTC+8。基础概率、票券用途与日本版规则仍独立待核。

新增banner-rules、reroll、resources各中日文6篇待审，与前12篇合计18篇；详见[本轮交付](../research/2026-11-24-banner-rules/README.md)。来源46（42 verified）、事实33、共享事实覆盖9项；生产26可发布，预览8可发布/18待审，事实与译文过期0。生产有效25项、预览29项。本轮没有推送或部署。下方12篇/8覆盖等为较早批次。

## 2026-11-24 后续：预下载已公告开始，PC专页已核实

本日继续取得两地独立预下载开始公告、日本PC下载页和国服App Store1.0.1展示。原6主题12篇待审稿继续修订，未新增URL；当前逐篇指纹、证据和交接见[本轮分发更新](../research/2026-11-24-distribution-followup/README.md)。日本PC速查可前往官方专页；国服PC/Android文件未取得，具体安装器仍pending。预下载开始不代表游戏服务已开。

来源共44条（40 verified），事实仍33项，共享事实待审覆盖8项；生产有效25项，预览28项。生产26篇可发布，预览14篇可发布、12篇待审，过期0。尚未推送、部署或把继续研究记作审核确认。下方6项覆盖与39来源属于本日较早批次。

## 2026-11-24 预下载与容量：6主题12篇修订待本批确认

已分别核对两地11月24日FAQ，补齐建议空间、正式配置、开服计划小时、安装顺序与同账号进度共享。中日文requirements、download、launch、platforms、global-release、getting-started共12篇在revisions中待审；生产仍为26篇原已审稿。预览26篇中14篇可发布、12篇待审，事实/译文过期0。来源39条（35条verified）、事实33项；生产有效25项，预览27项。6项已有事实修订仅随预览覆盖。

交接、逐篇指纹、证据边界及验证结果见[本轮交付](../research/2026-11-24-preload-capacity/README.md)。手机55GB以上与PC120GB以上为建议预留空间；实际安装器、完整下载/占用和可登录状态仍待验证。本批未推送或部署；下方“开服小时未知”等描述保留为历史批次状态。

## 2026-11-23 本批18篇获会话发布确认，进入生产发布

用户在本批预览交付后明确要求“部署到线上”。已将9主题18篇中日文修订转入正式稿并移除待审文件，逐篇记录本次发布确认、日期和前后SHA256，见[本批发布授权](../research/2026-11-23-trends-content/release-approval.json)。这条指令记录为当前稿件的发布确认，不另称独立语言审校。26篇攻略均满足正式发布条件；实体详情仍保持草稿与noindex，未知安装容量、开服小时、游戏机制不因发布而成为确定事实。

部署执行与最终生产验收以[部署记录](DEPLOYMENT-LOG.md)及同SHA云端检查为准。下方为授权前的研究与审核历史。

## 2026-11-23 Trends后续：9主题18篇修订已补充，等待本批正文与语言审核

按用户指示依次补充配置、首抽、兑换码、公测时间、下载、平台、发行地区、首日准备和福利。此前6篇GSC修订继续完善，新增12篇同URL修订，合计18篇；正式仍保留26篇已审稿。编辑预览选择8篇原稿及18篇待审稿，事实与译文修订无过期。详见[本轮交付](../research/2026-11-23-trends-content/README.md)及[逐篇指纹](../research/2026-11-23-trends-content/changed-articles.json)。

核实截图对象为连写搜索词AzurPromilia，不是游戏主题；另补查游戏主题近一个月的Top/Rising各50条，按PC、官网、日程与地区意图补既有页面。新增4条来源和2项事实：日本Google Play实际可见事前注册按钮，繁中官网提供台湾App Store和独立Play链接。当前33条来源（29条verified）、28项事实（20项有效）。未新增网站语言或更改设备矩阵范围。

台湾GSC已分别查看国家筛选下查询和页面，可见行与汇总不足以形成完整解释，具体指标仅保存在本机忽略目录。完整安装容量、PC安装器、开服小时和正式版实机步骤仍待独立证据。内容编写授权不记作人工审核或生产发布，未继承旧稿审核署名。

本地Node22.23.4类型检查0错误/0警告（既有弃用提示1处）、57项单元测试、50项桌面/手机浏览器回归通过；修订预览72 HTML/34搜索页，严格正式构建68 HTML/34搜索页，内链与发布隔离检查通过。完整结果见[本地检查](../research/2026-11-23-trends-content/verification.md)。下方6篇待审、29条来源等数字是本日较早批次的历史状态。

## 2026-11-23 GSC核心内容修订，等待本批正文与语言审核

本轮按配置容量→首抽→兑换码→实体资料的顺序完成中日文内容修订与官方补证，见[实施与复查方案](GSC-REFRESH-2026-11-23.md)及[来源记录](../research/2026-11-23-gsc-refresh/evidence.md)。6篇攻略以独立revisions保留，正式构建仍使用26篇既有已审稿；编辑预览选择20篇原稿和6篇本批待审修订，事实与译文修订无过期。

Metsa增加日本官方独立人物来源，中文保留日文姓名；Cabbird增加独立生态来源。两项实体共4个语言详情有待审正文，实用技能、捕捉与效率证据仍不足，保持noindex并排除站点地图和搜索。未填写新的人工审核署名，未把旧审核扩大到本次改写。生产是否更新以本批明确审核确认与后续部署记录为准。

当前本地验证：Node22.23.4类型检查0错误/0警告（既有API弃用提示1处），57项单元测试、50项桌面/手机浏览器测试通过；正式构建68 HTML/34搜索页、修订预览72 HTML/34搜索页，内链、索引边界与发布隔离检查通过。历史修订记录已排除站内搜索及搜索结果摘要，减少旧撤回信息污染。具体预览部署与最终验收以本批研究目录中的记录为准。

本次GSC原始指标与基线仅存放在本机忽略目录artifacts/gsc/2026-11-23，不进入public仓库或审核包。实际发布后按14个完整数据日和28日窗口复查，不承诺未经测量的点击增长。

## 2026-11-21 全量内容已上线，生产验证通过

项目负责人在本会话明确确认本批全部待审内容审核通过，并授权所有开发内容上线及线上验证。已为18篇最新修订/新稿分别记录真实会话确认、日期与当前修订号，见[逐篇审核记录](../research/2026-11-21-content-release/approval.json)。当前26/26篇语言稿满足发布条件、待审0、事实/译文过期0；首批核心发布门槛10/10。来源26条（22条verified）、事实26条（18条有效），未知游戏规则保持未知。

发布包括此前三轮的地区入口、两地预下载计划、福利条件、卡池核验、首日准备、家园与奇波指南。新增家园/奇波共4篇语言稿，另14篇修订；保留既有8篇。正式客户端、完整概率和实机任务链仍按证据说明，不因审核通过变为确定规则。已通过PR #3合并上线，功能发布SHA为`6b165078973eb38ec3c5b07a980f5582fb3ade92`。main CI与Pages生产部署均成功，正式主域名同SHA技术检查82/82、额外内容与索引边界107/107通过；双语页面、语言切换和日语搜索实测正常。完整结果见[部署记录](DEPLOYMENT-LOG.md)与[本批验收摘要](../research/2026-11-21-content-release/verification.json)。以下为历史阶段状态，不代表当前文章数量或发布进度。

## 2026-11-21 第三轮：福利档位、商店玩法与回放线索

本轮[6主题12篇语言稿](../research/2026-11-21-formal-rules/README.md)已补福利预览可见日数/等级/主线奖励行、当前客户端商店展示，以及两地独立家园/奇波玩法介绍。日本官方回放的自动字幕面板可读取，已定位五类卡池与开服段落；画面不可播放，字幕有专名/日期误识别，数值继续待核，不进入倒计时或保底预算。

当前26篇语言稿、8篇可发布、18篇待审、事实/译文过期0；26来源（22条verified）、26事实（18条有效）。来源身份核验不等于节目所有规则核验。完整福利协议、两地卡池全文、正式客户端与实机任务链未完成，具体缺项见[持续核验队列](../research/2026-11-21-next-round/verification-queue.json)。固定Node22.23.4下检查0错误/0警告（既有提示1处）、55单元与46浏览器测试通过，预览72 HTML/34搜索页。本轮未推送或上线，生产仍为此前22篇。下文为历史批次。

## 2026-11-21 第二轮：领取步骤与地区日程补证

本轮在原内容扩充分支上完成 [8个主题、16篇语言稿的进一步修订](../research/2026-11-21-next-round/README.md)。新增国服巢穴探索规则：预下载计划为11/24 15:00 UTC+8，奖励默认绑定参与蛮啾通行证下首个角色，首次游戏登录后365个自然日内领取。日本活动完整任务、奖励、助力计数已复读。领取步骤、期限对照、未到账排查、下载故障分流和卡池计数记录示例已补齐；完整正式卡池与实机任务链仍待材料。

当前本地26篇语言稿、8篇可发布、18篇待审、事实/译文过期0；23条来源（19条verified）、22条事实（15条有效）。线上仍为此前22篇。本轮没有推送、远端CI或生产部署；下方的旧数字和上线记录仅描述历史批次。

## 2026-11-21 内容扩充分支补充

生产基线仍为此前已发布的22篇语言稿。本地`codex/community-content-expansion`已形成 [18篇语言修订/新稿及审核预览](../research/2026-11-21-content-implementation/README.md)：总稿件26篇，8篇沿用原已审状态，18篇当前修订待审，过期事实/译文0。福利图与日本活动规则新增证据已落地；日本预下载计划为11/24 16:00 JST，当前安装器/开服小时另核。本分支未执行生产发布；下方上线状态记录仍用于既有生产版本。

更新：2026-11-21，北京时间。本批可信度修复与八篇重写内容已上线，功能发布提交为 `2586ed07cbfc16e55dffd82bb6f2f7e70fd34491`（[PR #1](https://github.com/aieasygames-alt/promilia-guide/pull/1)）。[main CI 与生产部署验收](https://github.com/aieasygames-alt/promilia-guide/actions/runs/44883162734) 均成功，正式域名同 SHA 技术检查 74/74、额外内容与索引边界检查 47/47 通过。本文为该已验证发布的记录；后续文档维护提交的最新部署结果以对应 main Actions 和线上 `build-info.json` 为准。

项目负责人已确认 8 篇重写内容人工审核通过并授权上线；当前 22/22 篇语言稿满足发布条件。仓库为 PUBLIC，托管 CI 已恢复正常；main 分支保护尚未配置。接下来从执行队列 T2、T3 推进，T1 发布和 T4 本次人工审核已完成。

## 当前范围

沿用 Astro、TypeScript、Markdown/JSON、Pagefind 和 Cloudflare Pages，保留简中与日语，不新增 CMS、账号、评论或更多语言。

当前数字由 `npm run content:status -- --json` 读取实际文件得出：

| 项目 | 当前值 |
| --- | --- |
| 语言稿件 | 22 篇 |
| 满足正式发布条件 | 22 篇：核心主题 12 篇、战斗 2 篇、本次重写审核 8 篇 |
| 待人工审核 | 0 篇；兑换码、重抽、卡池规则、资源双语已于 2026-11-21 获人工审核确认 |
| 事实／译文修订过期 | 0 篇 |
| 来源 | 19 条，15 条 verified；状态不代表本次重新全面核验 |
| 结构化事实 | 19 条，10 条满足有效证据检查 |
| 正式资料目录 | 4 名角色、5 种奇波，共 18 个语言条目 |
| 额外待核验资料 | 2 名角色，仅预览可见 |
| 满足详情索引条件 | 0 页；摘要页保留，但 noindex、退出站点地图及站内搜索 |
| 可核验有效兑换码 | 0 组；6 个旧字符串保留为待核验记录 |

## 本轮已实现

1. 三条不能复核的旧公告降为 unavailable；恢复核心稿件保守正文。八篇新增规则稿先撤回旧审核签名，重写为核验清单与判断条件，再按项目负责人本次确认记录独立人工审核。
2. 新增从官网资讯列表核对的 11 月 20 日福利原文，限制为国服公告的登录 66 抽、探索与任务累计 510 抽以上，不推断合计、首日领取、日本规则或保底。
3. 首页加入国服／日本各自的行动入口。共享地区日程、预下载计划与真实开放状态；具体小时未知时不生成倒计时。时间到达只显示待核验，真实开放必须有独立证据。
4. 分发矩阵显示计划日期、小时与时区，并与当前可用入口分开。首页到对应地区设备速查只需一次点击；无 JavaScript 可读绝对日期和官方链接。
5. 兑换码使用严格结构化数据，核对地区、奖励、领取方法、起止时刻、时区和官方来源。待核验码不提供复制，过期禁用；复制失败有明确反馈。CLI、工作台与发布检查共用校验。
6. 事实 value 未知字段报错，不再静默丢弃奖励或卡池字段。实体详情增加正文、版本、真实审核、译文修订和来源检查门槛，加入来源影响报告及构建检查。
7. 缺译文、倒计时、复制与到期测试使用仅预览生成的合成夹具，生产构建禁止夹具路径。保留双语、移动端、无 JavaScript 和来源去重回归。
8. 增加 `npm run verify:release` 完整本地质量命令；CI 支持手动重跑；Pages 生产入口先运行类型检查与单元测试，失败时保留原输出并停止后续构建。最终产物恢复为严格正式构建。

来源与处理边界见 [核验记录](../research/2026-11-21-evidence-repair.md)。历史签名不自动覆盖新写正文或未来事实变更。

## 验证与复核入口

运行时固定 Node 22.23.4（`.nvmrc`）。首次运行先安装 Playwright Chromium。

```sh
npm run content:status -- --json
npm run content:impact -- --source cn-official-character-kibo-2026-11-14 --json
npm run content:readiness
npm run verify:release
```

编辑复核：`npm run build:preview && npm run preview`，访问 `/editorial/`；审核工作台和合成测试夹具只在预览生成；8 篇已审核内容进入正式产物。

本轮验收使用 Node 22.23.4：类型检查 0 error、0 warning（保留一处既有分享组件 API 弃用提示）；55/55 单元测试、46/46 桌面／手机浏览器测试通过。预览构建 68 个 HTML、30 个搜索页；严格正式构建 62 个 HTML、30 个搜索页，内链、索引策略与草稿隔离检查通过。Pages 生产入口与云端质量检查已通过，本批已完成同 SHA 主域名生产验收。视觉核对覆盖桌面、390px 中文和 320px 日语，无横向溢出。

## 仍需推进

- A：八篇重写内容已获本次人工审核确认，首次实际公开日期已核对。修复已取得远端 CI、预览与同 SHA 生产验收；没有可复核来源的码、保底、强度、重置流程继续保持未知。
- B：独立核验两地开服小时、预下载计划和实际客户端／服务器可用状态，再通过共享数据录入。基础入口已实现，证据尚不支持“已预下载／已开服”。
- C：获得正式版可复核步骤后，优先首日路线、奇波获取用途、家园解锁、探索前置；每篇先完成一个实际任务，再做双语审核与发布。
- D：优先 1—3 个具备独立用途和证据的实体详情；未具备前继续保持摘要。
- E：确定真实纠错接收渠道，使用可用站长平台账户核对提交／抓取／索引，建立移动性能测量与搜索基线。站长账户、反馈渠道和真实业务数据不能由本地构建推断。

后续顺序以 [本轮复核路线](PROJECT-REVIEW-2026-11-21.md) 的 A→B→C 为主，D 按资料成熟度、E 按账户和测量条件穿插开展。

## 2026-11-28 后续补充：自选与开荒配队

本批更新10个既有语言稿：中日首抽／战斗，中日英卡池／入门。补官方常驻50／250／450次自选节点、新手24票与常驻50次的计数区别与日服首登20票的使用计算；按带侠虎11月27日文章整理国服三组配队及手持决策表。佩佩退池等与官方相悖的说法未采用。中日文区分地区与来源，不声称独立实战测试。

研究与交付范围见[本轮记录](../research/2026-11-28-selector-followup/README.md)。D07完成有来源的自选判断与候选组合部分；技能顺序、固定奇波、装备／定弦、实战成绩仍未完成，不将其标成完整角色养成攻略。发布语言稿仍为41个。
