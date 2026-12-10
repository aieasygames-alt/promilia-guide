# 近期时间节点执行手册：12/17 源千代换池切换 & 12/22–24 GSC 14 天复核

更新日期：2026-12-10（北京时间）

---

## 一、2026-12-10 已核验新证据：`jp-game8-chiyo-2026-12-10`

- **来源地址**：`https://game8.jp/azurpromilia/851705`（Game8編集部，2026-12-10 直接抓取核对页面正文）
- **来源范围**：引用 2026-11-20 日本官方直播中的开发中实机展示与公开档案整理；技能倍率、正式上线数值与国服对应本地化名称仍待 12/17 正式维护公告与实装文本核实。

### 已核对内容摘要
1. **卡池与同期活动（日服预告口径）**：
   - 星弦の観測（限定角色池）：**「焔心を秘めし刀」**，PU 五星角色 **源千代（みなもとちよ）**，预计 **2026-12-17 维护后 ～ 2027-01-05 04:59 (JST)**。
   - 絆心の観測（限定アニマ／灵子池）：**「孤剣は鞘へ」**，PU 限定アニマ **「妖影斬り」**，同档期举办。
   - 同期活动与外观：剧情活动 **「刃鳴散る！狩猟の祭典」**、源千代新衣装（皮肤）**「緋夜の潜行」**。
2. **基础档案与声优**：
   - 稀有度：★5（限定） · 属性：暗 · 职能：爆发（武器：太刀／种族：鬼人族）
   - 日文配音（CV）：**M・A・O**
3. **11/20 官方直播开发中战斗机制预览（非实装终版倍率）**：
   - 挥舞太刀并召唤 **「鬼手」** 协同攻击，手数密集。
   - 普攻 **「乱刀・断界」** 第 3～5 段触发追击；普攻连击途中进行回避**不会中断连段**。
   - 技能与满蓄力攻击可积攒 **「業火」**：包含星閃スキル、星響スキル **「刹那百連斬」**（可获 1 枚暗刻印）、星極スキル **「朧影抜刀」**（可获 2 枚暗刻印）及最大蓄力攻击（蓄力期间减伤）；在普攻连段中消耗業火，触发鬼手协同暗属性追击。
   - 普攻第 5 段与星響／星極技能后可快速衔接蓄力攻击。
4. **Game8 上线前配队假设（需待 12/17 实装验证）**：
   - 围绕「非 EX 伤害＋破韧增伤（追い打ち）」假设搭配：
     - 首选假设：`源千代 ＋ キャスベル（姬瑟贝露，破韧/追い打ち） ＋ 蘭香子（暗刻印与全队增伤）`
     - 低星替代：`ノノ（Nono，4★ 破韧）` 替 `キャスベル`、`主人公 / カタル` 替 `蘭香子`
     - 备选队形：`源千代 ＋ アビィ ＋ ルルカ`

### 仍保持未核实（禁止猜测补齐）
- 2026-12-17 中日双端**确切维护起止时刻**
- 国服**正式卡池名、限定灵子正式译名、中文配音（CV）**及国服活动名称
- 同期概率提升 **四星角色与四星灵子** 名单
- 源千代正式实装后的 **技能倍率、突破／星赐养成材料、推荐装备/定弦与实机伤害对比**
- 欧美英文客户端正式名称（目标 2027 年夏季上线）

---

## 二、12/17 换池日（03:59 UTC+8 / 04:59 JST）标准切换操作清单

