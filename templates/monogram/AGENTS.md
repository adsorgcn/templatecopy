::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-MONOGRAM]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:monogram, kind:独立系统设计师、首席工程师与兼职产品顾问个人主页及长文笔记站, demo_brand:Henrik Lind, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 monogram 模板，面向独立系统设计师、首席或资深工程师（Principal / Staff）、兼职产品技术顾问（Fractional Advisor）、个人在线履历（Living CV）与技术专栏作者。示例人物 Henrik Lind、公司 Henrik Lind Advisory AB 以及全部过往客户系统、履历与报价均为虚构，示例正文为英文。
  T:读这本书的是用户自己的 AI。用户只说要做谁的个人主页或顾问接单站，怎么改配置、怎么换案例与履历、怎么自检上线由你照本书执行。
  T:这类站的变现方式：出售固定范围的顾问服务（如 90 分钟架构评审、2 周设计系统审计、每周 1 天的兼职首席顾问席位）；同时长文笔记页支持可选的谷歌广告（AdSense）。
  T:所有个人与站点级配置（姓名、徽标缩写、定位、网址、邮箱、所在城市与 UTC 时区偏移、档期状态、三种顾问服务报价与交付物、收款链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的案例、文章、履历、近况、问答和法律条款都在 src/content 下。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:页眉与文章边栏内置 Light / Warm / Dark 三态阅读纸张切换器（PaperModeSwitch.astro），首屏同步读取 localStorage 零闪烁恢复；首页与 /advisory/ 的顾问档期及时区重叠计算器（AdvisorySlotCalc.astro）自动读取 src/site.config.ts 的时区偏移与 payments.links，收款链接留空时自动带参数跳到 /contact/ 预填咨询单。
  T:所有图形（SystemDiagramSvg.astro 的五种架构几何矢量图板、Mark.astro 徽标、scripts/make-og.mjs 生成的分享图）均为本地生成式矢量图形，继承 CSS 纸张变量随三态主题自动变色，不依赖任何外部图库或 CDN。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的个人主页、在线履历与顾问接单站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的 Henrik Lind 姓名、公司地址、演示客户案例、虚构履历或退费条款原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有的任职经历、学历头衔、客户量化指标、档期承诺或退款政策|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台与线上收款审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，个人或工作室名称、一句话专业定位、所在城市与工作时区及主推顾问服务、正式域名、联系邮箱；在线收款链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到站内咨询单或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删代表作案例、长文笔记、职业履历、近况条目、FAQ 或法律条款都在 src/content 对应文件操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 项目成果数据、过往雇主或客户、教育经历与顾问交付承诺只写用户真实确认过的内容，没有的板块或头衔如实删改，宁少勿假|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，联盟或赞助链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/work/*.md
  T:src/content/notes/*.md
  T:src/content/cv.json
  T:src/content/now.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/components/HomeDossierHero.astro（首页首屏主标题、三项核心指标与右侧架构图板）
  T:src/pages/about.astro（关于页个人执业背景与四条工作准则）
  T:src/pages/cv.astro（在线履历页技能矩阵与一键打印导出 PDF 视图）
  T:src/components/Mark.astro 和 public/favicon.svg（个人单字或双字母几何徽标）
  T:src/styles/global.css（顶部三态阅读纸张颜色变量与打印样式表）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=个人或工作室品牌名，用在页眉、标题、法律页与结构化数据
  T:tagline=一句话专业定位，用在首页标题、页脚、llms.txt 和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主联系邮箱，用在联系页、页脚、履历页、政策正文 {{site.email}} 和咨询单 mailto 回退
  T:emails.advisory/editorial/legal=联系页左侧分栏邮箱，留空即隐藏对应栏位
  T:principal.name/monogram/title/location/timezoneLabel/utcOffset/localWorkStart/localWorkEnd/indexSpan/experienceYears=个人头衔、所在城市、UTC 时区偏移（整数，如东八区填 8）、每日工作起止小时、作品年份跨度与从业年限
  T:company.legalName/registration/address/founded=签约主体法定名称、注册编号、办公地址与成立年份
  T:availability.badge/quarter/nextAuditDate/note=页眉、页脚与顾问页展示的当前季度档期状态圆点徽章与说明
  T:announcement.text/href=页眉顶部档期公告条，text 留空即隐藏
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary=页眉和首屏主副行动按钮文案与链接
  T:social[]=外部社交与代码托管主页链接（label、href），自动新窗口打开
  T:footer.blurb/colophon/columns[]=页脚简介、版记说明与分栏导航链接
  T:advisoryFormats[]=三种顾问合作方案配置（id、code、name、shortLabel、priceLabel、priceAmount、cadence、turnaround、syncRequirement、nextSlot、summary、idealFor、deliverables[]、featured），同时驱动 /advisory/ 卡片与时区重叠计算器
  T:payments.currency/symbol=结算币种与货币符号
  T:payments.links.{critique-90,audit-2w,fractional-1d}=各顾问方案在线结账链接；留空时 BuyButton 与计算器按钮自动跳到 /contact/?format=方案ID
  T:formEndpoint=咨询表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在笔记文末渲染广告位并生成 /ads.txt
  T:ads.slots.notes=笔记文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:work 在 src/content/work/*.md，示例 5 条，字段 code、year、yearSort、clientSystem、title、summary、sector、role、duration、outcomeMetric、outcomeDetail、diagram(token-cascade/state-machine/timetable-grid/camera-dial/edi-pipeline)、deliverables[]、stack[]、metrics[]{label,value,context}、externalSpecUrl?、featured、order，正文=项目背景与架构决策
  T:notes 在 src/content/notes/*.md，示例 5 条，驱动 /notes/ 与 /notes/rss.xml，字段 code、title、subtitle、description、date、updated?、readingMin、category、tags[]、diagram、featured、draft，正文=长文技术随笔
  T:cv 在 src/content/cv.json（file loader），示例 8 条，驱动 /cv/ 履历档案与打印版，字段 id、section(experience/advisory/writing/education)、period、org、role、location、summary、highlights[]、metric?、order
  T:now 在 src/content/now.json（file loader），示例 7 条，驱动 /now/ 动态账本，字段 id、code、category(Studio Focus/Q2 Availability Ledger/Reading & Research/Bench & Tooling)、title、status、detail、meta、order
  T:faq 在 src/content/faq.json（file loader），示例 6 条，驱动折叠问答与 FAQPage 结构化数据，字段 id、question、answer、on[home/advisory]
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22 或更新版本）。
  [STEP] 3 改 src/site.config.ts，填好姓名、专业定位、描述、正式域名、邮箱、所在城市与 UTC 时区偏移、三种顾问方案报价与收款链接；再运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的代表作案例、长文笔记、cv.json 职业履历、now.json 近况、faq.json 问答和 legal 法律条款，结构照 MODULE{CONTENT}；同步更新 src/pages/about.astro 的个人背景与 src/components/Mark.astro 徽标缩写。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何 Henrik Lind 虚构身份、演示案例或示例地址残留。
  [STEP] 6 运行 npm run check、npm run build，再运行 npm run check:site，三个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页、Light/Warm/Dark 三态纸张切换、UTC 时区重叠计算器、/cv/ 打印视图和咨询单，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/work/、/notes/、/advisory/、/cv/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非个人主页或独立顾问笔记站 then 建议用户改选仓库里更契合的模板，如 atelier 多人设计开发工作室官网、lumen SaaS 产品官网、quill 多作者杂志博客、cohort 课程训练营、manual 产品文档站、shelf 实物电商独立站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
