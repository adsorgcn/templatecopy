# roster：垂直招聘站与远程工作榜单模板（深色）

## 这是什么站

一套深色、冷静克制的垂直招聘站与远程工作榜单模板。示例品牌叫 **Dayshift**（虚构），定位是“每个职位都公开真实薪资区间与至少 4 小时工作重叠时区的远程招聘板”。首页和职位列表顶部是一台可以直接拨动的 **薪资底线与 UTC 时区重叠仪（Horizon Instrument）**：求职者拖动自己的最低期望年薪（`$90k–$240k`）和所在时区（`UTC-8` 到 `UTC+10`），列表里每一行职位的 **24 小时工作重叠刻度条** 和 **薪资带宽游标** 都会实时响应，直接算出当地时间几点到几点重合、薪资还有多少余量。配套页面包含全功能职位看板（支持 `/` 键搜索与网址参数分享）、职位详情页（内置 `JobPosting` 结构化数据与 24 小时对齐钟）、招聘公司名录、P25–P90 薪资基准指南、雇主发职位定价页（带实时职位行预览器）、招聘专栏博客（含 RSS）、关于、联系、隐私、条款、退款政策和 404。示例文案全部为英文，面向全球与海外远程市场。

## 适合拿来赚什么钱

1. **收费发职位与置顶套餐**：雇主在 `/post-a-job/` 购买普通职位（示例 `$299 / 30 天`）、置顶加周刊推荐（`$449`）或多职位招聘包（`$990`）。在 `src/site.config.ts` 的 `payments.links` 填入收款平台（Stripe Payment Links、Lemon Squeezy、Paddle 等）的结账链接后，价格卡片会自动显示直付按钮；留空时不显示假付款按钮，而是引导雇主在同页填写职位草稿并发邮件开票。
2. **赞助商横幅位**：在 `src/site.config.ts` 填好 `sponsor.name` 和 `sponsor.href` 后，职位板和专栏页会自动渲染带 `Partner · Sponsored` 标识与 `rel="sponsored nofollow noopener"` 的合作伙伴横幅；留空则完全隐藏。
3. **搜索流量与展示广告 / 联盟推荐**：`/salaries/` 薪资分位指南和 `/blog/` 招聘专栏负责承接长尾搜索流量；在 `src/site.config.ts` 填入 `ads.adsenseClient` 后会自动加载谷歌广告脚本、渲染文章与薪资页广告位并生成 `/ads.txt`；Markdown 正文里指向 `affiliateHosts` 域名的链接会自动加上 `rel="sponsored nofollow noopener"`。

## 本地看效果

电脑上装好 Node.js 22.23.4 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:4321`）。修改配置或内容文件后页面会自动热更新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、口号、默认描述、正式域名 `url`、联系邮箱、公司主体名称与地址、导航栏、页脚、发职位套餐价格与收款链接 `payments`、赞助位 `sponsor`、表单接口 `forms`、谷歌广告账号 `ads`，全部集中在这一个文件里。**先改它。** 当 `url` 还是 `https://example.com` 时，全站自动输出 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。
- `src/content/`：所有内容数据：
  - `src/content/jobs/*.md`：职位列表（一个 `.md` 文件就是一条职位）。
  - `src/content/companies/*.md`：招聘公司档案。
  - `src/content/salaries.json`：薪资基准分位数据表（P25 / P50 / P75 / P90）。
  - `src/content/blog/*.md`：专栏文章。
  - `src/content/legal/*.md`：隐私政策、服务条款、退款政策（支持 `{{site.name}}`、`{{company.legalName}}` 等自动替换）。
- `public/favicon.svg`：浏览器标签页图标；改完 `site.config.ts` 的站名或口号后运行 `npm run og`，会自动重新生成高清分享卡片 `public/og.png`。
- `src/components/BrandMark.astro` 与 `src/components/CompanyMark.astro`：站点标志与公司几何图标。
- `src/styles/global.css`：最上方 `@theme` 定义全站配色与字体变量，详细设计规范见 `DESIGN.md`。

## 怎么加一条内容

直接复制同目录下任意现有文件，改文件名（文件名即网址 slug）和字段即可：

- **新职位**：新建 `src/content/jobs/你的职位名.md` → 自动生成 `/jobs/你的职位名/` 并写入首页、列表页、公司详情页、`llms.txt`、站点地图和 Google Jobs `JobPosting` 结构化数据。`company` 字段填写 `src/content/companies/` 下对应公司的文件名（不带 `.md`）。
- **新公司**：新建 `src/content/companies/公司名.md` → 自动生成 `/companies/公司名/`。
- **新专栏文章**：新建 `src/content/blog/文章名.md` → 自动生成 `/blog/文章名/` 并加入 `/blog/rss.xml`，`cover` 可选 `horizon`、`departure`、`overlap`、`band` 四种自动生成的几何插图。

