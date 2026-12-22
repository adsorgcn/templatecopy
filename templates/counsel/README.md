# counsel：律师事务所、会计税务所与管理咨询合伙人模板

## 这是什么站

一套装订法律卷宗与深青内庭风格（Bound Legal Brief Folio）的律师事务所、跨境财税顾问与管理咨询合伙人官网。示例品牌叫 **Alder & Vance**（`Alder & Vance LLP`，虚构的伦敦与多伦多 14 人商业法律、国际税务与商事争议合伙人事务所，口号 *“Cross-border corporate, tax and dispute counsel without theatre”*）。

整站摒弃了传统律所与咨询公司空洞的写字楼图库和模糊的“欢迎垂询”，把高客单价专业服务最核心的**利益冲突审查（Conflict Check）**与**固定/封顶阶段报价（Fixed & Capped Stage Fees）**做成了访客首屏即可上手试算的卷宗工具：

1. **交互式案情分诊与固定费用卷宗（Interactive Matter Triage & Fixed-Fee Scope Dossier）**：同时嵌在首页首屏和预约咨询页（`/consult/`）。潜在客户点选**业务领域**（公司并购 `Corporate & M&A`、跨境税务架构 `Cross-Border Tax & Structuring`、技术与知识产权许可 `Technology & IP Licensing`、商事争议与仲裁 `Commercial Disputes`）、**司法管辖范围**（单一境内 / 双边跨国 / 多实体集团）与**时间紧急度**（常规申报 / 14 天内董事会截止），右侧的**初步委任备忘录（Preliminary Engagement Memorandum）**会实时更新：
   - 精确引用对应的业务组卷号，并点名负责审阅的主办合伙人及执业地（读取 `src/content/partners/`）；
   - 列出**利益冲突筛查与立项审阅所需的 4 份核心文件清单**；
   - 透明展示 **Phase I 书面诊断备忘录固定价、Phase II 封顶执行预算区间与可选常年顾问月费上限**（如 `Phase I Memorandum: $3,200 fixed · Phase II Execution: $6,800–$9,500 capped`），附带严谨的“未建立律师-客户/会计师-客户关系”免责声明，并把所选参数一键带入 `/consult/?area=...&scope=...&urgency=...` 自动填好利益冲突申报草稿。
2. **全套合伙人专业站页面**：首页、六大业务领域总览与详情页（`/practices/` 与 `/practices/[slug]/`）、六位合伙人履历与执业资格档案（`/partners/` 与 `/partners/[slug]/`，带几何篆刻徽章 `PartnerSeal.astro`）、按业务领域筛选的匿名代表性结案实绩（`/results/`，带行业合规免责声明）、透明收费标准与方案对比表（`/fees/`）、利益冲突审查与付费咨询预约台（`/consult/`）、客户简报专栏（`/briefings/`、详情页与 `/briefings/rss.xml`）、关于事务所（`/about/`）、常规联络台（`/contact/`）、隐私与立项保密政策（`/privacy/`）、使用条款与法律税务不依赖声明（`/terms/`）、客户信托账户与退费政策（`/refund/`）以及 404 页。

全站图形（6 种跨境架构与程序示意图 `BriefDiagram.astro`、6 种合伙人几何纹章 `PartnerSeal.astro`、分享图 `public/og.png`）均为本地生成式 SVG 矢量图；字体通过 Fontsource 本地自托管，零外部 CDN 请求。示例文案为英文，适合跨境法律、海外财税合规、离岸架构、知识产权代理或高端管理咨询机构使用，也可直接替换为中文内容。

## 适合拿来赚什么钱

- **卖固定总价的 Phase I 书面诊断备忘录与封顶阶段专项（Fixed-Fee Filings & Capped Mandates）**：用公开透明的第一阶段意见书定价（如合同红线审查、跨境税务架构意见书、仲裁胜算评估）降低企业客户首次委托门槛，再用封顶预算转化高客单价并购、税务申报与争议执行。
- **收付费合伙人咨询费与常年法务/财税顾问月费（Paid Partner Consultations & Monthly Retainers）**：`/fees/` 和页尾行动区的按钮直接读取 `src/site.config.ts` 里的 `payments.links`（在线收款链接）与 `bookingUrl`（付费日历预约链接）；填上就能直接收取 60 分钟合伙人咨询费、阶段定金或常年顾问费，留空时自动退回到 `/consult/?matter=...` 立项表单。
- **高价值专业简报获客与可选谷歌广告（AdSense）**：`/briefings/` 发布的深度法规与税务备忘录自带结构化数据与 RSS 订阅；在 `src/site.config.ts` 填入 `ads.adsenseClient` 后，简报正文底部自动启用广告位并生成 `/ads.txt`（默认留空时全站不输出一行广告脚本）。

## 本地看效果

