# benchmark：测评比价排行榜、参数对比与结构化数据站模板

## 这是什么站

一套实验室计量级（Metrology Calibration）浅色测评比价与结构化参数对比站模板。示例品牌叫 **Scalebench**（虚构），定位是一家每周在同一套裸金属测试架上对 10 款云存储与推理引擎做可复现基准测试的独立评测实验室。

首页和 `/leaderboard/` 首屏就是可直接操作的**四维权重实时重排器 + Cost-vs-Latency 帕累托前沿（Pareto Frontier）交互图 + 2–3 款产品同屏逐项对比盘**：访客拖动速度、成本、可靠性、开源可移植性四根滑杆（或点击五个场景预设），10 款参评产品的加权总分当场重算、排行榜行实时重排、帕累托最优曲线同步高亮；勾选任意 2–3 款还能立刻算出谁快几倍、谁便宜百分之多少，或一键导出 CSV / JSON、复制带参数的分享链接。

配套页面齐全：完整筛选导出榜（`/leaderboard/`）、10 篇单品深度测评页（`/reviews/[slug]/`，带四轴雷达图、并发延迟曲线、14 项实测参数表与月费估算器）、双品/三品 14 维度横评矩阵（`/compare/`）、测试方法论与利益冲突防火墙说明（`/methodology/`）、4 篇深度实验报告及 RSS（`/reports/`、`/reports/[slug]/`、`/reports/rss.xml`）、原始数据包订阅与赞助复测排期页（`/advertise/`）、关于、联系、隐私、条款（含 FTC 联盟披露）、退款政策和 404。示例文案为英文，适合海外测评联盟站、AI 工具/云服务选型站、硬件参数横评站。

## 适合拿来赚什么钱

1. **高意向联盟佣金（Affiliate Commissions）：** 每个参评产品支持填 `affiliateUrl`（自动输出 `target="_blank" rel="sponsored noopener"` 与透明佣金披露说明；留空则自动回退到普通官网链接 `vendorUrl`）。全站页眉、页脚与条款页均内置符合 FTC 与搜索引擎规范的联盟独立性声明。
2. **原始数据集 Pro 订阅（Raw Dataset Pro）：** `/advertise/` 售卖每周原始 CSV / Parquet 数据包订阅，按钮直接读取 `src/site.config.ts` 的 `payments.links['dataset-pro']`。
3. **付费优先复测与分类赞助位（Sponsored Audit & Placement）：** `/advertise/` 同时提供新版本优先复测排期与带 `SPONSORED` 标识的分类合作位，读取 `payments.links`；收款链接留空时自动跳往带套餐参数的 `/contact/` 询单页。
4. **Google AdSense 展示广告：** 在 `src/site.config.ts` 填入 `ads.adsenseClient` 后，自动加载广告脚本、在排行榜底部与实验报告正文渲染广告位并生成 `/ads.txt`；不填则全站零广告代码。

## 本地看效果

