# ledger：B2B SaaS、金融计费与 API 产品官网模板（浅色）

## 这是什么站

一套浅色棉纸质感的 B2B SaaS、金融科技（Fintech）、计费分账与开发者 API 产品官网模板，是深色 `lumen` 模板的暖白纸本搭档。示例品牌叫 **Clearbook**（纯属虚构），定位是“多币种计费、税费分账与复式记账账本 API”。

首页首屏是一个能真交互的**复式记账 API 沙盒与费率对账器**：访客点选四种常见计费事件（订阅续费、多方商城分账、用量超额计费、按比例部分退款），拖动月交易量滑块（`$10k/mo` 到 `$2M/mo`）或点击 `Post entry`，左侧实时生成带幂等键的 `POST /v1/entries` 整数最小货币单位 JSON 请求，右侧的 **T 型复式记账账本**同步扫过铜绿平衡线，逐分钱对齐借方（`DR`）与贷方（`CR`）科目（`Debits == Credits · Balanced 0.00 Δ`），并算出当前交易量阶梯下的实际平台费率。

配套页面齐全：首页、价格页（月付/年付切换、月交易量费用测算器、自适应 320px 手机屏的套餐对比表）、静态 API 与 Webhook 参考文档（`/reference/`，带请求/响应标签切换）、客户案例（列表与详情）、更新日志（含 RSS）、技术博客（含 RSS 与可选广告位）、登录、注册、关于、联系、隐私政策、服务条款、退款政策和 404 页面。示例文字全为地道英文，所有字体与铜版画几何插图全部本地自托管，零第三方外部请求。

## 适合拿来赚什么钱

- **卖 SaaS 订阅与 API 阶梯套餐**：价格页套餐按钮直接读取 `src/site.config.ts` 中的 `payments.links` 收款链接，填入你在收款平台生成的结账链接即可直接收款；留空时按钮会自动携带 `?plan=...&billing=...` 跳到注册页。
- **签大客户年框合同**：高阶套餐（Enterprise）和联系页默认支持按业务主题分流到销售邮箱或你自己的表单后端。
- **吃技术长尾搜索与内容变现**：技术博客、API 参考文档与更新日志承接开发者与财务负责人搜索流量；在 `src/site.config.ts` 填入 `ads.adsenseClient` 后，博客文章末尾自动渲染广告位并生成 `/ads.txt`（不填则全站一行广告代码都不输出）。

## 本地看效果

电脑安装 Node.js 22.23.4 或更高版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:4321`），修改配置或内容文件后页面自动热更新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、口号、默认描述、正式网址、联系邮箱、公司法定名称与地址、社交链接、顶部导航、公告条、页脚分栏、套餐结账链接、登录注册接口地址、联系表单接口和广告账号全集中在这一个文件。**先改它。** 当 `url` 还是 `https://example.com` 时，全站自动输出 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。
- `src/content/`：全站结构化内容，一条内容一个文件：
  - `sandbox/*.json`：首页首屏复式记账沙盒的 4 个演示事件
  - `endpoints/*.json`：`/reference/` 页展示的 6 个核心 API 接口与 Webhook 示例
  - `plans/*.json`：3 个价格套餐（`id` 对应 `site.config.ts` 里 `payments.links` 的键名）
  - `compare.json`：价格页套餐功能对比矩阵
  - `faq.json`：首页与价格页常见问题（自动生成 `FAQPage` 结构化数据）
  - `features.json`：首页功能卡片与内联账本样例
  - `logos.json`：信任条客户名称字标
  - `customers/*.md`：客户审计与上线案例
  - `changelog/*.md`：版本更新日志
  - `blog/*.md`：技术博客文章
  - `team/*.json`：团队成员与博客作者简介
  - `legal/*.md`：隐私政策（`privacy.md`）、服务条款（`terms.md`）、退款政策（`refund.md`）
- `public/favicon.svg`：浏览器标签图标；左上角品牌图形在 `src/components/Mark.astro`。改完 `site.config.ts` 的站名和口号后，运行 `npm run og` 会用本地字体轮廓重新生成 `public/og.png`（1200×630 分享大图）。
- `src/styles/global.css`：文件顶部的 `@theme` 定义了棉纸色、墨色、钞票绿、审计铜色与三套本地变量字体，设计规范详见 `DESIGN.md`。

## 怎么加一条内容

在对应目录复制一份现有文件，重命名（英文小写加连字符，文件名即 URL 路径）并修改内容即可：

- 写博客：新建 `src/content/blog/你的文章名.md` → 生成 `/blog/你的文章名/`，`author` 填 `src/content/team/` 下某个作者文件名，`cover` 可选 `journal-split`、`escrow-vault`、`fx-bridge`、`webhook-seal`、`audit-tree`、`settlement-ring` 六种铜版几何插画之一。
- 加更新日志：新建 `src/content/changelog/新版本说明.md`。
- 加客户案例：新建 `src/content/customers/客户名.md`。
- 加 API 接口示例：在 `src/content/endpoints/` 新建 `.json`。
- Markdown 正文里支持写 `{{site.name}}`、`{{site.email}}`、`{{site.url}}`、`{{site.support}}`、`{{site.security}}`、`{{company.legalName}}`、`{{company.address}}`，构建时自动替换成 `src/site.config.ts` 里的真实配置。

如果字段漏填或格式不合规范，`npm run build` 会精确指出报错文件名与字段名。

