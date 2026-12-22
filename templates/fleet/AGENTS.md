::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-FLEET]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:fleet, kind:豪车跑车租赁、海岸游艇日租与越野露营车包车官网, demo_brand:Grandtour, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 fleet 模板，面向高端自驾租车、超跑与旅行车租赁、海岸游艇日租包船及越野露营车租赁业务。示例品牌 Grandtour 以及所有车型船型代号、日租金、押金、路书、团队成员和基地地址均为原创虚构，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么车队或游艇租赁站，怎么改配置、怎么换车型与报价、怎么自检上线由你照本书执行。
  T:这类站的赚钱方式：收单日与多日租车包船定金（7 天以上 -12%、14 天以上 -22% 阶梯日租，外加里程包与零免赔保障加购）、通过 BuyButton 售卖年度里程与包船会员通行证（Seasonal Club Passes），同时路线与技术手记专栏支持可选的谷歌广告（AdSense）。
  T:所有站点级信息（品牌名、网址、邮箱、公司主体与交付基地、导航、页脚、计价币种、会员卡收款链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的车型船型、路书、会员卡、问答、团队与条款都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页与预订页的多日租期及礼宾附加项实时计价器（CharterTariffCalc.astro）直接读取 src/content/vehicles/*.md，切换车队级别或具体型号会同步切换 VehicleProfileSvg.astro 的六种正交侧视工程蓝图与容量参数，并实时联动 /reserve/ 的预订申请清单。
  T:全站图形（VehicleProfileSvg.astro 的六种车辆与游艇正交侧视蓝图、CrewBadge.astro 的几何徽章、scripts/make-og.mjs 生成的分享图）均为本地生成式矢量图形，不依赖任何图库照片或第三方外部资源。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的租车、游艇包船或露营车租赁官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的车型船型、假租金、假押金、假基地地址、假团队成员或未核实的保险免赔承诺原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有的车辆库存、价格折扣、保险免赔额或船长资质条款|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台和收款平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，品牌名、一句话口号、主营车队或船队类型与交付城市、正式域名、预订联系邮箱；会员卡收款链接、预约链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到预订询盘表或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删车辆游艇、路书、会员卡、文章或成员都在 src/content 对应目录操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 车型参数、日租金、押金金额、准驾年龄和保险免赔条款只写用户真实运营并确认过的内容，宁少勿假|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，联盟或赞助链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/vehicles/*.md
  T:src/content/routes/*.md
  T:src/content/passes/*.json
  T:src/content/compare.json
  T:src/content/faq.json
  T:src/content/journal/*.md
  T:src/content/crew/*.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/components/CharterTariffCalc.astro（多日折扣档位、里程包加价与礼宾附加项单价）
  T:src/pages/index.astro（首页大标题、四格交车指标与交车标准文案）
  T:src/pages/about.astro（关于页车队统计与交付基地详情）
  T:src/components/CtaBand.astro（页尾行动区标题与按钮文案）
  T:src/components/Mark.astro 和 public/favicon.svg（品牌徽标）
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=租赁品牌或船队名称，用在页眉、标题、法律页与结构化数据
  T:tagline=一句话口号，用在首页标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主调度邮箱，用在联系页、页脚、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.reservations/concierge/legal=预订页与联系页分栏邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/depots/fleetCount=法定公司名、地址、成立年份、交付基地列表与自有车船数量
  T:dispatch.season/handoverStandard/note=页眉与行动区显示的当季运营与满油满电交车标准
  T:social[]=外部主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/calculator=页眉和行动区主副按钮文案与链接
  T:announcement.text/href=页眉上方档期与折扣公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列导航链接
  T:bookingUrl=定制行程咨询预约链接；留空时自动跳到 /contact/?topic=itinerary-briefing
  T:payments.currency/symbol=计价币种与货币符号（如 EUR 与 €、USD 与 $）
  T:payments.links.{alpine2500,continent6000,syndicate}=/club/ 各档年度会员卡在线结账链接；留空时自动跳到 /reserve/?pass=对应ID#inquiry
  T:formEndpoint=预订清单与联系表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在专栏文末渲染广告位并生成 /ads.txt
  T:ads.slots.journal=专栏文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:vehicles 在 src/content/vehicles/*.md，示例 6 条，字段 code、name、coachbuilder、category(Land Touring/Electric Wagons/Overland Campers/Coastal Cruisers)、fleetClass(Grand Tourer Coupe/Electric Alpine Wagon/Overland Camper/42ft Coastal Cruiser)、profile(coupe/ewagon/camper/roadster/daycruiser/suv)、isMarine、tagline、summary、dailyRate、securityHold、minDriverAge、licenceReq、depots[]、dimensions{loaLabel,loaValue,spanLabel,spanValue,energyLabel,energyValue,capacityLabel,capacityValue}、quickStats{occupants,luggageLitres,luggageNote,rangeOrCruise,powertrain}、specs[]{group,label,value}、handoverChecklist[]、featured、order、正文=车辆或游艇工程档案
  T:routes 在 src/content/routes/*.md，示例 4 条，字段 code、title、region、medium、summary、recommendedVehicle(引用 vehicles)、days、totalDistance、peakElevationOrDepth、bestSeason、startDepot、finishDepot、waypoints[]{leg,fromTo,distance,elevationOrSea,stopType,notes}、order、正文=领队路书提示
  T:passes 在 src/content/passes/*.json，示例 3 条，字段 id(对应 site.payments.links 的键)、code、name、seasonWindow、blurb、price、unit、allowanceSummary、perks[]、cta、featured、order
  T:compare 在 src/content/compare.json（file loader），示例 10 条，驱动 /club/ 会员卡对比表，字段 group、feature、values{alpine2500,continent6000,syndicate}
  T:faq 在 src/content/faq.json（file loader），示例 7 条，驱动折叠问答与 FAQPage 结构化数据，字段 question、answer、on[home/club/reserve]
  T:journal 在 src/content/journal/*.md，示例 4 条，字段 title、description、date、updated?、author(引用 crew)、vehicleRef?(引用 vehicles)、tags[]、profile、dispatchNo、featured、draft
  T:crew 在 src/content/crew/*.json，示例 4 条，字段 name、role、depot、credential、yearsActive、emblem(caliper/compass/propeller/chrono)、bio、order
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{site.reservations}}、{{site.concierge}}、{{site.legal}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更新）。
  [STEP] 3 改 src/site.config.ts，填好品牌名、口号、描述、正式域名、邮箱、公司与交付基地信息、币种与会员卡收款链接；再检查 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的车辆游艇档案、多日路书、年度会员卡、对比矩阵、FAQ、团队成员、手记文章和三份法律保险条款，结构照 MODULE{CONTENT}；如多日折扣或附加服务单价不同，同步调整 src/components/CharterTariffCalc.astro 与 src/lib/util.ts。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构车型、假报价、假基地地址或未核实的保险条款残留。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页、车队筛选页、会员卡页和实时计价预订页，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一个车型详情页、/reserve/、/club/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非租车包船或出行租赁站 then 建议用户改选仓库里更契合的模板，如 atelier 工作室顾问接单站、lumen SaaS 产品官网、shelf 实物电商独立站、radar 导航目录站、quill 博客杂志、cohort 课程训练营、manual 文档站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
