# Pocket · 手机 App、桌面软件与独立工具下载买断站模板

## 这是什么站

一套专为独立软件、手机应用、平板效率工具、桌面客户端与命令行工具打造的展示、多平台下载与买断授权官网模板。示例产品是虚构的本地优先每日专注与纯文本日志工具 **Sundial**（口号 *"One quiet screen for the single task you owe today"*）。

全站页面齐全：首页（可真实交互的硬件外壳内置微缩 App + 手机/平板/桌面三态机身切换、设计原则、四个纯代码绘制的核心界面深潜、本地与端到端加密同步架构图、用户手记、买断与订阅价格预览、常见问题、带矢量二维码的下载收尾）、下载页（全平台安装包、版本号、体积、系统要求、一键复制 SHA-256 校验值、内联生成的可扫码矢量二维码）、定价页（永久免费版 vs 终身买断离线 `.lic` 密钥 vs 年度订阅、320px 自适应对比表、授权常见问题）、更新日志与单篇详情（含 RSS 源，每次发版自带对应界面的代码微缩预览）、用户手册与章节页、开发博客与文章页（含 RSS 源与可选广告位）、关于我们、联系支持、隐私政策、授权条款、退款政策和 404 页面。

整站所有设备外壳、软件界面、架构图和二维码全部由 HTML 与内联 SVG 实时绘出，**零模糊位图截图、零第三方字体或脚本请求**。

## 适合拿来赚什么钱

1. **直接卖软件授权（终身买断或订阅）**：定价页与首页价格卡直接读取 `src/site.config.ts` 里的 `payments.links`，跳往你的收款页面发放激活码或 `.lic` 离线授权文件；还没接好收款链接时会自动平滑回退到 `/download/?plan=...` 引导试用与邮件开票。
2. **多平台应用商店与直装包分发**：首页与下载页集中承载移动商店地址、直装签名包（`.pkg`）、桌面通用安装包（`.bin`）与便携压缩包（`.tar.zst`），切换首屏机身形态时，全页主下载按钮会自动同步切换目标链接。
3. **开发博客与手册流量变现**：博客与手册正文内含联盟外链自动标记（在 `affiliateHosts` 配置域名即可自动加上 `rel="sponsored nofollow noopener"`），且预留了广告位组件 `AdSlot.astro`——只需在 `src/site.config.ts` 填入 `ads.adsenseClient`，即自动加载广告脚本并生成 `/ads.txt`；留空则全站不输出一行广告代码。

## 本地看效果

需要 Node 22.23.4 或更新版本。在模板目录运行：

```bash
npm install
npm run dev
```

浏览器访问本地开发地址即可预览。生成正式静态文件运行 `npm run build`（输出到 `dist/`），构建后运行 `npm run check:site` 做全站链接、标题、描述与外部资源自检。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：软件名、一句话口号、正式域名 `url`、联系与各部门邮箱、公司全称与地址、当前版本号 `release`、三大形态下载链接 `downloads`、收款链接 `payments.links`、联盟域名 `affiliateHosts`、表单接口 `formEndpoint`、广告 ID `ads.adsenseClient`。**注意：`url` 还是 `https://example.com` 时，整站自动 `noindex` 且 `robots.txt` 禁止抓取；换成正式域名重新构建后自动放开收录。**
- `src/content/screens.json`：首页首屏可玩设备里的 4 个应用标签页数据（今日待办、专注表盘预设时长、28 天打卡点阵、纯文本预览）以及首页「四个界面深潜」的标题、说明、快捷键与技术指标。
- `src/content/builds.json`：`/download/` 下载页列出的所有安装包（平台、版本、大小、架构、64 位十六进制 SHA-256 哈希、系统要求、更新要点）。
- `src/content/plans/*.json` 与 `src/content/compare.json`：免费版、终身买断版、年度订阅版的价格、卖点与逐项功能对比表。
- `src/content/changelog/*.md`：版本更新日志（每篇通过 `screen`、`specimenLabel`、`specimenValue` 自动渲染对应界面的代码微缩图）。
- `src/content/help/*.md`、`src/content/blog/*.md`、`src/content/team/*.json`：用户手册、博客文章、作者与团队成员。
- `src/content/legal/*.md`：隐私（`privacy.md`）、授权条款（`terms.md`）、退款政策（`refund.md`），正文支持 `{{site.name}}`、`{{company.legalName}}`、`{{site.email}}`、`{{payments.refundDays}}` 自动替换。
- `src/styles/global.css`：顶部 `@theme` 集中管理日光白底色、阳极氧化边框色、OLED 深色屏幕与焦糖橙硬件强调色。
- `public/favicon.svg` 与 `public/og.png`：改完 `src/site.config.ts` 里的软件名、口号或版本号后，运行 `npm run og` 会用同款本地字体轮廓自动重绘 `1200×630` 社交分享图 `public/og.png`。

## 怎么加一条内容

### 1. 发一个新版本更新日志

在 `src/content/changelog/` 下新建 `.md` 文件（例如 `custom-sound-packs.md`，网址即 `/changelog/custom-sound-packs/`）：

```markdown
---
title: Custom acoustic chime packs & quieter menu bar readout
version: 2.5.0
codename: Tuning Fork
date: 2027-01-15
summary: Load your own 16-bit PCM completion chimes from disk and dim the desktop status-bar timer during full-screen work.
kinds: [new, improved]
screen: dial
specimenLabel: ACOUSTIC PCM CHIMES
specimenValue: 16-BIT · LOCAL WAV
---

这里写该版本的详细改动说明，支持标准 Markdown 和 `{{site.name}}` 变量。
```

