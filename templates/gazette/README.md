# Gazette（财经与行业快讯大报 / 每日晨报订阅站模板）

`gazette` 是一套基于 **Astro 7 + Tailwind CSS v4** 构建的高密度行业新闻门户、供应链行情电讯与每日晨报订阅网站模板。默认演示品牌为虚构出版物 **Morningwire**（*Morningwire Dispatch Press Ltd.*，定位为每日 `06:00 UTC` 开盘前发布的航运、电网、晶圆与贸易政策专业大报）。

整套模板采用**现代金融大报（Modern Financial Broadsheet）**视觉体系：双线报头、期号印章、实时行情指数条、细竖线分栏、`Newsreader` 光学字号衬线标题、等宽对齐涨跌标签，以及零外部图片依赖的本地生成式 SVG 数据图板。

---

## 核心特性

1. **头版阅读时长预算切换器（`EditionBudgetSwitch.astro`）**
   - 首页（`/`）与频道总览页（`/desks/`）内置三档实时切换并自动记忆到 `localStorage`：
     - **2-Min Telegraph Wire（2 分钟电讯快扫）**：每篇报道浓缩为 3 条带序号的核实要点 + 市场涨跌徽章；
     - **10-Min Executive Briefing（10 分钟高管晨报）**：展示核心论点摘要 + 关键图表指标框 + 阅读时长；
     - **Full Broadsheet Desk（完整大报版面）**：展开多栏导语、生成式 SVG 数据图板与完整电讯核实框。
   - 支持按四大行业分社（`All Desks` / `Maritime & Freight` / `Grid & Energy` / `Silicon & Foundry` / `Trade Policy`）即时筛选，并实时重算篇数与预计阅读分钟数。
2. **四块生成式报纸数据矢量图板（`WireChartSvg.astro`）**
   - `freight-curve`（90 天集装箱运价曲线与附加费触发线）、`wafer-ledger`（300mm 晶圆产能预付与现货配额柱状账本）、`hvdc-load`（跨海高压直流电网 24 小时功率翻转与出清电价图）、`strait-density`（海峡通航分道密度与锚地排队海图）。
3. **多元变现开箱即用，未填配置自动隐藏或优雅回退**
   - **会员与企业席位订阅（`/subscribe/`）**：支持月付/年付实时切换、`BuyButton.astro` 读取 `site.payments.links`（未填外部结账链接时自动带参数跳至 `/contact/?plan=...&billing=...` 预填询单）。
   - **晨报纯文本赞助招商刊例（`/advertise/`）**：受众画像、三档 `06:00 UTC` 赞助位规格与报价表、真实渲染样张与编辑防火墙问答。
   - **可选谷歌广告（`AdSlot.astro` + `/ads.txt`）**：`site.ads.adsenseClient` 留空时全站零第三方广告脚本、不生成 `/ads.txt`；填写后自动开启头版与正文广告位并生成 `/ads.txt`。
   - **联盟与赞助外链自动标记**：Markdown 正文中命中 `site.affiliateHosts` 的外链在构建期自动附加 `rel="sponsored nofollow noopener"`。
4. **320px 极窄屏零横向溢出**
   - 对比表、招商报价表与编辑名录表均采用容器查询（`@container`）自适应堆叠卡片布局，任何手机尺寸清晰可读。

---

## 常用命令（Node.js 22.12+）

```bash
npm install          # 安装依赖
npm run dev          # 本地开发预览
npm run og           # 修改站名或口号后重新生成 public/og.png 分享图
npm run check        # 运行 Astro 与 TypeScript 严格类型检查
npm run build        # 构建静态成品到 dist/
npm run check:site   # 成品自检（死链、H1、meta、外链安全、外部资源零泄漏）
npm run deploy       # 构建并部署到 Cloudflare Workers 静态资源
```

---

## 目录与最常改的文件

- `src/site.config.ts`：全站唯一基础配置中心（报社名、口号、正式域名、邮箱、期号、顶部行情指数条 `indices`、四大频道定义 `desks`、编辑部名录 `editors`、导航、收款链接 `payments.links`、表单接口 `formEndpoint`、联盟域名 `affiliateHosts`、AdSense 配置 `ads`）。
- `src/content/stories/*.md`：行业深度电讯与报道（每篇一个 Markdown 文件，含 3 条 `wireBullets`、`marketDelta`、`keyMetric`、`chartPlate` 等结构化字段，并自动输出 `/stories/rss.xml`）。
- `src/content/editions.json`：最近 6 期 `06:00 UTC` 每日晨报归档数据，驱动 `/briefings/` 与首页右上角晨报速览框。
- `src/content/tiers.json`：三档订阅方案（免费晨报、个人专业版、10 席企业版），驱动 `/subscribe/`。
- `src/content/faq.json`：折叠问答与 `/subscribe/` 的 `FAQPage` 结构化数据。
- `src/content/legal/*.md`：`privacy.md`（隐私政策）、`terms.md`（服务条款与非投资建议免责声明）、`refund.md`（退订与 14 天退款政策），支持 `{{site.name}}`、`{{site.email}}` 等占位符自动替换。
- `scripts/make-og.mjs` + `public/favicon.svg`：本地矢量轮廓生成的 `1200×630` 社交分享图与站点图标。

---

## 上线前必换

正式发布到你自己的域名之前，请逐条核对并替换以下演示内容：

1. **站点身份与正式域名（`src/site.config.ts`）**
   - 将 `name`、`tagline`、`description`、`company.legalName`、`company.address`、`company.issn` 替换为你真实的媒体或机构信息。
   - 将 `url` 从 `'https://example.com'` 改为你的正式 `https://` 域名（末尾不带斜杠）。**注意**：保持 `https://example.com` 时全站自动输出 `noindex` 且 `robots.txt` 禁止抓取；换成正式域名后构建会自动放开搜索引擎收录。
   - 将 `email` 及 `emails.{tips,subscriptions,advertising,legal}` 替换为真实收件邮箱（不需要的分栏留空 `''` 即可自动隐藏）。
2. **行情指数条、频道与编辑名录（`src/site.config.ts`）**
   - 替换 `edition`、`announcement`、`indices`（顶部行情条）、`desks`（频道名称与主编）和 `editors`（关于页编辑部名录），清除所有虚构人名与虚构指数。
3. **重生成社交分享图与替换图标**
   - 修改 `src/site.config.ts` 的 `name` 和 `tagline` 后，检查 `scripts/make-og.mjs` 顶部标签文案并运行 `npm run og` 更新 `public/og.png`；按需替换 `src/components/Mark.astro` 与 `public/favicon.svg`。
4. **报道正文、晨报归档与定价（`src/content/`）**
   - 删除或替换 `src/content/stories/*.md` 中的 8 篇英文虚构行业报道及 `src/content/editions.json` 中的 6 期虚构晨报。
   - 在 `src/content/tiers.json`、`/subscribe/` 对比矩阵及 `/advertise/` 招商刊例中填入你的真实订阅价格、席位权益与受众数据。
   - 审阅并按你所在司法辖区修订 `src/content/legal/{privacy,terms,refund}.md`。
5. **收款、表单与广告接入（`src/site.config.ts`）**
   - 有在线结账链接时填入 `payments.links`；有表单后端时填入 `formEndpoint`；需要开启谷歌广告时填入 `ads.adsenseClient` 与 `ads.slots`。
6. **Cloudflare 部署名称与终检**
   - 将 `wrangler.jsonc` 中的 `"name"` 改为你自己的英文小写连字符项目名。
   - 运行 `npm run check && npm run build && npm run check:site`，确认 **0 错误、全部通过** 后再执行 `npm run deploy`。
