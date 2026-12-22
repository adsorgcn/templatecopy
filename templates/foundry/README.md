# Foundry · 数字商品、字体图标、设计素材与模板独立小店

## 这是什么站

一套专门卖**数字商品、原创字体、矢量图标集、Astro/UI 组件包、预设与可下载设计模板**的独立数字小店模板。示例品牌是虚构的独立字库与设计素材工坊 **Kerncraft**（*Kerncraft Studio Ltd.*）。

整站视觉采用**活字铸造厂样张大报（Specimen Broadsheet）+ 1000-UPM 度量参考线 + 贝塞尔锚点控制柄**风格，所有商品构造图、24px 图标网格和版式线框全部由纯内联 SVG 生成，零外部图库、零第三方字体或脚本请求。

页面齐全：

- **首页 `/`**：可交互样张试排台与工位授权计价器首屏、全店通兑 Vault Pass 横幅、8 款数字商品目录网格、24×24px 图标光学网格放大镜（支持一键复制纯净 `<svg>`）、5 条白话永久授权对照表、工坊技术手记、制版工具联盟推荐栏与常见问题折叠。
- **商品目录 `/catalog/`**：支持按 `Typefaces`（字体）、`Icon Sets`（图标集）、`Astro/UI Kits`（组件与版式包）、`Free Trial`（免费试用）即时筛选，并附试用合集下载条。
- **商品详情页 `/catalog/[slug]/`**（内置 8 款完整数字商品：3 套可变字体、2 套图标集、3 套 UI/印刷网格包）：每页都配有该商品专属的实时打字/图标试排台、工位乘数计价器、Unicode 字形放大检视器（或 24px 图标网格检视器）、构造剖面图、文件格式与体积规格表、版本更新日志与关联推荐。
- **全店通兑卡 `/pass/`**：4 档工位规模（`1 Solo` / `2–5 Studio` / `6–25 Company` / `Unlimited Org`）买断定价卡、8 款包含商品清单、单品 vs 通兑卡 vs 订阅制对比表及常见问答。
- **永久授权说明 `/licensing/`**：5 条白话 EULA 对照矩阵（能做什么 / 不能做什么）、4 种真实团队与客户交付工位计算案例、免费试用边界说明。
- **工坊手记 `/journal/`、`/journal/[slug]/` 与 `/journal/rss.xml`**：4 篇关于光学字号（Optical Sizing）、24px 图标视觉面积平衡、可变 WOFF2 子集化与永久买断授权的深度文章，支持可选谷歌广告位（默认关闭，零广告代码）。
- **必备信任与政策页**：关于我们 `/about/`、联系与定制授权台 `/contact/`、隐私政策 `/privacy/`、授权条款 `/terms/`、数字下载退款与损坏文件保障 `/refund/`、`.notdef` 缺字主题 `404` 页，以及 `/robots.txt`、`/llms.txt`、`/sitemap-index.xml`（填了广告 ID 后自动生成 `/ads.txt`）。

## 适合拿来赚什么钱

1. **直接售卖数字资产与席位授权**：按团队工位数（单人、小工作室、公司、全员无限）和授权范围（网页+印刷、原生应用内嵌）一次买断收款，直接跳转到你在 `src/site.config.ts` 的 `payments.links` 里填好的收款页链接（支持任意收款平台的商品直链；某项留空则自动隐藏外跳收款按钮）。
2. **全店打包通兑卡（All-Access Vault Pass）**：计价器实时对比"买 2–3 件单品"与"全店通兑卡"的差价，引导访客提高客单价一次买齐整套目录。
3. **工具联盟佣金与内容广告**：首页和手记文章里的推荐工具自动标记 `rel="sponsored nofollow noopener"`；手记内页预留 `AdSlot.astro`，在 `site.config.ts` 填入 `ads.adsenseClient` 即可开启展示广告。

## 本地看效果

需要 Node `22.23.4` 或更新版本。在当前目录运行：

```bash
npm install
npm run dev
```

浏览器打开本地预览地址即可体验实时打字试排与授权计价。生成静态生产文件与自检：

```bash
npm run check
npm run build
npm run check:site
```

