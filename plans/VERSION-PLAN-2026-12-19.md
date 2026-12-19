# Promilia Guide 版本规划与演进路线（2026-12-19）

记录日期：2026-12-19（北京时间）

## 版本总览

| 版本 | 状态 | 核心目标 | 关键交付与里程碑 |
| --- | --- | --- | --- |
| **v1.1.0** | 已上线（`e86ab30`） | 12/17 源千代正式切池与实装转正 | 新增 7 条 12/18–19 来源；卡池日历与首页切至源千代/`妖影斬り`（至 `2027-01-05`）；源千代转正为 5 节实装攻略；更新 `banner-schedule`、`tier-list`、`reroll`、`resources`。 |
| **v1.2.0** | 已上线（`89cc128`） | 扩充核心角色与高频长尾指南 | 新增 8 条 12/19 来源；新增 `rubina`、`moren`、`nono`、`peipei`（实用角色 `12→16`，实体详情 `22→26`）；深化 `kibo-guide`、`home`、`requirements`、`support`、`platforms`（15 篇）；IndexNow `175` URL。 |
| **v1.3.0** | 已发布上线 | 全站角色／系统闭环与 `1/5` 清账 | 新增 4 条 12/19 来源（`falanta`、`mitty`、`katal`、`codes`）；上线 3 名新角色（实用角色 `16→19`，实体详情 `26→29`），实现 **10 名常驻五星 100% 全覆盖、节奏榜 SS/S/A 级 100% 全覆盖、当期源千代池 3 名 UP 100% 全覆盖**；刷新 `anima`、`equipment`、`tier-list`、`redeem-codes`、`banner-schedule`、`resources`（三语 18 篇），补齐 `#jan5-checklist` 与 Ver.1.1 追踪位。 |
| **v1.4.0** | 节点触发（`2026-12-24` 起） | GSC 14 天复核与 Ver.1.1 前瞻 | ① **2026-12-24** 按 [MILESTONE-2026-12-17-AND-GSC-REVIEW.md](MILESTONE-2026-12-17-AND-GSC-REVIEW.md) 导出 `12-10 ~ 12-23` vs `11-26 ~ 12-09` 完整 14 天 GSC 数据，仅对高展示低 CTR 页面微调 `title`/`description`；② **Ver.1.1 前瞻直播官宣后** 第一时间录入直播兑换码、新限定角色预备页与 `2027-01-05` 换池切换清单。 |

## v1.3.0 范围与验收边界

- **有意保留的回归样例**：`symphoria`、`staray`、`hanyouyou` 继续维持草稿／待核状态，不参与转正。
- **来源与时区约束**：绝不改写既有 `src/data/sources.json` 条目的 `checkedAt`；第三方攻略数据（AppMedia、Game8）明确标注来源地区与核对日期，不虚构官方未披露的奖励数量、掉率或直播日期。
- **验收门禁**：`content:status`（`60/60` 可发布，`0` 待审／待同步）、`content:coverage`（三语 `publishedPracticalEntityDetails: 29`）、`astro check`、`npm test` + `site-verification.test.mjs`、`build:preview` + Playwright 全量（桌面与移动 320px 零溢出）、`build:release` 与 `audit:copy`。

## v1.4.0 触发条件

1. **GSC 14 天复核（不早于 `2026-12-24`）**：固定 `Search type: Web`，对比观察期 `2026-12-10 ~ 2026-12-23` 与对照期 `2026-11-26 ~ 2026-12-09`，重点复盘 `downybrinny`、`combat`、`redeem-codes`、`requirements`、`global-release` 与新上角色页的 CTR。
2. **Ver.1.1 前瞻直播与兑换码**：截至 `2026-12-19` 中日官方尚未官宣直播时间与新码（当前仍仅 `AZPR1126`）；待官方公告发布后同步更新 `redeem-codes`、`banner-schedule`、`resources` 及 `banner-schedule.json`。
3. **后续 Backlog（按需）**：源千代暗队高频战斗奇波（如 `ネビュリオン`、`獄鬼面`）实用详情页、国服官方 1.1 客户端名称对齐。
