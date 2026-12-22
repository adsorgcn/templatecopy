::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-TIMBER]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:timber, kind:住宅装修改造施工、全屋木作橱柜定制、木结构扩建与庭院石作工坊站, demo_brand:Joinery & Stone, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 timber 模板，面向住宅装修改造承包商、建筑级木作与橱柜工坊、木结构阳光房扩建商与庭院石作景观团队。示例品牌 Joinery & Stone 以及所有项目住宅名、合作建筑师、业主姓名与证言、匠人履历、单价、电话和厂房地址均为虚构，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么装修或木作业务站，怎么改配置、怎么换案例与色板、怎么自检上线由你照本书执行。
  T:这类站的赚钱方式：承接高客单价定制厨房、整屋木作、木结构扩建与庭院景观施工合同，同时通过固定价格的上门激光实测包（Measured Survey）、建筑图纸深化审核与实体木石小样木盒收前置服务费；工艺手记专栏支持可选的谷歌广告（AdSense）。
  T:所有站点级信息（工坊名、口号、正式网址、邮箱、电话、覆盖区域、档期、导航、页脚、收款链接、预约链接、表单接口、广告 ID）都在 src/site.config.ts；可重复的业务内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页和报价页的装修改造预算器（RenovationEstimator.astro）读取 src/content/scopes.json 与 src/content/tiers.json，在 8 到 120 平方米间拆算木作主材费、现场施工与水电费及工期周数，并把参数传给 /contact/ 自动预填需求单；首页、报价页和项目详情页的拆旧与完工立面对比滑块（BeforeAfterElevation.astro）读取项目 frontmatter 与 JoineryElevationSvg.astro 的双层建筑矢量图。
  T:所有图形（JoineryElevationSvg.astro 的六种施工平立剖面图、MaterialSwatchSvg.astro 的八种木石灰泥黄铜矢量肌理、CraftsmanCrest.astro 的匠人工具纹章、scripts/make-og.mjs 生成的分享图）均为本地生成式矢量图形，不依赖任何第三方图片或外部资源。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的装修施工、定制木作或庭院景观品牌站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的住宅案例名、合作建筑师、实测数据、业主证言、匠人人名、电话或地址原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的完工案例、每平米单价承诺、工期周数或质保年限|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台和收款平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，品牌或工坊名、一句话主营定位、主接工程类型与服务城市、正式域名、联系邮箱与电话；在线收款链接、预约日历链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到联系询盘页或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删项目案例、材质色板、预算器系数、勘测套餐、施工阶段、文章或团队成员都在 src/content 对应文件操作，字段严格照已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 案例面积、工期、含水率指标、业主引言和合同付款比例只写用户真实拥有并确认过的内容；暂无公开业主案例时，用用户真实的车间样板或如实工艺说明代替，宁少勿假|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，联盟或合作商链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/projects/*.md
  T:src/content/materials.json
  T:src/content/scopes.json
  T:src/content/tiers.json
  T:src/content/packages/*.json
  T:src/content/stages.json
  T:src/content/faq.json
  T:src/content/journal/*.md
  T:src/content/team/*.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首页大标题与首屏下方四格工坊工艺参数）
  T:src/pages/about.astro（关于页厂房介绍与四条工坊准则）
  T:src/components/CtaBand.astro（页尾勘测与报价行动区文案）
  T:src/components/Mark.astro 和 public/favicon.svg（榫卯徽标）
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=工坊或承包商品牌名，用在页眉、标题、法律页与结构化数据
  T:tagline=一句话口号，用在首页标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主接单邮箱，用在联系页、页脚、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.enquiries/architects/legal=联系页右侧分栏专线邮箱，留空即隐藏对应栏位
  T:phone=工坊联系电话，用在页脚、联系页、结构化数据与 {{site.phone}}
  T:company.legalName/address/founded/regions/benchJoiners/warrantyYears=法定公司名、厂房地址、成立年份、服务覆盖区域、工匠人数与质保年限
  T:availability.season/slotsOpen/note=页眉与询盘表显示的当季可接施工档期提示
  T:social[]=外部主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/survey=页眉与行动区主副按钮文案与链接
  T:announcement.text/href=页眉上方档期通告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列目录链接
  T:bookingUrl=电话沟通或勘测预约日历链接；留空时自动跳到 /contact/?package=consultation
  T:payments.currency/symbol=报价币种与货币符号（默认 GBP 与 £，可改为 USD/$ 或 CNY/¥）
  T:payments.links.{survey,drawingReview,sampleBox}=报价页三项前置套餐的在线收款链接（由 BuyButton.astro 读取）；留空时自动退回到 /contact/?package=对应套餐ID
  T:formEndpoint=询盘表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在工艺手记文末渲染广告位并生成 /ads.txt
  T:ads.slots.journal=工艺手记文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:projects 在 src/content/projects/*.md，示例 6 条，字段 title、property、location、architect、category(Kitchen & Pantry/Timber Extension/Whole-Floor Joinery/Courtyard & Landscape)、summary、areaSqm、buildWeeks、benchWeeks、siteWeeks、timberSpecies、stoneOrigin、finishSpec、guideBudget、year、date、featured、order、drawingNo、drawingVariant(6 种施工图之一)、scope[]{trade,specification,dimension}、scrubber{stripoutTitle,stripoutNotes[],finishedTitle,finishedNotes[]}、metrics[3]{label,stripout,completed}、quote{text,author,role}、正文=工程复盘
  T:materials 在 src/content/materials.json（file loader），示例 8 条，驱动 /craft/ 与首页材质色板，字段 id、code(SW-01..SW-08)、name、category(Timber/Stone/Plaster/Hardware)、origin、moistureOrDensity、finish、maintenance、applications[]、pattern(8 种矢量肌理之一)、tierLabel、featured
  T:scopes 在 src/content/scopes.json（file loader），示例 4 条，驱动首页与 /estimator/ 预算器的工程类型，字段 id、code、label、summary、defaultArea、minRecommendedArea、maxRecommendedArea、millworkPerSqm、labourMepPerSqm、baseSetupFee、baseWeeks、sqmPerWeek、benchSharePct、surveyFee、drawingVariant、inclusions[]
  T:tiers 在 src/content/tiers.json（file loader），示例 3 条，驱动预算器的三档材质色板倍率，字段 id、code、label、shortLabel、multiplier、leadWeeksDelta、timberSpec、surfaceSpec、hardwareSpec、pattern、defaultSelected
  T:packages 在 src/content/packages/*.json，示例 3 条，驱动 /estimator/#survey-package 的付费前置服务包（id 对应 site.payments.links 的键），字段 id、code、name、summary、price、turnaround、creditNote、deliverables[]、ctaLabel、featured、order
  T:stages 在 src/content/stages.json（file loader），示例 5 条，驱动 /process/ 与首页的五阶段施工合同日程，字段 code、stageNumber(1..5)、title、weeksWindow、paymentMilestone、summary、deliverables[]、signOffGate
  T:faq 在 src/content/faq.json（file loader），示例 8 条，驱动折叠问答与 FAQPage 结构化数据，字段 question、answer、on[home/process/estimator]
  T:journal 在 src/content/journal/*.md，示例 4 条，字段 title、description、date、updated?、author(引用 team)、tags[]、drawingVariant、drawingNo、featured、draft
  T:team 在 src/content/team/*.json，示例 5 条，字段 name、role、benchOrSite(Stroudwater Bench/Site & Masonry)、specialty、yearsAtBench、crest(dovetail/mortise/plumb/dividers/mallet)、bio、order
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{site.phone}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更新）。
  [STEP] 3 改 src/site.config.ts，填好品牌名、口号、描述、正式域名、邮箱、电话、公司与档期信息、币种与收款链接；再检查 scripts/make-og.mjs 底部文字并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的完工项目、8 块材质色板、预算器单价与倍率、前置勘测套餐、五阶段合同里程碑、FAQ、团队匠人、工艺手记和法律条款，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构住宅案例、假数据或假业主评价残留。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页、项目集、材质页、预算器、流程页与联系询盘页，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一个项目详情页、/estimator/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非装修施工、木作定制或庭院工程站 then 建议用户改选仓库里更契合的模板，如 atelier 设计技术工作室、forge 工业制造外贸、shelf 实物电商独立站、lumen SaaS 产品官网、quill 博客杂志、manual 文档站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