安装 Node.js 22.23.4 或更新版本后，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（通常为 `http://localhost:4321`）。修改配置或 `src/content/` 下的文件后页面自动热更新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：事务所名称、口号、默认简介、正式域名、收件邮箱、分案台邮箱（`emails`）、法定主体名称与办公地址（`company`）、行业监管声明（`regulatoryNote`）、档期提示（`docket`）、导航、页脚、付费预约链接（`bookingUrl`）、各档套餐收款链接（`payments.links`）、表单接收后端（`formEndpoint`）和广告账号（`ads`）集中在此。**先改这个文件。** 当 `url` 仍为 `https://example.com` 时，全站自动 `noindex` 且 `robots.txt` 禁止抓取；改成正式域名后自动放开收录。
- `src/content/`：所有业务内容，一条内容一个独立文件：
  - `src/content/triage.json`：首页与 `/consult/` 交互式分诊器的 4 个业务方向、基准阶段费用、所需 4 份立项文件清单、3 档管辖系数与 2 档加急系数。
  - `src/content/practices/*.md`：六大业务领域（含卷号、阶段收费表、交付物清单、主办与协办合伙人、示意图类型及正文）。
  - `src/content/partners/*.md`：合伙人档案（含执业地、执业年限、执业资格列表、工作语言、教育背景、直通邮箱、几何印章样式及履历正文）。
  - `src/content/results/*.json`：匿名代表性案例与量化结果（含案号、客户行业画像、管辖地、初始处境、处理结果、3 项关键指标与费用结构）。
  - `src/content/fees/*.json`：`/fees/` 三档收费方案（`id` 对应 `site.config.ts` 里 `payments.links` 的键名）；`src/content/compare.json` 为方案治理对比表；`src/content/faq.json` 为常见问题。
  - `src/content/briefings/*.md`：客户简报与法规备忘录；`src/content/legal/*.md`：隐私保密、使用条款与法律税务不依赖声明、信托与退费政策（支持 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换）。
- `public/favicon.svg` 与 `src/components/Mark.astro`：站点图标与左上角事务所徽标。改完 `site.config.ts` 的站名和口号后运行 `npm run og`，会使用本地字体轮廓重新生成分享图 `public/og.png`。
- `src/styles/global.css`：顶部 `@theme` 定义了档案棉纸色、内庭深青墨色、古铜色、朱砂印泥色及三套本地字体，设计规范详见 `DESIGN.md`。

## 怎么加一条内容

复制对应目录下的现有文件，修改文件名（文件名即网址 slug）与顶部字段即可：

- 新业务领域：`src/content/practices/你的业务名.md` → `/practices/你的业务名/`，`diagram` 可选 `holding-tree`、`treaty-conduit`、`ip-ring`、`dispute-timeline`、`governance-matrix`、`compliance-ledger` 六种矢量架构图之一。
- 新合伙人：`src/content/partners/姓名拼音或英文.md` → `/partners/姓名拼音或英文/`，`seal` 可选 `octagram`、`astrolabe`、`lattice`、`scales`、`chevron`、`ledger` 六种几何印章之一。
- 新客户简报：`src/content/briefings/简报标题.md` → `/briefings/简报标题/`，`author` 填 `src/content/partners/` 下已有合伙人的文件名。

如果字段漏填或引用了不存在的合伙人/业务 slug，`npm run build` 会直接指出具体文件名与字段名。

## 上线前必换

**严肃合规提醒：** 法律、税务、会计审计与管理咨询属于受行业协会与各国法规严格监管的专业服务。模板中的 **Alder & Vance LLP** 以及所有合伙人姓名、执业资格、伦敦与多伦多地址、匿名案例金额、节税数据、收费金额与法律条款，100% 是为了演示编造的虚构示例。**上线前必须逐项核实并替换为你真实的执业信息，严禁携带任何虚构合伙人资格、虚构案例业绩或不实的监管声明上线：**

- **律所/会计所执业资质与律师广告合规声明（Attorney / CPA Advertising Disclaimers）**：
  - `src/site.config.ts` 中的 `company.legalName`（`Alder & Vance LLP`）、伦敦与多伦多双城办公地址、`founded: 2014`、`partnersCount: 14`，特别是 `company.regulatoryNote`（当前明确写有模板演示提示）。上线前必须替换为你所在司法管辖区律师协会（Bar / Law Society）、注册会计师协会（CPA / Chartered Accountants）或工商监管机构要求的真实执业证号、主管机关披露语及法定“律师广告声明（Attorney Advertising）”。
  - `src/pages/index.astro` 首屏下方的四格事务所实绩（`14` 位合伙人、`$2.4B+` 跨境交易额、`94%` 封顶收费占比、`24 hrs` 冲突审查时效）与 `src/pages/about.astro` 里的统计数据、创立故事及四大执业准则，必须按你的真实团队规模如实改写（个人执业律师或独立税务师请改为单人工作室真实情况）。
