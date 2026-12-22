::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-ATELIER]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:atelier, kind:设计开发工作室、外包机构与独立顾问接单站, demo_brand:Plumbline, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 atelier 模板，面向设计开发工作室、技术外包机构与独立顾问接单。示例品牌 Plumbline 以及所有人名、客户案例、业绩数字、证言和地址均为虚构，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么业务站，怎么改配置、怎么换内容、怎么自检上线由你照本书执行。
  T:这类站的赚钱方式：接固定范围项目（Fixed-Scope Sprint）、包月驻场顾问（Retainer）、卖标准化诊断（Productized Audit）与付费预约咨询；同时专栏文章支持可选的谷歌广告（AdSense）。
  T:所有站点级信息（站名、网址、邮箱、档期、导航、页脚、预约链接、收款链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的业务内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页首屏和案例详情页的红线对照放大镜（Redline Loupe）直接读取 src/content/work/*.md 的 frontmatter（plate、stats、redline）；首页和价格页的工期报价游标尺（Scope Caliper）读取 src/content/scopes.json，并把勾选结果通过 URL 参数传给 /contact/ 自动预填需求草稿。
  T:所有图形（DraftPlate.astro 的六种建筑示意图、MonogramPlate.astro 的成员几何纹章、scripts/make-og.mjs 生成的分享图）均为本地生成式矢量图形，不依赖任何图库照片或外部资源。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的工作室或顾问接单站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的客户名、业绩增幅、耗时数据、证言、团队人名或地址原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的客户案例、价格承诺、质保期限或团队人数|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台和收款平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，工作室或品牌名、一句话定位、主接业务与服务领域、正式域名、联系邮箱；收款链接、预约日历链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到联系询盘页或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删案例、服务、套餐、文章或成员都在 src/content 对应目录操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 案例数字、客户引言和服务承诺只写用户真实拥有并确认过的内容；暂无公开客户案例时，用用户真实的自研样板或如实服务说明代替，宁少勿假|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，联盟或赞助链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/work/*.md
  T:src/content/services/*.md
  T:src/content/scopes.json
  T:src/content/plans/*.json
  T:src/content/compare.json
  T:src/content/faq.json
  T:src/content/journal/*.md
  T:src/content/team/*.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首页大标题、四格工作室统计与前 90 天合作节奏文案）
  T:src/pages/about.astro（关于页四条工作室准则与统计格）
  T:src/components/CtaBand.astro（页尾行动区标题与诊断按钮文案）
  T:src/components/Mark.astro 和 public/favicon.svg（工作室徽标）
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=工作室或顾问品牌名，用在页眉、标题、法律页与结构化数据
  T:tagline=一句话口号，用在首页标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主接单邮箱，用在联系页、页脚、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.newBusiness/press/legal=联系页右侧分栏邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/studios/teamSize=法定公司名、地址、成立年份、工作室城市时区与人数
  T:availability.quarter/slotsOpen/note=页眉与询盘表显示的当前季度可接单档期提示
  T:social[]=外部主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/audit=页眉和行动区主副按钮文案与链接
  T:announcement.text/href=页眉上方档期公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列导航链接
  T:bookingUrl=付费咨询或日历预约链接；留空时自动跳到 /contact/?scope=discovery-call
  T:payments.currency/symbol=报价币种与货币符号
  T:payments.links.{audit,sprint,retainer}=价格页各方案收款链接；留空时自动跳到 /contact/?scope=对应方案ID
  T:formEndpoint=询盘表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在专栏文末渲染广告位并生成 /ads.txt
  T:ads.slots.journal=专栏文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:work 在 src/content/work/*.md，示例 4 条，字段 client、title、summary、industry、category(Product Engineering/Design Systems/Conversion & Speed/Brand & Web)、deliverables[]、services(引用 services[])、timeline、year、date、featured、order、plate(6 种矢量图板之一)、stats[3]{label,value,before,after}、redline{drawingNo,bottleneckTitle,bottleneckNotes[],shippedTitle,shippedNotes[]}、quote{text,author,role}、正文=案例复盘
  T:services 在 src/content/services/*.md，示例 4 条，字段 code、title、tagline、summary、plate、feeBand、duration、deliverables[]、cadence[]{week,phase,output}、order、正文=服务方法论
  T:scopes 在 src/content/scopes.json（file loader），示例 4 条，驱动首页与价格页的工期报价游标尺，字段 id、code、label、summary、weeks、feeMin、feeMax、retainerMonthly、defaultChecked、weeklyOutputs[]
  T:plans 在 src/content/plans/*.json，示例 3 条，字段 id(对应 site.payments.links 的键)、code、name、blurb、price(数字或 null)、unit、turnaround、deliverables[]、cta、featured、order
  T:compare 在 src/content/compare.json（file loader），示例 9 条，驱动价格页对比表，字段 group、feature、values{audit,sprint,retainer}
  T:faq 在 src/content/faq.json（file loader），示例 6 条，驱动折叠问答与 FAQPage 结构化数据，字段 question、answer、on[home/pricing]
  T:journal 在 src/content/journal/*.md，示例 4 条，字段 title、description、date、updated?、author(引用 team)、tags[]、plate、drawingNo、featured、draft
  T:team 在 src/content/team/*.json，示例 6 条，字段 name、role、studio(Zurich/Montreal)、discipline、yearsActive、geometry(compass/grid/vernier/plumb/isometric/elevation)、bio、order
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更新）。
  [STEP] 3 改 src/site.config.ts，填好站名、口号、描述、正式域名、邮箱、公司与档期信息、收款或预约链接；再检查 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的案例、服务、报价游标尺模块、套餐、FAQ、团队成员、专栏文章和法律条款，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构客户、假数字或假证言残留。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户看首页、案例页、价格游标尺和联系询盘页，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一个案例页、/pricing/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非工作室或顾问接单站 then 建议用户改选仓库里更契合的模板，如 radar 导航站、lumen SaaS 产品官网、quill 博客杂志、cohort 课程训练营、manual 文档站、shelf 实物电商独立站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