任何字段漏填或格式不对，`npm run build` 会直接指出具体文件名和字段名。

## 上线前必换

下面列出的所有公司、职位、薪资统计样本数、编辑署名和法律属地，**全部是为了演示模板编造的虚构内容**。上线前请逐条替换成你的真实业务内容，还没有真实数据的模块先删掉或如实标注，绝不能把虚构信息当成真事发到线上：

- **10 条虚构职位（必删或全换）**：`src/content/jobs/*.md` 里的 `DS-101` 至 `DS-110`（职位名称、薪资区间、期权比例、工作流承诺、付费试做金额 `$300–$450` 以及指向 `careers.example.org` 的申请链接）。它们同时会输出成搜索引擎抓得到的 `JobPosting` 结构化数据——用假职位上线会直接违反搜索引擎招聘结构化数据规范！
- **6 家虚构招聘公司（必删或全换）**：`src/content/companies/*.md`（Northbeam Rail、Kestrel Craft、Tideway Audio、Loomwork、Cinder Maps、Sable Grid 的人数、成立年份、总部城市、福利承诺及 `*.example.org` 官网链接），以及 `src/components/CompanyMark.astro` 中的示例图形。
- **薪资基准数据与样本量**：`src/content/salaries.json` 里的 16 行 P25–P90 薪资数字和 `sampleSize`（页面顶部会自动汇总显示样本总数），以及 `src/pages/salaries.astro` 方法论段落里的 “78% of verified employers” 等统计描述；如果你还没有自己的真实统计样本，上线初期请先隐藏 `/salaries/` 导航或换成你有据可查的真实调研数据。
- **编辑团队署名与专栏数据**：`src/pages/about.astro` 里的三位虚构编辑（Maren Lindholm、Tomasz Kowalczyk、Nadia Osei-Mensah）以及四条审核规则承诺；`src/content/blog/*.md` 四篇文章里的作者署名与文中引用的百分比（如 “86% offer acceptance”、“40 senior individual contributors”）。
- **发职位定价、收款链接与退款承诺**：`src/site.config.ts` 里 `payments.tiers` 的价格（`$299` / `$449` / `$990`）、权益描述、`payments.links` 收款链接（默认全空），以及 `/post-a-job/` 表单里的默认示例公司 “Alder Compute”。
- **公司主体、联系方式与社交链接**：`src/site.config.ts` 的 `name`、`company.legalName`（示例为 `Dayshift Press LLC`）、`company.address`（美国佛蒙特州地址）、`email` / `emails`、`announcement` 顶部公告条，以及 `social` 里的 `*.example.org` 占位链接。
- **评价与星级结构化数据**：本模板没有内置虚构客户评价，也没有输出 `aggregateRating` 或 `review` 结构化数据；日后若自行添加雇主证言，必须使用经过授权的真实客户信息。
- **法律条款**：`src/content/legal/` 下的 `privacy.md`、`terms.md`、`refund.md`（数据保留年限、7 天早招抵扣规则、美国佛蒙特州管辖法律等）仅为结构示例，上线前请按你所在司法辖区与实际退款规则改写。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式 `https://` 域名，再按下面三步发布到 Cloudflare Workers 静态资源托管（配置文件 `wrangler.jsonc` 已就绪）：

1. **配置 Cloudflare 凭证**：在本地电脑运行 `npx wrangler login` 浏览器授权即可；如果在无浏览器的服务器或云端环境部署，到 Cloudflare 后台 **Account API tokens** 点 **Create Token**，选择 **Edit Cloudflare Workers** 模板生成令牌，并复制你的 Account ID，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（只设在环境变量里，**切勿写进任何代码文件**）。
2. **修改项目名**：打开 `wrangler.jsonc`，把 `"name": "roster-site"` 改成你的英文小写站名（单词间用连字符）。
3. **构建、自检并发布**：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会逐页核查 `<title>`、`meta description`、唯一 `<h1>`、所有站内外链接、图片 `alt`、零外部静态资源以及必备法律页面，输出 `全部通过` 后再部署。

**绑定正式域名**：若域名已在同一 Cloudflare 账号下，可在 `wrangler.jsonc` 增加 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后重新运行 `npm run deploy`，或在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中添加 Custom Domain。

如果你使用 AI 助手帮你改站和上线，直接把同目录下的 `AGENTS.md` 交给它即可。
