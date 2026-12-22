::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-COMMONS]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:commons, kind:公益基金会、生态流域信托、开源公共品资助基金与社区协会官网, demo_brand:Watershed Trust, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 commons 模板，面向公益基金会、生态与河流保护信托、开源公共品资助基金（Public-Goods Grant Fund）及社区协会。示例品牌 Watershed Trust（Watershed Riparian & Open Water Trust）以及三条流域（Alderbrook Catchment、Kestrel Marsh、Northfork Weir）、理事人名、审计机构、账本流水和传感器站点全部为虚构演示内容，示例文字为英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么基金会、公益信托或开源资助网站，怎么改配置、怎么换项目与公开账本、怎么自检上线由你照本书执行。
  T:这类站的筹款与变现方式包括周期性月捐（Monthly Steward）、单笔捐赠（Single Contribution）、企业或机构年度冠名资助（Annual Patron），同时田野监测简报专栏支持可选的谷歌广告（AdSense）。
  T:所有站点级配置（机构名、网址、邮箱、法定注册号、地址、拨款拆分比例与折算单价、公告、导航、页脚、志愿者报名链接、收款链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的业务数据都在 src/content 下。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页与捐赠页的核心交互组件 ImpactSplitter.astro 直接读取 src/site.config.ts 的 allocation 比例与折算单价，按精确到美分（exact cent）实时拆分金额并驱动 SVG 进度条变形，未填外部收款链接时自动通过 URL 参数跳转到 /contact/ 预填认捐单。
  T:所有图形（WatershedMapSvg.astro 的四幅水文支流地图、活柳桩护岸剖面图、太阳能溶氧遥测浮标图与拨款锁定图板，Mark.astro 徽标，以及 scripts/make-og.mjs 生成的分享图）均为本地生成式矢量图形，零外部图片与 CDN 依赖。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的公益基金会、生态信托、开源资助基金或社区协会官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的信托注册号、理事人名、审计所名称、账本金额、流域地名或演示外链原样上线|scope:permanent}