- **合伙人身份、执业证照与学历履历**：
  - `src/content/partners/*.md` 下的六位虚构合伙人（`Eleanor Vance`、`Julian Alder`、`Priya Sundaram`、`Marcus Thorne`、`Claire Beaumont`、`Henrik Lindqvist`）及其执业年份、法院/会计师资格、语种和经办业绩必须全部替换为你团队真实持牌人员的履历；无持牌资格的业务领域切勿在站内宣称具备法定代理或法定审计权。
- **匿名代表性案例与过往业绩免责声明**：
  - `src/content/results/*.json` 中的六个虚构代表性案件（`$68.0M` 传感器子公司剥离、`20% → 5%` 股息预提税核减、`$16.2M` 对赌仲裁和解、`64d → 19d` 企业软件法务周期压缩、`34` 名高管跨境股权激励、`$45.0M` 多准则财务报表转换），必须替换为你真实经办且符合客户保密义务及当地行业协会广告规范的案例，或删除尚未具备的业务案例。请同时保留并核对 `/results/` 与首页结果区底部的“过往结果不构成对未来案件结果的保证”合规提示。
- **收费标准、分诊器报价、客户信托账户与退费规则**：
  - `src/content/triage.json`、`src/content/practices/*.md`、`src/content/fees/*.json`、`src/content/compare.json` 及 `src/pages/fees.astro` 里的所有示例报价（如 `$3,200` Phase I 意见书、`$6,800–$9,500` 阶段封顶、`$5,200/月` 常年顾问、`$650` 60 分钟合伙人咨询及“30 天内推进二期抵扣 50%”等规则），会同步展示在页面与 `Service` 结构化数据中，务必改成你真实执行的收费标准与币种（`site.payments.currency` / `symbol`）。
  - `src/content/faq.json` 中的六条问答会输出为 `FAQPage` 结构化数据，必须与你的正式《委托代理合同 / 业务约定书》条款一致。
  - `src/site.config.ts` 里的 `payments.links` 与 `bookingUrl` 默认留空；接入在线收款或预约前，请确认符合你所在辖区关于律师/会计师预收款进入客户信托账户（Client Trust / IOLTA Account）的财务监管规定。
- **客户简报、法律与税务不依赖声明（Non-Reliance Notice）**：
  - `src/content/briefings/*.md` 四篇英文法规与实务备忘录需替换为你自己撰写的专业文章。
  - `src/content/legal/` 下的 `privacy.md`、`terms.md`（含核心的 **Legal & Tax Non-Reliance Notice** 及未签署正式委托书前不构成执业委托关系声明）与 `refund.md`（冲突未通过 100% 退费、客户信托账户结算规则）仅为结构范本，上线前必须根据你执业辖区的法律与执业纪律修订，并删掉 `terms.md` 第 3 节括号内的模板演示说明。
- **邮箱、外部目录链接与 OG 分享图**：
  - `src/site.config.ts` 中的 `email`、`emails` 和 `social`（目前为 `*.example.org` 占位链接）改成真实工作邮箱和机构主页（没有的直接删掉）。
  - 检查 `scripts/make-og.mjs` 右侧面板上的示例金额（`$3,200`、`$6,800 – $9,500`、`94%`）与底部城市信息（`LONDON · TORONTO // 14-PARTNER CHAMBERS`），按实际改完后运行 `npm run og` 更新 `public/og.png`。

## 怎么上线

先把 `src/site.config.ts` 中的 `url` 改成正式域名（如 `https://yourdomain.com`，末尾不带斜杠），然后部署到 Cloudflare Workers 静态资源（`wrangler.jsonc` 已配好）：

1. 登录 Cloudflare：在本机终端运行 `npx wrangler login` 完成网页授权；若在无浏览器的远程服务器环境，前往 Cloudflare 后台 **Account API tokens** 页面点击 **Create Token**，选用 **Edit Cloudflare Workers** 模板创建令牌并复制 Account ID，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（严禁把密钥写进代码仓库）。
2. 把 `wrangler.jsonc` 中的 `"name": "counsel-site"` 改为你的英文小写站点名（单词以连字符连接）。
3. 依次运行分享图生成、构建、全站自检与发布：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会自动核验全部静态页面的标题、描述长度、唯一 `<h1>`、站内链接有效性、外链新窗口安全属性、零第三方静态资源加载以及必备政策页，输出 `全部通过` 后即可安全上线。

绑定正式域名：当域名已在同一 Cloudflare 账号下时，可在 `wrangler.jsonc` 中添加 `"routes": [{ "pattern": "你的正式域名", "custom_domain": true }]` 后再次运行 `npm run deploy`，或在 Cloudflare 后台对应 Worker 的 **Settings → Domains & Routes** 中直接绑定 Custom Domain。

若使用 AI 助手协助改站与上线，直接让它阅读本目录的 `AGENTS.md` 即可。
