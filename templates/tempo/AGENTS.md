::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-TEMPO]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:tempo, kind:力量健身房、普拉提核心床工作室与小班体能训练馆官网, demo_brand:Iron & Cadence, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 tempo 模板，面向力量训练健身房、普拉提核心床（Reformer）工作室、体能训练俱乐部与小班私教场馆。示例品牌 Iron & Cadence 以及所有教练姓名、学历资质、排课余位、场馆地址和定价均为虚构，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么场馆或工作室网站，怎么改配置、怎么换课表与会员卡、怎么自检上线由你照本书执行。
  T:这类站的赚钱方式：卖周期会员卡（月卡或 4 周自动续费卡）、次卡（如 10 次卡）、付费首节体验课（Intro Trial）；同时运动科学专栏支持可选的谷歌广告（AdSense）。
  T:所有场馆级配置（馆名、网址、邮箱、营业时间、训练分区、公告、导航、页脚、排课预约链接、收款链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的业务内容都在 src/content 下。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页、课表页和会员卡页的核心交互组件 ScheduleAndPassCalc.astro 直接读取 src/content/sessions.json（7 天团课排期与剩余名额）和 src/content/tiers/*.json（会员卡与次卡价格），并把所选场次或卡种通过 URL 参数传给 /contact/ 自动预填预约单。
  T:所有图形（StudioPlate.astro 的六种器材与场地平面矢量图、CoachEmblem.astro 的教练几何徽章、scripts/make-og.mjs 生成的分享图）均为本地生成式矢量图形，不依赖任何图库照片或外部资源。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的健身房、普拉提工作室或体能训练馆官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的场馆地址、教练人名与证书、器材台数、排课时间或免责条款原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有的康复资质、教练头衔、场地面积、冷水池桑拿设施或退款承诺|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台与线上收款审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，场馆或工作室名称、一句话定位、主营课程与场馆地址营业时间、正式域名、联系邮箱；会员卡收款链接、外部排课预约链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到站内预约单或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删课程、教练、课表场次、会员卡、文章或政策都在 src/content 对应文件操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 教练资历、师生配比、器材清单和会员退费冻结规则只写用户真实确认过的内容，没有的设施和训练分区如实删改，宁少勿假|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，联盟或赞助链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/sessions.json
  T:src/content/programs/*.md
  T:src/content/coaches/*.json
  T:src/content/tiers/*.json
  T:src/content/compare.json
  T:src/content/faq.json
  T:src/content/journal/*.md
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/components/HomeHero.astro（首页首屏主标题、四格场馆配比指标与右侧平面图）
  T:src/pages/schedule.astro（课表页自主开放训练时段与预约入场规则）
  T:src/pages/about.astro（关于页场地面积、四条执教准则与分区器材介绍）
  T:src/components/CtaBand.astro（页尾体验课行动区文案）
  T:src/components/Mark.astro 和 public/favicon.svg（场馆徽标）
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=场馆或工作室品牌名，用在页眉、标题、法律页与结构化数据
  T:tagline=一句话口号，用在首页标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主前台邮箱，用在联系页、页脚、政策正文 {{site.email}} 和预约单 mailto 回退
  T:emails.coaching/memberships/legal=联系页右侧分栏邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/hours/bays/coachCount=法定公司名、场馆地址、成立年份、营业时间、训练分区列表与教练人数
  T:floorStatus.cycle/note=页眉与预约单显示的当前训练周期与师生配比提示
  T:social[]=外部社交主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/memberships=页眉和行动区主副按钮文案与链接
  T:announcement.text/href=页眉上方开班或名额公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列导航链接
  T:bookingUrl=第三方排课系统预约链接；留空时课表预约按钮自动跳到 /contact/?session=场次ID
  T:payments.currency/symbol=结算币种与货币符号
  T:payments.links.{drop-in,pack-10,cadence-8,unlimited}=各档次卡与会员卡在线结账链接；留空时 BuyButton 自动跳到 /contact/?tier=对应卡种ID
  T:formEndpoint=体验课预约表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在专栏文末渲染广告位并生成 /ads.txt
  T:ads.slots.journal=专栏文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:programs 在 src/content/programs/*.md，示例 6 条，字段 code、title、tagline、summary、modality(Barbell Strength/Reformer Mobility/Zone-2 Conditioning/Recovery Lab)、bay(Bay A/Bay B/Bay C/Bay D)、tempoCode、ratio、durationMin、level、plate(6 种器材矢量图板之一)、apparatus[]、outcomes[]、progression[]{week,focus,prescription}、order、正文=课程方法论
  T:coaches 在 src/content/coaches/*.json，示例 5 条，字段 code、name、role、credentials[]、specialties[]、coachingRatio、yearsCoaching、emblem(barbell/carriage/erg/kettlebell/recovery)、motto、bio、order
  T:sessions 在 src/content/sessions.json（file loader），示例 18 条，驱动首页与 /schedule/ 的 7 天课表筛选器，字段 id、day(Mon-Sun)、dayOrder(1-7)、time、endTime、window(Early 06:00–09:00/Midday 11:30–14:00/Evening 17:00–20:30)、title、program(引用 programs)、modality、coach(引用 coaches)、coachName、bay、tempo、rpe、spotsLeft、capacity
  T:tiers 在 src/content/tiers/*.json，示例 4 条（drop-in、pack-10、cadence-8、unlimited），驱动 /memberships/ 卡片、BuyButton.astro 与保本计算器，字段 id(对应 site.payments.links 的键)、code、name、blurb、price、unit、perClassNote、sessionsIncluded(数字或 null)、topUpRate(数字或 null)、commitment、features[]、cta、featured、order
  T:compare 在 src/content/compare.json（file loader），示例 10 条，驱动会员卡页对比矩阵，字段 group、feature、values{drop-in,pack-10,cadence-8,unlimited}
  T:faq 在 src/content/faq.json（file loader），示例 6 条，驱动折叠问答与 FAQPage 结构化数据，字段 question、answer、on[home/memberships/schedule]
  T:journal 在 src/content/journal/*.md，示例 4 条，字段 title、description、date、updated?、author(引用 coaches)、tags[]、plate、issueCode、readingFocus、featured、draft
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms 含场馆运动风险免责告知、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22 或更新版本）。
  [STEP] 3 改 src/site.config.ts，填好馆名、口号、描述、正式域名、邮箱、场馆地址与营业时间、收款或排课链接；再检查 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的 7 天课表、课程项目、教练档案、会员卡定价、对比表、FAQ、专栏文章和法律免责条款，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构教练、虚假器材配置或演示地址残留。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页、7 天课表筛选器、会员保本计算器和预约单，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/schedule/、/memberships/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非健身房或运动训练场馆 then 建议用户改选仓库里更契合的模板，如 atelier 工作室顾问接单站、lumen SaaS 产品官网、quill 博客杂志、cohort 课程训练营、manual 文档站、shelf 实物电商独立站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
