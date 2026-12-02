# AdSense 技术与导航审计

核对日期：2026-12-02（Asia/Shanghai）。线上地址 https://promiliaguide.com 。只读检查，没有改源码、没有部署、没有接入广告。

## 结论

技术交付与导航基础已具备申请准备条件。本轮没有发现生产 robots 封禁、核心页面 noindex、登录墙、JS 才能取得正文、随机不存在页面软404、代表页手机横向溢出或坏图。上线广告所需的站点验证、AdSense 发布商 ID、广告部署与相应隐私/同意方案目前未完成，不能把当前无广告浏览体验当作未来广告布局已合规。

**本报告不判定AdSense批准，不用实验性能指标代替Google真实抓取或真实用户Core Web Vitals。**

## 本轮现场证据

| 检查 | 结果 |
| --- | --- |
| `/build-info.json` | HTTP 200，mode=production，origin=https://promiliaguide.com，48篇语言稿 |
| 线上提交与本地HEAD | 一致：`3f6bfca64043b8e9339697c8ca025f4c6ecf6bf5` |
| `/robots.txt` | HTTP 200；`User-agent: *` + `Allow: /`；声明正确Sitemap |
| `/sitemap.xml` | HTTP 200；79条 `<loc>`，全量逐URL检查由主审代理执行 |
| `/en/`、`/zh-hans/`、`/ja/` | HTTP 200；canonical 指向自身主域名；meta robots=index,follow,max-image-preview:large；没有X-Robots-Tag封禁 |
| `/en/search/` | HTTP 200；noindex,follow；合理排除站内搜索结果 |
| `/zh-hans/characters/metsa/` | HTTP 200；index；并非全部实体详情都仍处于noindex |
| `/editorial/` | HTTP 404；生产未暴露编辑预览 |
| 随机不存在URL | 真实HTTP 404；noindex；不是SPA兜底200 |
| `/ads.txt` | HTTP 404；尚未配置 |
| 当前三语首页外部script src | 未检测到；源码也未检出adsbygoogle/AdSense加载或验证标记 |
| 模拟 `Mediapartners-Google` User-Agent 访问中文下载页 | HTTP 200 |
| 模拟 `AdsBot-Google` User-Agent 访问英文首页 | HTTP 200 |
| HTTP、www、pages.dev代表URL | HTTP 301 到主域名HTTPS，路径与 `?audit=1` 参数保留 |

UA模拟只能证明当前测试出口和User-Agent下可访问，不能证明Google服务器真实访问、账号内“已连接”或审批状态。未读取AdSense后台、未核对Search Console抓取记录。

## 线上浏览器检查

使用项目已有 `scripts/audit-image-pages.mjs`，线上8个URL各测1365×900及320×812，共16个样本：

- `/zh-hans/`、`/ja/`、`/en/`
- `/zh-hans/guides/download/`
- `/ja/guides/getting-started/`
- `/en/systems/kibo/`
- `/zh-hans/kibo/`
- `/en/characters/`

结果：16/16 HTTP200；全部0坏图、0横向溢出。未限速Chromium实验初始LCP观察268–1080ms、CLS最高约0.001。不是Lighthouse完整测量、不是移动网络限速，不是CrUX/INP现场数据，也不构成AdSense性能评分。

中文奇波目录滚动后加载28张图，图像传输约1026KB；英文角色目录13张图约581–602KB。当前代表样本无布局问题；接入广告后仍应控制首屏竞争与广告占位。

在390×844手机视口额外验证：

- 中文首页手机菜单能展开，7个导航链接可见。
- 英文入门页底部“目录”按钮能展开文章目录。
- 滚动到底后页脚完整位于底部固定工具栏上方，没有被工具栏覆盖。
- 中文搜索“柯瑞夏”返回3项，首项进入 `/zh-hans/systems/kibo/`。
- 禁用JavaScript后英文下载页仍提供标题、正文（提取约11982字符）及日本官方域名链接。

原始本机证据（忽略目录）：

- `artifacts/adsense-audit/technical-image-pages.json`
- `artifacts/adsense-audit/technical-interactions.json`
- `artifacts/adsense-audit/screenshots/zh-home-mobile.png`
- `artifacts/adsense-audit/screenshots/en-guide-mobile.png`

## 可定位的实现证据

| 文件位置 | 作用 |
| --- | --- |
| `src/pages/robots.txt.ts:3` | 预览Disallow、生产Allow分离 |
| `src/pages/sitemap.xml.ts:12` | 只纳入满足published门槛的文章 |
| `src/pages/sitemap.xml.ts:14` | 只纳入满足实体详情发布门槛的实体URL |
| `src/layouts/Base.astro:28`、`:53` | production/preview及页面noindex决定meta robots |
| `src/layouts/Base.astro:54` | canonical主域名 |
| `src/layouts/Base.astro:86` | 真实HTML导航，非仅JS事件导航 |
| `src/pages/[locale]/[page].astro:60` | 搜索及未达门槛目录noindex |
| `src/pages/404.astro:4` | 404页noindex |
| `src/components/Search.astro:13` | 关闭JS时提供目录替代入口 |
| `src/components/MobileActionBar.astro:11` | 手机固定底部工具栏 |
| `src/styles/pages.css:1683` | 为手机底部工具栏预留body下边距 |
| `src/styles/pages.css:1688` | 工具栏fixed，接广告时需要考虑anchor广告叠加 |
| `public/_headers:2` | nosniff、Referrer-Policy、X-Frame-Options等基本响应头 |

## 申请前和广告接入时的行动

1. **申请连接步骤**：取得真实AdSense publisher ID后，按账号提供的验证方式执行；可选方式和后台状态以AdSense实际界面为准。未接入验证代码不能被解释为站点内容不合格。
2. **ads.txt**：按自己的真实发布商ID生成并验证；不可用样例ID占位。当前404是未接入事项，不能仅凭此断言必拒。站点地图不需要收入ads.txt。
3. **广告显示范围**：搜索、404、资料薄简介、内部页面应显式排除广告。meta noindex仅控制搜索索引，**不会禁止AdSense在该页展示广告**。若先用全站Auto ads，必须配置页面排除/代码条件。
4. **手机布局**：当前固定底部工具栏占约60px并预留空间；启用anchor广告时须重新检查遮挡、误点、关闭按钮及正文可见性，必要时关闭对应广告形式或改工具栏位置。当前没有广告，尚不能实际测试该叠加场景。
5. **发布模式**：继续保留production与preview分离，避免将全站noindex预览部署为正式域名。
6. **真实抓取与后续性能**：申请后查看AdSense后台可访问性和站点连接结果；广告/CMP加载后再测三语言核心路径。没有必要把先达到某个Lighthouse分数、流量数或收录数当作Google官方统一门槛。

## 本轮边界

未做全站全路径交互回归、没有iOS Safari真机/真实移动网络、中国大陆多运营商网络、Google真实爬虫来源IP、AdSense账户/审核历史、账号支付资料、完整广告布局、CMP交互、CrUX/INP现场验证。代表样本的通过不能保证所有国家网络和所有后续广告组合均无问题。