生成结果在 `dist/` 目录。修改站名或口号后运行 `npm run og` 可用本地字体轮廓重绘 `public/og.png`（1200×630 分享大图）。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、一句话定位、正式域名 `url`、联系邮箱、公司主体与地址、导航、页脚、4 档工位乘数与通兑卡价格（`seatTiers`）、3 种授权范围（`licenseScopes`）、所有收款与试用下载链接（`payments.links`）、推荐工具联盟链接（`affiliateTools` 与 `affiliateHosts`）、联系表单接口（`formEndpoint`）和广告 ID（`ads.adsenseClient`）。**当 `url` 还是 `https://example.com` 时，整站自动 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。**
- `src/content/catalog/*.md`：数字商品，一个商品一个 Markdown 文件。
- `src/content/eula.json`：5 条白话授权规则（首页与 `/licensing/` 共用）。
- `src/content/faq.json`：常见问题（通过 `on` 字段投放到 `home`、`pass`、`licensing`）。
- `src/content/journal/*.md` 与 `src/content/team/*.json`：手记文章与创作者简介。
- `src/content/legal/*.md`：`privacy.md`、`terms.md`、`refund.md` 三份法律政策正文，支持 `{{site.name}}`、`{{company.legalName}}`、`{{site.email}}`、`{{payments.refundDays}}` 自动替换。
- `src/styles/global.css`：顶部 `@theme` 里集中定义了纸张色、墨色、朱砂强调色、参考线钴蓝和三套本地字体变量。
- `public/favicon.svg` 与 `scripts/make-og.mjs`：网站图标与分享卡片生成脚本。

## 怎么加一条数字商品

在 `src/content/catalog/` 下新建一个 `.md` 文件（例如 `editorial-icons.md`，生成网址 `/catalog/editorial-icons/`），头部字段照下面填写：

```md
---
title: Editorial Margin Icons
category: Icon Sets              # Typefaces | Icon Sets | Astro/UI Kits
price: 49                        # 单人 1 Solo 基础买断价
summary: 160 crisp 24px editorial margin symbols, manicules and footnote markers in clean live-stroke SVG.
tagline: Margin symbols built for essays and long-form monographs.
specimenMode: icons              # serif | grotesk | mono | icons
artVariant: keyline-24           # bezier-a | gantry-g | mono-cell | keyline-24 | wayfinder | folio-wire | ledger-wire | poster-sheet
sampleText: 160 Editorial Symbols · 24px Grid
formats:
  - .svg
  - .zip
itemCount: 160 icons
packageSize: 190 kB
version: 1.0.0
released: 2026-12-20
axes: 24x24px viewBox · 1.5px–2.25px stroke
features:
  - Live stroke SVG
  - Outlined SVG
  - Symbol sprite
freeTrial: true
featured: false
order: 9
paymentKey: editorial-icons      # 对应 src/site.config.ts 里 payments.links 的键名
specs:
  - label: Master grid
    value: 24x24px optical keylines
  - label: Formats
    value: Individual .svg + merged sprite .zip
  - label: Average weight
    value: 220 bytes per icon
  - label: License
    value: Perpetual workstation EULA
changelog:
  - version: 1.0.0
    date: 2026-12-20
    note: Initial release of 160 margin and editorial symbols.
  - version: 0.9.0
    date: 2026-11-15
    note: Internal broadsheet optical proofing cut.
---

这里写该数字商品的设计说明、包含内容清单与使用方式，支持完整 Markdown 和 `{{site.name}}` 变量。
```

接着在 `src/site.config.ts` 的 `payments.links` 里加上 `'editorial-icons': '你的收款直链'` 即可。字段漏填或格式不对时，`npm run build` 会精确提示哪一个文件哪一个字段需要补齐。

## 怎么上线

推荐直接部署到 Cloudflare Workers 静态资源托管（项目根目录已配好 `wrangler.jsonc`）：

1. 先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（如 `https://foundry.yourdomain.com`），运行 `npm run og` 更新分享图。
2. 把 `wrangler.jsonc` 里的 `"name"` 改成你的站点英文名（小写字母加连字符）。
3. 登录 Cloudflare：本机有浏览器可运行 `npx wrangler login`；服务器或无头环境请在 Cloudflare 后台用 **Edit Cloudflare Workers** 模板创建 API 令牌，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进代码文件）。
4. 依次执行构建、成品站自检与发布：

```bash
npm run check
npm run build
npm run check:site
npm run deploy
```

