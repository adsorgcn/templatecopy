# Commons — 公益基金会、生态流域信托与开源公共品资助站模板

`commons` 是一套专为**公益基金会、环保与生态信托、开源公共品资助基金（Public-Goods Grant Fund）、社区自治协会与公民科学组织**打造的 Astro 7 + Tailwind CSS v4 静态网站模板。

示例品牌 **Watershed Trust**（*Watershed Riparian & Open Water Trust*）及其涉及的三条河流流域（*Alderbrook Catchment*、*Kestrel Marsh*、*Northfork Weir*）、理事名单、审计机构、账本流水与监测浮标数据**全部为英文虚构演示内容**。所有字体与矢量插图均由本地打包生成，零第三方 CDN 依赖。

---

## 核心特性

1. **分毫不差的捐赠与资助拆分器（`ImpactSplitter.astro`）**
   首页 `/` 与捐赠页 `/donate/` 内置可交互拆分器：支持切换 **月度守护人（Monthly Steward）** 与 **单笔捐赠（Single Contribution）**，点击预设金额（`$25` / `$75` / `$250` / `$1,000`）或拖动 `$15–$2,500` 滑块，实时按精确到美分（exact cent）的比例拆分至 `84.0% 河岸与步道工程`、`11.0% 开放水质传感器网络` 与 `5.0% 独立审计与运营`，同步驱动 SVG 进度条变形并换算成「种植原生柳桩护岸米数」「橡木栈道板与跨栏数」「CC0 开放水质遥测天数」。
2. **公开财务总账与治理公示（`/transparency/`）**
   完整展示精确到美元的年度收入与资助拨款流水表、近 5 年行政费用占比历史表、章程四大铁律及无薪理事利益冲突申报表（所有宽表均带键盘可聚焦的 `320px` 安全横向滚动容器）。
3. **四幅本地生成式工程矢量图（`WatershedMapSvg.astro`）**
   包含流域支流与实时溶氧传感器分布图、活柳桩与椰棕护脚河岸剖面图、太阳能溶氧遥测浮标工程图、审计拨款锁定比例图板。
4. **收款与广告按需开启**
   在 `src/site.config.ts` 填入 `payments.links` 即跳转到外部结账页（新窗口打开），留空则自动带参跳转至 `/contact/?tier=...&amount=...` 预填认捐单；填入 `ads.adsenseClient` 与 `ads.slots.dispatches` 才会在田野简报页渲染广告位并生成 `/ads.txt`，留空则全站零广告脚本。
5. **未换域名自动防误收录**
   当 `site.url` 仍为 `https://example.com` 时，全站自动输出 `noindex, nofollow` 且 `/robots.txt` 返回 `Disallow: /`；改成正式域名后自动放开收录并输出 Sitemap。

---

## 本地开发与自检命令

需要 **Node.js 22+**。

```bash
npm install          # 安装依赖
npm run dev          # 启动本地开发预览
npm run og           # 修改 site.name 或 site.tagline 后重新生成 public/og.png
npm run check        # 运行 Astro 与 TypeScript 类型检查
npm run build        # 构建静态站点至 dist/
npm run check:site   # 对 dist/ 执行全站链接、SEO、h1、外链与外部资源自检
```

---

## 目录与常用文件说明

- `src/site.config.ts`：机构名称、一句话口号、正式域名、分部门邮箱、法定注册信息、拨款比例与单价、收款链接、志愿者报名链接、表单后端地址、谷歌广告 ID。
- `src/content/projects/*.md`：6 个在建资助项目（目标预算、已筹金额、流域分类、里程碑日志与方法论正文），生成 `/projects/` 与 `/projects/[slug]/`。
- `src/content/dispatches/*.md`：4 篇田野监测简报与财务对账说明，生成 `/dispatches/`、`/dispatches/[slug]/` 与 `/dispatches/rss.xml`。
- `src/content/events.json`：5 场周末护岸种柳日、水质采样徒步与年度公众账本大会，驱动 `/events/`。
- `src/content/tiers.json`：月度守护人、单笔捐赠与企业流域赞助档位，驱动 `/donate/`。
- `src/content/ledger.json`、`ratios.json`、`trustees.json`：年度收支流水、5 年行政费率历史与无薪理事名录，驱动 `/transparency/`。
- `src/content/faq.json`：免税凭证、定向流域资助与退费政策折叠问答。
- `src/content/legal/*.md`：`privacy.md`、`terms.md`、`refund.md` 三份法律与捐赠退费政策，支持 `{{site.name}}`、`{{site.email}}`、`{{organization.legalName}}` 等占位符自动替换。

---

## 上线前必换

正式发布到公网前，请逐项核对并替换以下内容，确保不残留任何虚构演示信息：

- [ ] **站点基础信息（`src/site.config.ts`）**：将 `name`、`tagline`、`description`、`url`（务必从 `https://example.com` 改为正式 `https://` 域名）、`email`、`emails.*` 改为真实机构信息。
- [ ] **法定注册与办公地址（`src/site.config.ts` -> `organization`）**：替换虚构的 `Watershed Riparian & Open Water Trust`、注册编号 `Civic Commons Charter #WT-2019-408`、地址 `Old Mill Weir House...` 与流域列表 `basins`。
- [ ] **拨款拆分比例与实物折算单价（`src/site.config.ts` -> `allocation`）**：如实填写机构真实的公益项目支出占比、管理费上限及实物折算单位成本，切勿虚构审计比例。
- [ ] **重新生成分享图**：改完 `src/site.config.ts` 后运行 `npm run og` 更新 `public/og.png`，并按需替换 `src/components/Mark.astro` 与 `public/favicon.svg`。
- [ ] **收款链接、表单地址与社交外链（`src/site.config.ts`）**：填入真实的 Stripe / PayPal / 公益收款链接（`payments.links`）、表单接收地址（`formEndpoint`），并把 `social` 里的 `https://*.example.org/...` 换成真实主页或清空数组。
- [ ] **项目、简报与活动日程（`src/content/`）**：替换 `projects/*.md`、`dispatches/*.md`、`events.json`、`tiers.json` 中的全部演示项目与外链。
- [ ] **公开财务账本与理事名录（`src/content/ledger.json`、`ratios.json`、`trustees.json`）**：全部替换为真实经核实的财务数据与真实理事名单，删除所有虚构人名与虚构审计所名称。
- [ ] **法律与捐赠退费条款（`src/content/legal/*.md`）**：根据所在司法辖区的慈善募捐法规审阅并修订隐私政策、使用条款与捐赠退费政策。
- [ ] **Cloudflare 部署名（`wrangler.jsonc`）**：把 `"name": "watershed-trust"` 改成你自己的站点英文短名。

---

## 部署到 Cloudflare Workers

1. 在 Cloudflare 后台创建基于 **Edit Cloudflare Workers** 模板的 API 令牌，并在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`（切勿写进仓库文件）。
2. 执行自检与发布：
   ```bash
   npm run build && npm run check:site
   npm run deploy
   ```
3. 在 Cloudflare Workers 后台为该 Worker 绑定正式自定义域名（Custom Domain），访问 `/robots.txt` 确认已输出 `Allow: /` 与 `Sitemap:`。