## 上线前必换

模板里的 **Clearbook** 公司、客户名称、团队成员、性能延迟、交易规模与合规表述**全部是为演示编造的虚构示例**。正式上线前必须逐条核对替换成你自己的真实信息，没有对应事实的条目请直接删掉，严禁带假数据上线：

- **客户数与运行规模数字**：`src/pages/index.astro` 信任条标题中的 “420+ PRODUCT & TREASURY TEAMS”、首屏亮点条 “38 ISO-4217 currencies” 与 “1.8 ms median balance read”；`src/pages/about.astro` 顶部四个运营指标（`420+`、`38`、`1.8 ms`、`0.00 Δ`）及按 `company.founded` 推算的发展时间线。
- **安全审计与 SLA 承诺**：`src/pages/index.astro` 首屏亮点条的 “Independent annual security audit”；`src/content/plans/enterprise.json` 中的 “99.995% contractual uptime SLA” 与 “1-hour incident SLA”；`src/content/legal/privacy.md` 中的加密与留存年限说明。未取得的安全审计或无法兑现的 SLA 必须删除或如实改写。
- **客户字标（Logo 条）**：`src/content/logos.json` 中的八家公司（Kestrel Freight、Northloom、Vespera Cloud、Halcyon Pay 等）全部虚构。请替换为已授权展示的真实客户，尚无客户可展示时把 `src/pages/index.astro` 的信任条整段移除。
- **客户案例与证言数据**：`src/content/customers/*.md` 三篇案例中的公司、受访人姓名与职位、证言引语和统计数字（如 “40 min”、“180k+”、“42M”），以及 `src/pages/customers/index.astro` 副标题 “Three engineering teams…”。只保留真实授权案例。
- **评分与评价结构化数据**：本模板未展示星级评分，`src/lib/schema.ts` 也未输出 `aggregateRating` 或 `review` 字段。日后若自行添加评价，只能使用真实用户评价，切勿伪造评分结构化数据。
- **套餐价格、免费额度与收款链接**：`src/content/plans/*.json`（Sandbox & Seed 免费含 `$25,000/mo`、Growth Ledger 月付 `$240` / 年付 `$190`、Treasury & Enterprise 定制）、`src/content/compare.json` 对比表，以及 `src/components/VolumeCalculator.astro`、`src/components/CtaBand.astro`、`src/pages/signup.astro` 中的免费额度与费率阶梯公式。到 `src/site.config.ts` 的 `payments.links` 填入真实收款链接后按钮才会跳转结账。
- **常见问题与退款承诺**：`src/content/faq.json` 中的 14 天试用、30 天基础订阅费全额退款承诺等（同时输出为 `FAQPage` 结构化数据），请与你的实际商务条款保持一致。
- **团队成员与博客署名**：`src/content/team/*.json` 五位成员姓名、职位与履历均为虚构，关于页团队栏和 `src/content/blog/*.md` 四篇文章署名都引用这里，请换成真实团队或统一署名为公司团队名。
- **产品沙盒、API 文档与更新日志**：`src/content/sandbox/*.json` 首屏对账演示、`src/content/endpoints/*.json` 接口文档（含示例域名 `https://api.clearbook.example.org` 写在 `src/pages/reference.astro`）、`src/content/features.json` 功能卡片、`src/content/changelog/*.md` 版本记录，以及 `scripts/make-og.mjs` 分享图底部的文案（改后运行 `npm run og`）。
- **公司主体、联系方式与社交外链**：`src/site.config.ts` 中的 `company`（法定公司名、波士顿示例地址、成立年份）、`email` / `emails`、`social`（目前指向 `*.example.org`）、`announcement` 公告条和页脚 `System status` 链接，以及 `src/pages/contact.astro` 的 “one business day” 回复时效。
- **法律政策文件**：`src/content/legal/` 下的 `privacy.md`、`terms.md`、`refund.md`（包括适用法律美国马萨诸塞州、账本非持牌银行免责声明、数据留存与退款天数），上线前务必按你所在法域与真实业务改写。

## 怎么上线

先在 `src/site.config.ts` 把 `url` 改成你的正式域名（不带末尾斜杠），运行一次 `npm run og` 更新分享图，然后按以下三步发布到 Cloudflare Workers 静态站点：

1. **认证 Cloudflare**：在本地有浏览器的电脑上运行 `npx wrangler login` 授权即可；在无浏览器服务器或远程环境里，打开 Cloudflare 后台 **Account API tokens → Create Token**，在 **Custom** 中选用 **Edit Cloudflare Workers** 模板创建令牌，并复制你的 Account ID，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（严禁把密钥写进代码文件）。
2. **修改 Worker 名称**：打开 `wrangler.jsonc`，把 `"name": "ledger-site"` 改成你的英文小写连字符站名。
3. **构建、自检并发布**：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会自动检查所有生成的 HTML 页面标题、描述长度、`<h1>` 唯一性、站内死链、外链新窗口属性、外部第三方资源引用与必备合规页，输出 `全部通过` 后再部署。

绑定正式域名：若域名托管在同一 Cloudflare 账号下，可在 `wrangler.jsonc` 增加 `"routes": [{ "pattern": "你的正式域名", "custom_domain": true }]` 后再执行一次 `npm run deploy`，或在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中添加 Custom Domain。

如果你希望把改站和上线全权交给自己的 AI 助手，直接让它阅读本目录下的 `AGENTS.md` 即可。