::BOUNDARY{never:替用户编造未经核实的慈善免税资质、行政费率承诺、审计意见或项目成果数字|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund transparency 这几个核心信任与合规页面|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板自动加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，机构或基金会名称、一句话使命口号、核心资助方向与办公地址、正式域名、主联系邮箱；收款链接、志愿者外部报名链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到站内联系单或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删资助项目、田野简报、志愿者活动、捐赠档位、账本流水、历年费率、理事名录、FAQ 或政策条款都在 src/content 对应文件操作，字段严格照同目录已有文件和 src/content.config.ts 写|source:本书}
::RULE{real_only then 财务收支流水、管理费占比、免税抵扣说明、理事名单与利益冲突声明只写用户真实确认过的内容，宁少勿假|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，赞助或联盟域名在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/projects/*.md
  T:src/content/dispatches/*.md
  T:src/content/events.json
  T:src/content/tiers.json
  T:src/content/ledger.json
  T:src/content/ratios.json
  T:src/content/trustees.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/components/HomeHero.astro（首页首屏主标题、四格成果指标与流域图板）
  T:src/components/ImpactSplitter.astro（精确到美分的捐赠拆分与实物产出换算器）
  T:src/components/Mark.astro 和 public/favicon.svg（机构几何徽标）
  T:src/styles/global.css（顶部 @theme 纸张与河岸祖母绿配色变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=机构或基金会品牌简称，用在页眉、标题、法律页与结构化数据
  T:tagline=一句话使命口号，用在首页标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主联系邮箱，用在联系页、页脚、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.grants/volunteer/audit=联系页分部门邮箱（资助对接、志愿者报名、财务审计），留空即隐藏对应栏位
  T:organization.legalName/charterCode/address/founded/basins/dataLicense/hours=法定机构全称、注册章程编号、办公地址、成立年份、覆盖区域列表、开放数据协议与办公时间
  T:stewardStatus.cycle/note=页眉展示的当前财年账本周期与拨款比例摘要
  T:allocation.fieldPct/sensorPct/opsPct/unitCosts=驱动 ImpactSplitter.astro 的三项支出百分比与三项实物产出折算单价
  T:social[]=外部开放数据或社交主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/volunteer=页眉和首屏主副行动按钮文案与链接
  T:announcement.text/href=页眉上方最新资助批次或志愿者招募公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚机构简介与四列导航链接
  T:volunteerUrl=外部志愿者报名系统链接；留空时活动报名按钮自动跳到 /contact/?event=活动ID
  T:payments.currency/symbol=结算币种与货币符号
  T:payments.links.{steward-monthly,single-gift,patron-reach,patron-catchment}=各捐赠与冠名赞助档位的在线结账链接；留空时 BuyButton 与 ImpactSplitter 自动带参跳到 /contact/
  T:formEndpoint=联系与认捐表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告脚本、不生成 /ads.txt；填了才在田野简报文末渲染广告位并生成 /ads.txt
  T:ads.slots.dispatches=田野简报文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:projects 在 src/content/projects/*.md，示例 6 条，驱动首页、/projects/ 与 /projects/[slug]/，字段 code、title、summary、basin、category、status、targetUsd、fundedUsd、metricLabel、metricValue、sensorsDeployed、plate、reachTag、grantCycle、milestones[]{date,title,state,note}、order，正文为工程与监测方法论
  T:dispatches 在 src/content/dispatches/*.md，示例 4 条，驱动 /dispatches/、/dispatches/[slug]/ 与 /dispatches/rss.xml，字段 issueCode、title、description、date、updated?、author、authorRole、basin、tags[]、plate、readingMinutes、featured、draft
  T:events 在 src/content/events.json（file loader），示例 5 条，驱动首页与 /events/ 志愿者活动日历，字段 id、code、title、date、dayLabel、time、basin、kind、meetingPoint、spotsLeft、capacity、gearProvided、summary
  T:tiers 在 src/content/tiers.json（file loader），示例 4 条（steward-monthly、single-gift、patron-reach、patron-catchment），驱动 /donate/ 档位卡片与 BuyButton.astro，字段 id、code、name、cadence、amount、unit、blurb、physicalOutput、features[]、cta、featured
  T:ledger 在 src/content/ledger.json（file loader），示例 10 条，驱动 /transparency/ 年度公开收支流水总账，字段 id、entryCode、kind(income/disbursement)、date、basin、category、counterparty、amountUsd、memo
  T:ratios 在 src/content/ratios.json（file loader），示例 5 条，驱动 /transparency/ 近 5 年行政费用占比历史表，字段 id、fiscalYear、totalReceiptsUsd、directGrantsUsd、fieldPct、sensorPct、opsPct、willowMetres、buoysActive、auditNote
  T:trustees 在 src/content/trustees.json（file loader），示例 6 条，驱动 /transparency/ 与 /about/ 理事及利益冲突公示名录，字段 id、name、role、committee、term、compensation、specialty、conflictDeclaration
  T:faq 在 src/content/faq.json（file loader），示例 6 条，驱动折叠问答与 FAQPage 结构化数据，字段 id、question、answer、on[home/donate/transparency]
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{organization.legalName}}、{{organization.address}}、{{organization.charterCode}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22 或更新版本）。
  [STEP] 3 改 src/site.config.ts，填好机构名、口号、描述、正式域名、邮箱、法定注册信息、拨款拆分比例与收款链接；再检查 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的资助项目、田野简报、志愿者活动、捐赠档位、公开财务流水、历年费率表、理事名录、FAQ 和法律条款，字段结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构流域、虚构理事、演示账本数字或 example.org 链接残留。
  [STEP] 6 运行 npm run check、npm run build，再运行 npm run check:site，全部命令必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页、捐赠金额拆分器、公开账本页和联系表单，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/projects/、/donate/、/transparency/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 类型检查通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非公益基金会、开源资助或社区协会 then 建议用户改选仓库里更契合的模板，如 atelier 工作室顾问接单站、lumen SaaS 产品官网、quill 博客杂志、cohort 课程训练营、manual 文档站、shelf 实物电商独立站、tempo 运动健身场馆站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
