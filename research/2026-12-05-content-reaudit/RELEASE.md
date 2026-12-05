# 本批发布与验收

基线：`4412577c110a9adf0da7a3c3d45c67d9528dc637`。通过[PR #43](https://github.com/aieasygames-alt/promilia-guide/pull/43)合并，功能提交为 **`f006de25e498018e31fc6a45b6cc2babbd190b6b`**。

PR两条质量流程与Pages预览均通过（[PR检查](https://github.com/aieasygames-alt/promilia-guide/actions/runs/47522898648)）。本地类型检查0错误／0警告（1处既有API提示），77单元、178桌面／手机浏览器全量、严格生产构建、读者文案审计、94页488内容结构检查通过。320px修正段截图已查看。

正式主域名manifest已确认上述功能SHA和production模式，技术136/136通过；94个HTML的正文、标题、canonical、索引、锚点和禁广告状态比对，以及robots／ads／Sitemap基线合计568/568通过。三语言线上搜索1.0.2均可进入配置页并读到新版，320px无页面横向溢出，9/9通过。汇总见[verification.json](verification.json)。

全量内容比对首次将静态404文档误当作未知路径HTTP404而失败；该文档经Pages重定向后为200。已按静态文档的真实状态修正验证脚本，并完整重跑568项通过。随机未知路径的HTTP404仍由独立技术检查验证，未修改站点路由掩盖问题。

后续只有本记录与状态摘要的维护提交，仍会触发部署。最新SHA应以线上build-info.json及同提交Actions为准，不将功能SHA冒作未来最终HEAD。广告保持关闭，未操作AdSense申请后台；未自动创建后续监控。
