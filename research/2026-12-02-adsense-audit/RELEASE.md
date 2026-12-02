# 隐私、联系与实用工具发布批次

用户于2026-12-02明确要求“部署到线上”。本批将此前完成的站点修复发布至 `https://promiliaguide.com`，授权范围见 [release-approval.json](release-approval.json)。

本批包含三语隐私页及全站入口、三语家园／捕获／战斗实用工具、默认联系邮箱、重复图片标签清理及广告禁用与页面范围约束。**广告保持关闭**，不发布用户提供的Google广告加载器、发布商验证标签或ads.txt，不操作AdSense账户或收款。

发布前完整本地检查通过：类型检查0错误／0警告，77项单元测试，154项桌面／手机浏览器测试，预览106个HTML，生产102个HTML，文案审计和差异空白检查通过。浏览器回归使用4333端口，保留4321端口上的既有用户进程。

发布使用现有GitHub与Cloudflare Pages集成；线上成功依据主域名同提交的 `production` 构建清单、质量检查、生产验收及新功能验证。实际发布结果补记于本目录的部署验收记录，不以本地构建通过代替上线成功。

## 实际发布与验收

已通过 [PR #32](https://github.com/aieasygames-alt/promilia-guide/pull/32) 发布，功能提交为 `754097d35e4648e02951ca5c83ce740696c09f28`。Cloudflare Pages生产部署成功，不可变地址为 <https://2e201a46.promilia-guide.pages.dev>；正式索引及内容验收使用 <https://promiliaguide.com>。

- [main质量与生产验收工作流](https://github.com/aieasygames-alt/promilia-guide/actions/runs/46807865108)的 `verify` 与 `Verify production deployment` 均成功。
- 正式主域名同提交技术检查 **136/136通过**，覆盖生产模式、48篇文章、索引／安全响应头、搜索包、工作台隔离、真实404和永久跳转。
- **101个公开HTML页面、624项内容与广告边界检查全部通过**：正文与本地生产构建一致，三语隐私入口存在，6个邮箱展示页面正确，9个系统页含工具，所有页面广告关闭且无广告加载器。
- Cloudflare邮件保护会改写原始HTML中的邮箱；比对时按其公开编码还原，浏览器另实测邮箱显示和链接正常，无需关闭邮件保护。
- 浏览器在正式站实际计算订单，输入7／2／2／3／10／2，得到缺5件、做3批、用9份原料、另补1份和多出1件，结果正确；桌面布局正常。完整本地及云端回归包含手机测试。

[部署验收摘要](deployment-verification.json)保存本批实证，原始报告位于本地忽略目录 `artifacts/adsense-audit-2026-12-02/release/`。广告仍关闭，未加载用户提供的广告脚本，也未进行AdSense账户关联或收款设置。后续仅文档维护的提交会再次部署；本文记录功能发布SHA，当前线上提交由 `/build-info.json` 和对应Actions确认。

此前实施、联系补充及审计文档中的“本地／未部署”为各阶段历史快照。正式上线后，最新提交以线上 `/build-info.json` 及对应GitHub Actions结果为准。
