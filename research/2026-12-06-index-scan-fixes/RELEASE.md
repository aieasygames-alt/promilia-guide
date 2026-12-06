# 修复、索引提交与发布记录

## 代码与本地验证

[PR #48](https://github.com/aieasygames-alt/promilia-guide/pull/48)已合并，功能发布SHA为`299aec15c760a0c8490fe27c8c1549e90d2ae8e7`，源分支head为`a91bc73f0ab24105acf535905ea3cf2ab9fa0d9f`。

- 22个英文document title省去超长时重复的站名后缀，全部不超过70字符；新增构建约束。正文H1、OG/Twitter与文章标题不变。
- 公开联系组件使用Cloudflare官方局部邮箱例外；正式构建保留标记与mailto。装饰Logo保留空alt和父链接的可访问名称。
- 类型检查0错误／0警告、2个既有提示；81单元、206桌面／手机浏览器、严格正式构建、读者文案审计通过；551项本地索引与内容对照通过。
- 源head的push质量检查和Cloudflare预览通过；PR检查首次205/206，一项既有语言切换点击后导航超时，同head重新执行全量206/206通过。未改测试、扩大超时或放宽断言。

正式产物仍为113 HTML、109 Sitemap URL、48攻略／系统文、27实用详情、96搜索页。本批不增加游戏事实，不修改来源核验日期或译文修订关系。原始账户快照、回执、逐页HTTP与浏览器验收保留在本机忽略目录`artifacts/index-fixes-2026-12-06/`。

## Google实际操作

2026-12-06重新提交既有`https://promiliaguide.com/sitemap.xml`。后台显示提交成功、当日读取、Success，发现URL从旧报告的90更新为109。

逐项请求并收到“Indexing requested／added to a priority crawl queue”的11页如下：

| 范围 | URL路径 |
| --- | --- |
| 旧noindex已恢复 | `/zh-hans/characters/anais/` |
| 旧noindex已恢复 | `/ja/kibo/cabbird/` |
| 旧noindex已恢复 | `/zh-hans/systems/` |
| 旧noindex已恢复 | `/ja/systems/` |
| 新英文详情 | `/en/characters/xiaoyu/` |
| 新英文详情 | `/en/characters/metsa/` |
| 新英文详情 | `/en/characters/maple/` |
| 新英文详情 | `/en/characters/anais/` |
| 新英文详情 | `/en/kibo/krisha/` |
| 新英文详情 | `/en/kibo/downybrinny/` |
| 新英文详情 | `/en/kibo/mokoon/` |

继续请求`/en/kibo/cabbird/`时，Google明确提示“Quota exceeded／exceeded your daily quota”，未接收该次请求；随即停止，没有重复重试，也未继续请求`/en/kibo/phantomfly/`。上述两个详情与术语表、更新页均已列入成功读取的109 URL Sitemap。检查菜鸡时后台已显示“Discovered – currently not indexed”。请求被接收、Sitemap被发现均不等于页面已收录。

原覆盖报告中的参数canonical替代页、搜索noindex与已撤下薄实体404属于既定策略，不为追求未索引数字清零而批量改为可索引或恢复薄页。

## 线上验收

- [功能提交main CI](https://github.com/aieasygames-alt/promilia-guide/actions/runs/47627044039)的质量检查与生产部署验收均通过。
- 主域名manifest在全站内容验收前后均为功能SHA`299aec15c760a0c8490fe27c8c1549e90d2ae8e7`，生成时间`2026-12-06T08:17:36.444Z`。
- 主域名技术、索引／安全头及永久重定向136/136通过；113页标题、canonical、robots、hreflang、H1、正文、广告关闭和图片alt等1,631/1,631通过。22个英文title与预期缩短结果一致，其他标题不变。
- 全部113页无`/cdn-cgi/l/email-protection`链接；6个联系内容页的原始HTTP直接保留公开邮箱和mailto，无`data-cfemail`，无需执行邮箱解码脚本即可阅读联系地址。没有为Cloudflare虚拟404地址造假页面。
- 6个联系内容页在320px、启用／关闭JavaScript两种模式下48/48检查通过；已查看英文无JS联系段截图，邮箱可读且无横向溢出。只检查mailto目标，没有触发发信。
- Bing新扫描`1206-index-fixes`已启动并显示“已排队”，网站范围为`https://promiliaguide.com/`、上限250页；保留旧`1206`扫描（149页、1错误、154警告）作对照。新报告尚未完成，不能把本地／HTTP修复等同于Bing后台告警已清零；装饰Logo空alt仍可能被其规则提示。

广告继续关闭，ads.txt、发布商验证与AdSense申请设置保持。没有恢复已撤下薄页、修改canonical参数策略，亦没有补造尚缺证据的游戏路线、多语名称或概率。

本记录提交也会触发后续部署，其自身SHA无法写入本文件；最新生产身份以`/build-info.json`及同提交main Actions为准，交付前继续核对记录提交的部署结果。
