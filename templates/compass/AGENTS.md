::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-COMPASS]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:compass, kind:精品徒步探险机构、小团骑行旅行社与定制路线官网, demo_brand:Ridgeline, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 compass 模板，面向精品户外探险机构、小团徒步与骑行旅行社及定制路线运营商。示例品牌 Ridgeline（Ridgeline Field Expeditions Ltd.）以及所有山脉峡湾路线、团期、领队姓名、证书学时、报价和地址均为虚构，示例文字为英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么旅行或户外路线站，怎么改配置、怎么换路线与团期、怎么自检上线由你照本书执行。
  T:这类站的赚钱方式：收散客排期团位定金（Scheduled Open Berth Deposit）、接 4 至 8 人独立包团定制（Private Group Charter）、卖一对一行前路线与装备评估咨询（Readiness Review），同时野外手记文章支持可选的谷歌广告（AdSense）与装备联盟外链。
  T:所有站点级信息（站名、口号、正式网址、邮箱、法定公司与大本营地址、导航、页脚、在线收款链接、表单接收地址、广告 ID）都在 src/site.config.ts；可重复的业务内容都在 src/content 下。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页、路线总览页和预订页的逐日海拔剖面滑尺与季节背负克重校准器（ElevationRouteScrubber.astro）直接读取 src/content/scrubber-routes.json，并把选中的路线、季节与天数通过 URL 参数带进 /book/ 自动同步到队员经历问卷表单。
  T:所有等高线地形图、山口海拔横截面图、领队罗盘方位角盘与背包克重占比条（TopoMapSvg.astro）以及 scripts/make-og.mjs 生成的分享图均为本地生成式矢量图形，不依赖任何图库照片或外部资源。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的户外探险、徒步骑行或定制旅行品牌官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的路线地名、木屋名、团期、领队姓名与急救资质证照或地址原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有的领队安全资质证书、救援保险承诺、退改条款或成团保证|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，收款平台、广告平台与旅游合规审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，品牌或旅行社名、一句话口号、主营路线区域与活动类型、正式域名、联系邮箱；在线收款链接、预约咨询链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到站内问卷或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再改 src/content 下的路线、团期与领队内容；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删路线、团期、海拔滑尺数据、领队、收费方案、FAQ、文章或政策条款都在 src/content 对应文件操作，字段严格照已有示例和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 路线海拔里程、领队真实持有的资质证书、退改比例与强制保险要求只写用户真实拥有并确认过的内容，宁少勿假|source:本书}
::RULE{links then 站内页面链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，联盟或赞助域名登记在 affiliateHosts 中以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/expeditions/*.md
  T:src/content/departures.json
  T:src/content/scrubber-routes.json
  T:src/content/leaders.json
  T:src/content/tariffs.json
  T:src/content/faq.json
  T:src/content/field-notes/*.md
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首页大标题与首屏下方四格路线指标文案）
  T:src/pages/about.astro（关于页四条带队准则与机构统计格）
  T:src/components/CtaBand.astro（页尾行动区标题与按钮文案）
  T:src/components/Mark.astro 和 public/favicon.svg（罗盘徽标）
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=探险机构或旅行社品牌名，用在页眉、标题、法律页与结构化数据
  T:tagline=一句话口号，用在首页标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:themeColor=浏览器主题色（默认匹配测绘羊皮纸底色 #f5f2ea）
  T:email=主联络邮箱，用在联系页、预订页、页脚、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.expeditions/charters/press/legal=联系页分部门邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/basecamps/groupCap=法定公司名、地址、成立年份、大本营坐标与单团人数上限
  T:seasonLedger.window/openDepartures/note/datumCoords=页眉显示的当季团期窗口与基准坐标提示
  T:social[]=外部主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/charter=页眉和行动区主副按钮文案与链接
  T:announcement.text/href=页眉上方团期公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列目录链接
  T:bookingUrl=一对一行前咨询日历链接；留空时自动退回到 /book/?tier=routeConsult#questionnaire
  T:payments.currency/symbol=结算币种与货币符号
  T:payments.links.{berthDeposit,bespokeCharter,routeConsult}=预订页与路线详情页收款链接；留空时自动跳到 /book/#questionnaire
  T:formEndpoint=队员问卷与联系表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在手记文末渲染广告位并生成 /ads.txt
  T:ads.slots.fieldNotes=野外手记文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:expeditions 在 src/content/expeditions/*.md，示例 6 条，字段 code、title、subtitle、summary、region、coordinates、discipline(Alpine Ridge/Coastal & Fjord/Pass Cycling/Volcanic & Winter)、durationDays、distanceKm、maxElevationM、totalAscentM、groupCap、grade、tariff、deposit、baseWeightKg、motif(6 种等高线图之一)、leader(引用 leaders)、featured、order、departureDates[]、inclusions[]、kitBreakdown[4]{category,grams,items}、stages[]{day,title,distanceKm,ascentM,descentM,refuge,altitudeM,terrain,note}、正文=路线地质与恶劣天气改线说明
  T:departures 在 src/content/departures.json（file loader），示例 12 条，驱动 /calendar/ 与路线详情排期表，字段 id、expedition(引用 expeditions)、season、startDate、endDate、openBerths、groupCap、leader(引用 leaders)、tariff、status(Open/2 Berths Left/Waitlist)、rendezvous
  T:scrubberRoutes 在 src/content/scrubber-routes.json（file loader），示例 3 条，驱动首页、路线页与预订页的 Day 01-08 海拔滑尺和季节克重校准器，字段 id、label、expeditionSlug、coordinates、grade、maxElevationM、treelineM、totalDistanceKm、stages[8]、seasons[3]{id,label,dates,baseWeightKg,openBerths,groupCap,tariff,conditionsNote,kitShares[4],mandatoryAddons[]}
  T:leaders 在 src/content/leaders.json（file loader），示例 4 条，驱动 /guides/ 与文章署名，字段 id、name、role、homeRange、coordinates、azimuthDeg、bearingLabel、seasonsLed、firstAidHours、certifications[]、languages[]、specialty、bio、order
  T:field-notes 在 src/content/field-notes/*.md，示例 4 条，驱动 /field-notes/、文章页与 /field-notes/rss.xml，字段 code、title、description、date、updated?、author(引用 leaders)、coordinates、elevationBand、tags[]、motif、featured、draft
  T:tariffs 在 src/content/tariffs.json（file loader），示例 3 条，驱动 /book/ 定金与包团卡片（id 对应 site.payments.links 键名），字段 id、code、name、price、unit、summary、termsNote、includes[]、ctaLabel、featured
  T:faq 在 src/content/faq.json（file loader），示例 6 条，驱动折叠问答与 FAQPage 结构化数据，字段 question、answer、on[home/book]
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{site.legal}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更新）。
  [STEP] 3 改 src/site.config.ts，填好站名、口号、描述、正式域名、邮箱、公司主体与收款链接；再检查 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的路线、团期、海拔滑尺数据、领队、定金方案、FAQ、手记文章与法律条款，字段照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构路线、假领队证照或未经确认的保险退改条款残留。
  [STEP] 6 运行 npm run check、npm run build 和 npm run check:site，三个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页海拔滑尺、/expeditions/、/calendar/、/guides/ 和 /book/ 问卷页，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一条路线页、/calendar/、/book/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非旅行探险或户外路线站 then 建议用户改选仓库里更契合的模板，如 atelier 工作室顾问接单站、bistro 餐饮门店站、linen 诊所康养预约站、cohort 课程训练营站、shelf 实物电商独立站、quill 博客杂志站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