安装 Node.js 22.23.4 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（通常为 `http://localhost:4321`）即可实时预览。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、一句话定位、默认描述、正式域名 `url`、联系邮箱、公司主体、测试环境参数（`harness`）、联盟披露文案（`disclosure`）、自动标 `sponsored` 的联盟域名列表（`affiliateHosts`）、导航、页脚、收款链接（`payments.links`）、表单接口、AdSense 账号都在这一个文件里。网址还是 `https://example.com` 时全站自动 `noindex` 且 `robots.txt` 禁止抓取；改成正式域名后自动放开收录。
- `src/content/contenders/*.md`：所有参评产品（一个 `.md` 文件就是一款产品，自动生成 `/reviews/<文件名>/` 并进入首页排行榜、`/leaderboard/` 与 `/compare/`）。
- `src/content/reports/*.md`：深度实验报告与横评文章。
- `src/content/plans/*.json`：`/advertise/` 上的数据包订阅与赞助档位（`id` 与 `site.config.ts` 里的 `payments.links` 键名一一对应）。
- `src/content/team/*.json`：关于页团队与报告作者署名。
- `src/content/faq.json`：方法论页与商业合作页的常见问题（自动输出 `FAQPage` 结构化数据）。
- `src/content/legal/*.md`：隐私政策、使用条款与联盟披露、退款政策（支持 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}` 等占位符自动替换）。
- `public/favicon.svg` 与 `public/og.png`：改完 `src/site.config.ts` 的站名和口号后运行 `npm run og`，自动用站内字体轮廓重绘 `public/og.png`。
- `src/styles/global.css`：顶部的 `@theme` 定义整站配色与字体，设计细节见 `DESIGN.md`。

## 上线前必换

模板里的 **Scalebench** 实验室、10 款参评软件、跑分数字、账单金额、团队成员和公司地址全部是**虚构演示数据**。上线前必须逐项替换为你自己垂直领域的真实实测或核实数据，没有的项目直接删除，切勿让虚构评测数据上线：

- **10 款虚构参评产品与跑分参数：** `src/content/contenders/` 下的 10 个文件（`voltstore.md`、`stratakv.md`、`borealcache.md`、`helixrun.md`、`kestrelmesh.md`、`loomsql.md`、`quarrydb.md`、`anvilstream.md`、`cindervec.md`、`tidegraph.md`），包括四项子评分（`speedScore`、`costScore`、`reliabilityScore`、`opennessScore`）、14 项延迟/价格/可用率/协议指标、并发曲线 `workloadCurve`、价格计算器参数 `pricingModel`、`runHash` 以及正文分析。替换成你真实测评的产品；如果分类不同，同步修改 `src/content.config.ts` 里的 `categories` 与 `licenses` 枚举，以及 `src/components/LeaderboardWorkbench.astro` 与 `src/pages/compare.astro` 里的默认对比 slug（目前默认预选 `voltstore`、`stratakv`、`borealcache`）。
- **联盟链接与 FTC 联盟合规披露：** `src/content/contenders/*.md` 中的 `vendorUrl` 和 `affiliateUrl` 目前全部指向 `*.example.org` 占位域名；换成真实官网链接与你的真实联盟推广链接（没有联盟合作的产品删掉 `affiliateUrl` 字段即可，按钮会自动去掉 `sponsored` 属性并显示为普通直达链接）。同时检查 `src/site.config.ts` 的 `affiliateHosts`、`disclosure.banner`、`disclosure.shortNote` 以及 `src/content/legal/terms.md` 第 2 节，确保符合你所在国家/地区及联盟平台的商业披露规定。
- **结构化数据与评分合规：** 本模板在 `src/lib/schema.ts` 中只输出客观的 `Dataset`、`ItemList`、`TechArticle` 和 `FAQPage`，**故意不输出伪造用户星级的 `aggregateRating`**。除非你有真实、可核验的用户评价系统，否则不要自行添加 `aggregateRating`，以免触发搜索引擎人工处罚。
- **测试硬件与方法论说明：** `src/site.config.ts` 的 `harness`（周期编号 `Cycle 2026-W51`、64 核服务器、Gen5 NVMe、50 次重复运行、仓库地址 `code.example.org`）、`src/pages/index.astro` 的首屏统计块（`2.4ms Best p99`）与四步测试流程、`src/pages/methodology.astro` 的硬件配置表与命令行示例、`scripts/make-og.mjs` 右侧示例坐标与数值，全部改成你的真实测试环境与指标，改完运行 `npm run og`。
- **深度报告与作者团队：** `src/content/reports/*.md` 四篇实验报告中的测试结论与账单对比表、`src/content/team/*.json` 四位虚构工程师简介，以及 `src/pages/about.astro` 里的建站里程碑文案。
- **商业合作流量数据、价格与收款链接：** `src/pages/advertise.astro` 顶部的读者规模数字（`62,400 Monthly Systems Readers`、`14,800 RSS & Telemetry Subscribers`）是演示数据，上线前换成真实统计或删掉该统计块；`src/content/plans/*.json` 的三档价格（`$79`、`$390`、`$650`）与交付承诺按实际修改，并在 `src/site.config.ts` 的 `payments.links` 填入收款平台结账链接。
- **常见问题承诺：** `src/content/faq.json` 中的 14 天退款承诺、48 小时厂商复核窗口等问答会输出为 `FAQPage` 结构化数据，请按你的实际政策修改。
- **公司主体、联系方式与法律管辖地：** `src/site.config.ts` 的 `company`（`Scalebench Research Inc.`、加拿大温哥华地址、成立年份）、`email` 与 `emails`、`social` 外链；`src/pages/contact.astro` 的“两个工作日内回复”承诺；`src/content/legal/` 三份法律文档中的数据保留期（24 个月）、退款期（14 天）和适用法律（加拿大不列颠哥伦比亚省），务必按你的真实主体与所在地法律改写。

## 怎么上线

先在 `src/site.config.ts` 把 `url` 从 `https://example.com` 改成你的正式域名，再发到 Cloudflare Workers 静态资源托管（`wrangler.jsonc` 已配好）：

1. 在本地终端运行 `npx wrangler login` 登录；若在无浏览器服务器部署，前往 Cloudflare 后台 **Account API tokens → Create Token**，使用 **Edit Cloudflare Workers** 模板创建令牌并复制 Account ID，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进代码仓库）。
2. 把 `wrangler.jsonc` 中的 `"name": "benchmark-site"` 改成你的英文小写连字符站名。
3. 依次运行构建、全站自检与发布：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会自动检查所有页面的标题、描述长度、`<h1>` 唯一性、站内死链、外链新窗口属性、外部静态资源和必备法律页，显示 `全部通过` 后再上线。绑定自定义域名可在 `wrangler.jsonc` 添加 `"routes": [{ "pattern": "你的正式域名", "custom_domain": true }]` 后重新 `npm run deploy`，或在 Cloudflare Worker 后台 Settings 中添加 Custom Domain。

如果你交给 AI 助手帮你改站和部署，直接让它阅读本目录的 `AGENTS.md`。