同时别忘了把 `src/site.config.ts` 里的 `release.version` 和 `src/content/builds.json` 里的安装包版本号、体积与 `sha256` 更新为新版本真实值。

### 2. 加一篇使用手册或博客文章

复制 `src/content/help/` 或 `src/content/blog/` 下的任意 `.md` 文件，改文件名与头部字段即可。字段漏填或格式不对（例如 SHA-256 不满 64 位十六进制字符）时，`npm run build` 会直接指出具体文件和字段。

## 怎么上线

先在 `src/site.config.ts` 把 `url` 改成你的正式域名（不带末尾斜杠），然后发布到 Cloudflare Workers 静态资源（配置已在 `wrangler.jsonc` 备好）：

1. **认证**：本机有浏览器可运行 `npx wrangler login`；服务器或无头环境请在 Cloudflare 后台 **Account API tokens** 页面用 **Edit Cloudflare Workers** 模板创建令牌，并复制 Account ID，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（**绝不要把密钥写进代码文件**）。
2. **改项目名**：把 `wrangler.jsonc` 里的 `"name": "pocket-site"` 改成你的英文小写连字符站名。
3. **构建、自检并部署**：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

4. **绑定正式域名**：域名在同一 Cloudflare 账号下时，可在 `wrangler.jsonc` 中加入 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后再跑一次 `npm run deploy`，或在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 添加 Custom Domain。上线后访问 `/robots.txt` 确认已变成 `Allow: /`。

如果你让自己的 AI 助手代劳改站和部署，直接让它阅读本目录的 `AGENTS.md` 即可。

## 上线前必换

示例软件 **Sundial** 及其公司、版本号、哈希值、人物与性能指标**全部是虚构演示数据**。正式上线前请逐条替换或删除，绝不要把虚构内容带到线上：

- [ ] **软件名、公司实体与联系邮箱**：`src/site.config.ts` 里的 `Sundial`、`Sundial Software Co.`、口号、Burlington 虚构地址（`214 Mercer Courtyard...`）、创立年份 `2024`、`hello@example.com` 及 `support` / `licenses` / `security` 邮箱、三个 `*.example.org` 社交与状态页外链。
- [ ] **品牌图标与社交分享图**：替换 `public/favicon.svg` 与 `src/components/DialMark.astro` 里的日晷圆弧标志，随后运行 `npm run og` 重新生成 `public/og.png`。
- [ ] **顶部版本公告与版本号**：`src/site.config.ts` 的 `release`（`2.4.0`、`Solstice`、`2026-12-10`）和 `announcement` 公告条（若无公告把 `announcement.text` 设为空字符串 `''` 即可隐藏）。
- [ ] **全平台下载链接与安装包 SHA-256 校验值**：`src/site.config.ts` 中 `downloads` 的所有 `downloads.example.org` 占位链接与快捷键提示；`src/content/builds.json` 里 5 个平台构建包的文件大小、系统要求、64 位 `sha256` 校验值和下载页终端签名指纹 `0x8F4C…E219`（位于 `src/pages/download.astro`）。二维码由 `QrBadge.astro` 根据下载链接自动生成，换真链接后二维码会自动指向真地址。
- [ ] **首屏可玩界面与四个代码演示屏**：`src/content/screens.json` 里的示例任务（如 `Draft acoustic enclosure tolerances`）、专注时长、14 天打卡记录、纯文本文件路径 `~/Sundial/2026-12-22.md` 和四屏技术参数，以及 `src/components/ScreenSpecimen.astro` 和 `src/components/SyncSchematic.astro` 里的软件界面与加密同步示意图，请改成你软件真实的功能界面与数据流。
- [ ] **定价档位、收款链接与对比表**：`src/site.config.ts` 的 `payments.links`（填入你的真实收款链接）、币种与退款天数 `refundDays`；`src/content/plans/*.json` 的价格（`$0` / `$68` / `$24`）与权益；`src/content/compare.json` 的 12 行对比项；`src/pages/pricing.astro` 底部的学生教育优惠（40% 折扣）与 10 人以上团队发票说明。
- [ ] **用户手记（虚构证言）**：`src/content/notes.json` 里的 6 条用户使用反馈（Henrik Lindholm、Soraia Mendes、Nadja Kovac 等人名、职业与评语）纯属虚构。模板未输出任何虚假星级评分结构化数据；**上线时若还没有真实用户授权的评价，请把 `src/content/notes.json` 清空为 `[]`**，首页该区块会自动完整隐藏。
- [ ] **团队成员与关于页数据**：`src/content/team/*.json` 里的三位虚构成员（Maren Solberg、Kenji Takahashi、Devon Hartley）及 `src/pages/about.astro` 里写死的创立背景、「内存小于 5 MB」等指标卡片和三条经营原则。
- [ ] **更新日志、手册、博客与示例联盟链接**：`src/content/changelog/*.md`（6 篇虚构发版记录）、`src/content/help/*.md`（6 篇使用手册，含 `0.02% CPU`、`Ed25519 .lic` 等技术描述）、`src/content/blog/*.md`（4 篇文章，其中 `calm-software-in-daylight.md` 含指向 `https://hardware.example.org/rotary-desk-timer` 的示例联盟链接，以及 `src/site.config.ts` 的 `affiliateHosts`，没有联盟合作请一并删去）。
- [ ] **常见问题与法律政策**：`src/content/faq.json` 的 10 条问答，以及 `src/content/legal/` 下的隐私政策（`privacy.md`）、授权条款（`terms.md`）、退款政策（`refund.md`）——这些仅为结构示例而非法律意见，请务必按你软件实际的数据处理方式、开源或商业授权协议及所在地法规重写。