1. **停池核验与新来源入库**：
   - 在维护公告发布并确认服务器切池后，先抓取并记录国服与日服 12/17 官方公告 URL 至 [src/data/sources.json](file:///Users/robert/Documents/AzurPromilia/src/data/sources.json)（`status: "verified"`）。
   - 补充确认 `cn-character-banner-*`、`cn-anima-banner-*`、国服活动与 `妖影斬り` 国服名称、四星陪跑与养成材料。
2. **卡池日历切换（[src/data/banner-schedule.json](file:///Users/robert/Documents/AzurPromilia/src/data/banner-schedule.json)）**：
   - 将涂山小玉（`xiaoyu-char-1`）与花之舞（`xiaoyu-anima-1`）移出 `active`（可归档或保留注释历史，注意验证 `tests/browser/post-launch.spec.ts` 断言需同步更新）。
   - 将源千代（`chiyo-char-1`）与 `妖影斬り`（`chiyo-anima-1`）移入 `active`，`verification` 改为 `"official"`，写入官方确认的 `endIso`（如 `2027-01-05T03:59:00+08:00`）。
   - 从 `decemberDeadlines` 移除已截止的 `kibo-scout`，保留 1 月 5 日截止项并补充 12/17 新活动截止时间。
3. **实体与首页更新**：
   - [src/data/entities.ts](file:///Users/robert/Documents/AzurPromilia/src/data/entities.ts)、[src/data/english-entities.json](file:///Users/robert/Documents/AzurPromilia/src/data/english-entities.json)、[src/data/entity-wiki-meta.ts](file:///Users/robert/Documents/AzurPromilia/src/data/entity-wiki-meta.ts)：将 `chiyo` 由「12/17 事前准备」转为正式卡池实装攻略，补全技能、定弦、装备与突破材料（注意若调整 `detailSections` 数量需同步更新 `tests/browser/localization-completion.spec.ts` 中 `['characters','chiyo',N]` 断言）。
   - [src/components/WikiHomeDashboard.astro](file:///Users/robert/Documents/AzurPromilia/src/components/WikiHomeDashboard.astro)：将 `tickers[0]` 与 `tickers[1]` 文案及 `endIso` 切换为源千代卡池当期与 1 月 5 日截止提示。
4. **三语长文同步（`revision`、`translatedFromRevision`、`reviewedAt`）**：
   - `src/content/guides/{zh-hans,ja,en}/banner-schedule.md`
   - `src/content/guides/{zh-hans,ja,en}/banner-rules.md`
   - `src/content/guides/{zh-hans,ja,en}/resources.md`
   - `src/content/guides/{zh-hans,ja,en}/reroll.md`
5. **验收与上线门禁**：
   - 执行 `npm run content:status`（确认 0 待审核、0 需同步）、`npm run content:readiness`、`PLAYWRIGHT_PORT=4325 npm run verify:release`、`305px` Linux 字体检查。
   - 提交推送后执行 `npm run site:verify -- --url https://promiliaguide.com --mode production --commit <SHA> --redirects` 与 `npm run indexnow`，并确认 GitHub Actions `Validate site` 绿灯。

---

## 三、12/22–12/24 GSC 14 天改版效果复核方案

- **对比窗口（满 14 个完整数据日）**：
  - 观察期：`2026-12-10` ～ `2026-12-23`（覆盖 12/08–12/10 改版上线完整两周，含 12/17 换池波峰）
  - 对照期：`2026-11-26` ～ `2026-12-09`
  - 筛选口径：固定 `Search type: Web`，分别导出 `Pages` 与 `Queries`（禁止直接将分表行数相加或把单查询归因至未确认页面）。
- **重点追踪分组**：
  1. **12/08 标题与首屏直答优化组**：`/ja/systems/combat/`、`/ja/guides/redeem-codes/`、`/en/guides/requirements/`、`/en/guides/global-release/`、`/ja/characters/metsa/`、`/ja/kibo/downybrinny/`（关注高展示低点击词的 CTR 变化）。
  2. **12/09 增量内容组**：9 个新上/转正实用实体详情（含 `chiyo`、`charle`、`lanko`、`royle`、`amalthea`、`flunefy`）及三语 `guides/banner-schedule/`。
  3. **12/10 游戏 Wiki 改版组**：三语首页（Hero 压缩 + `WikiHomeDashboard`）、三语 `/characters/` 与 `/kibo/` 图鉴目录（查看跳出/点击深度与长尾检索着陆表现）。
- **复核触发动作**：
  - 若 `モフリーネ`（`downybrinny`）展示仍高但 CTR 偏低，按 [CONTENT-SUPPLEMENT-2026-12-08.md](file:///Users/robert/Documents/AzurPromilia/plans/CONTENT-SUPPLEMENT-2026-12-08.md) 评估在官方/已核候选区证据基础上增补「地图标记→候选区→选蛋替代」流程图。
  - 若 `requirements` 或 `redeem-codes` 在特定国家/设备出现明显 CTR 差距，仅调整对应语言的 `title`/`description` 包装，不触及 URL 与语言映射。
