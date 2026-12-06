# 索引发现与网站扫描问题修复

用户要求依次处理上一轮GSC索引及Bing扫描建议，沿用开发、发布和线上验收授权。基线为 `2cd4aceb750e77b127556f528191fdfd75f73b5a`。后台业务数据、账号相关快照与提交回执保留在本机忽略目录 `artifacts/index-fixes-2026-12-06/`，不提交原始账户资料。

## 处理范围

- 已重新提交原有Sitemap，Google后台显示提交成功、当日读取、Success，发现URL从旧报告的90更新为109。重点页面逐项请求索引，实际接收情况见本机回执与后续发布记录；发现或接收请求均不等于已索引。没有对参数canonical、搜索页noindex及已撤下薄实体页作无差别验证。
- 统一调整英文document title：加站名后超过70字符时省去重复的` | Promilia Guide`，保留主题文本。实际改变22页，见[TITLES.md](TITLES.md)；其他页面标题、正文H1、Article headline、OG/Twitter标题及元描述沿用原值。构建检查对英文title长度设限，未来主题标题本身超长时需编辑处理，不自动截断。
- 公开联系组件采用Cloudflare官方的局部`<!--email_off-->…<!--/email_off-->`标记，保留原有mail地址与直接点击联系，防止邮箱改写产生`/cdn-cgi/l/email-protection`爬虫入口。构建检查验证标记经过Astro输出仍存在，线上另验证真实响应。没有为Cloudflare虚拟路径制造页面或跳转。
- 页脚装饰Logo保留空alt及父链接的可访问名称；正文图片保持描述性alt。没有按旧扫描的141个含参数网址批量填入关键词。

邮箱局部例外依据：2026-12-06通过浏览器直接阅读[Cloudflare Email Address Obfuscation — Prevent Cloudflare from obfuscating email](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/#prevent-cloudflare-from-obfuscating-email)，页面标注2026-08-03更新。只对本站运营者原已公开的联系邮箱使用该例外，不关闭全域防护设置。

## 本地验证

- 类型检查0错误／0警告、2个既有提示；81单元通过。
- 按项目预览模式执行全量206桌面／手机浏览器回归，通过；严格正式构建与读者文案审计通过。
- 正式113 HTML、48攻略／系统文、96搜索页、109 Sitemap URL保持。109页逐项对照原canonical、robots、H1、发布商验证与禁广告状态，加6页联系标记，共551检查通过；22个标题全部在70字符内。
- 首次针对性浏览器回归误用正式构建，依赖预览薄页的2项断言失败；改用项目规定的预览构建后206项全量通过，没有放宽断言或改动已撤下URL的生产策略。

## 发布与后续

已通过[PR #48](https://github.com/aieasygames-alt/promilia-guide/pull/48)发布，功能SHA`299aec15c760a0c8490fe27c8c1549e90d2ae8e7`的main质量与生产CI通过。主域名同SHA技术136/136、113页内容与索引1,631/1,631、邮箱窄屏／无JS48/48通过；线上原始HTML已保留直接邮箱与mailto，全站无保护地址链接。Google接受11个重点页面请求，此后明确提示日额度用完并停止；Bing复扫`1206-index-fixes`已排队。逐页名单、配额边界及验收见[RELEASE.md](RELEASE.md)。旧扫描结果不能即时消失，新报告与Google实际索引仍由各平台处理。广告保持关闭，ads.txt、发布商验证、canonical、hreflang及正文证据边界保持。