5. 绑定自定义域名：在 Cloudflare 后台该 Worker 的 **Settings -> Domains & Routes** 添加你的 Custom Domain，或在 `wrangler.jsonc` 中添加 `routes` 后重新 `npm run deploy`。

## 上线前必换

示例站 **Kerncraft** 及其所有字体商品名、公司地址、人物、更新日志与外部链接均为虚构演示数据，上线前请逐项核查替换：

- **品牌、公司与联系方式**：`src/site.config.ts` 里的 `name`（Kerncraft）、`company.legalName`（Kerncraft Studio Ltd.）、`company.address`（14 Foundry Row, Studio 3C, Halifax...）、`company.founded`（2021）、`email`（`hello@example.com`）、三个分设邮箱（`licenses@example.com`、`custom@example.com`、`support@example.com`）以及 `social` 里的 `*.example.org` 社交链接。
- **正式域名**：`src/site.config.ts` 的 `url`（默认 `https://example.com`）。不换正式域名时整站不会放开搜索引擎收录。
- **顶部公告与版次信息**：`src/site.config.ts` 的 `announcement` 与 `edition`（`Specimen Sheet No. 09`、`1000 UPM` 等），不需要公告可把 `announcement.text` 设为空字符串 `''`。
- **所有收款链接与试用包链接**：`src/site.config.ts` 中 `payments.links` 下的 `vault-solo`、`vault-studio`、`vault-company`、`vault-unlimited`、8 个单品收款链接（`https://checkout.example.org/...`）及 `trial-pack` 试用包下载链接（`https://downloads.example.org/...`）全部是占位演示地址，必须换成你真实的收款与文件下载地址，暂不售卖的档位设为空字符串 `''` 即可隐藏按钮。
- **工位阶梯与通兑卡定价**：`src/site.config.ts` 的 `seatTiers`（145 / 290 / 580 / 1088 美元及工位倍数）和 `licenseScopes`（1.5 倍 App Embed 等），请按你真实的授权定价修改，同时核对 `/pass/`（`src/pages/pass.astro`）里写死的"包含 2027 年度新品"承诺。
- **8 款示例数字商品**：`src/content/catalog/*.md` 里的 8 件商品（Broadsheet Variable Serif、Gantry Geometric Sans、Punchcard Technical Mono、Keyline 24 Interface Icons、Wayfinder Pictograms、Folio Broadsheet Astro Kit、Ledgerline Data & Table UI Kit、Broadsheet Specimen & Poster Grid Pack）及其字数、包体积、版本号与 `changelog` 全是虚构示例。注意网页里试排台默认渲染的是模板自带的开源字体（Fraunces、Space Grotesk、JetBrains Mono）与内置演示 SVG 图标；如果你售卖的是自己开发的字体或图标，请把你真实的试用 `.woff2` 字体或图标数据接入 `src/styles/global.css`、`src/components/SpecimenPlayground.astro`、`src/components/IconKeylineInspector.astro` 和 `src/components/GlyphMap.astro`。
- **联盟推荐工具**：`src/site.config.ts` 的 `affiliateTools`（BezierBench、Subsetter CLI、LoupeGrid）和 `affiliateHosts`（`tools.example.org`、`print.example.org`），以及手记文章里指向它们的链接全是虚构示例；没有联盟合作请把 `affiliateTools` 设为 `[]` 并删掉文章内的伙伴链接。
- **关于页与创作者信息**：`src/content/team/anselm-vane.json`（Anselm Vane）与 `src/content/team/clara-osei.json`（Clara Osei）是虚构主理人；`src/pages/about.astro` 里的导语和四条制版准则请改成你工作室的真实介绍。
- **手记文章**：`src/content/journal/*.md` 下的 4 篇英文技术文章是演示内容，上线前换成你自己的作品发布手记或技术文章。
- **授权矩阵、问答与法律政策**：`src/content/eula.json`、`src/content/faq.json`、`src/pages/licensing.astro` 里的四个场景案例，以及 `src/content/legal/{privacy,terms,refund}.md`（隐私、授权条款、14 天损坏文件退款保障）仅为模板结构示例，不构成法律意见，上线前请按你所在司法辖区与真实售后规则改写。
- **页脚免责声明**：`src/components/Footer.astro` 底部写有 `"All specimen names and catalog releases are fictional demo content."` 提醒字样，换成真实业务后请改成你自己的版权声明。
