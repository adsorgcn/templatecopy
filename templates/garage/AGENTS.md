::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-GARAGE]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:garage, kind:新能源汽车与综合汽修工坊、四轮定位精洗与本地技术维修门店接单站, demo_brand:BaySeven, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 garage 模板，面向新能源汽车与机械综合汽修工坊、四轮定位轮胎店、汽车精洗镀晶工作室，也可直接改造成自行车工坊、商用暖通空调（HVAC）或家电维修门店。示例品牌 BaySeven 以及所有技师姓名、证书编号、校准台账、工时费、车队 SLA 和地址均为虚构，不含任何真实车企或配件工具商标，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么维修或本地技术服务门店，怎么改配置、怎么换工单项目、怎么自检上线由你照本书执行。
  T:这类站的赚钱方式：用透明标准工时与配件工单接高客单价维保与精洗定位、收二手车购前全检（Pre-Purchase Inspection）与故障专检工位定金、签本地 B2B 车队（5 到 40 台车）月结维保协议；同时养车技术通报专栏支持可选的谷歌广告（AdSense）。
  T:所有站点级信息（店名、网址、邮箱、电话、营业时间、工位状态、环保处理费、导航、页脚、定金收款链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的业务内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页和 /job-card/ 的车型动力与明码工单计算器（JobCardBuilder.astro）直接读取 src/content/drivetrains.json 和 src/content/operations.json，实时计算工时费、配件耗材、环保处理费、总落地价与预计交车时间，并同步预填到 /job-card/#drop-off 交车预约表。
  T:所有图形（WorkshopSchematicSvg.astro 的六种工业维修手册原理图、TechnicianBadge.astro 的技师几何印章、scripts/make-og.mjs 生成的工单分享图）均为本地生成式矢量图形，不依赖任何图库照片或第三方 CDN 资源。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的汽修工坊或本地技术维修门店官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的公司主体、温哥华地址、电话、技师人名、证书编号或假仪器校准记录原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的工时单价、质保期限、车队响应时效或高压资质|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台和收款平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，门店或品牌名、一句话定位、主修车型或服务品类与真实工时/项目价、正式域名、联系邮箱与电话；定金收款链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动隐藏收款按钮或退回到邮件预约|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动 src/content 内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删服务工位、工单计算器项目、定金套餐、车队方案、技术通报或技师都在 src/content 对应目录操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 工时费、配件报价、质保里程年限、校准设备台账和技师资质只写用户真实拥有并确认过的内容，宁少勿假|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，赞助或配件联盟链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/drivetrains.json
  T:src/content/operations.json
  T:src/content/deposits.json
  T:src/content/services/*.md
  T:src/content/fleet-plans.json
  T:src/content/fleet-sla.json
  T:src/content/guides/*.md
  T:src/content/technicians/*.json
  T:src/content/equipment.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首页主标题、四格车间指标与收费透明对比栏文案）
  T:src/pages/about.astro（关于页四条工坊准则与车间介绍文案）
  T:src/components/CtaBand.astro（页尾工单行动区标题与按钮文案）
  T:src/components/Mark.astro 和 public/favicon.svg（门店几何徽标）
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=门店或工坊品牌名，用在页眉、盖章工单、页面标题与法律条款
  T:tagline=一句话定位口号，用在首页标题、页脚和 OG 工单分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主接车邮箱，用在联系页、工单预约页、政策正文 {{site.email}} 和表单 mailto 回退
  T:phone=门店接车电话（展示并生成 tel 链接），留空即隐藏
  T:emails.serviceDesk/fleet/warranty=联系页右侧分栏邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/bays/hours[]/warrantySummary=法定公司名、门店地址、成立年份、工位数、营业时间及一句话质保摘要
  T:bayStatus.stamp/note/environmentalFee=工位校准印章文案、最近可约工位提示与工单计算器固定环保废液处理费金额
  T:social[]=外部主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接（均带末尾斜杠）
  T:cta.primary/secondary=页眉主副行动按钮文案与链接
  T:announcement.text/href=页眉上方工位状态公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列导航链接
  T:payments.currency/symbol=报价币种与货币符号
  T:payments.links.{ppi,diagnostic,alignment}=/job-card/ 页三项专检/购前检测在线收款链接，由 BuyButton.astro 读取；留空时不渲染在线付款按钮，访客直接通过下方交车表单预约
  T:formEndpoint=交车预约表单与联系表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在技术通报文末渲染广告位并生成 /ads.txt
  T:ads.slots.guides=技术通报详情页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:services 在 src/content/services/*.md，示例 6 条（hv-ev-diagnostics、scheduled-logbook-service、chassis-laser-alignment、brake-hydraulics、ac-heatpump-service、ceramic-detailing-protection），字段 code、bay、title、tagline、summary、schematic(6 种原理图之一)、flatRateFrom、labourHours、turnaround、torqueOrSpec、warranty、defaultOpId、includedChecks[]、processSteps[]{step,phase,tolerance}、order、正文=工位作业规范
  T:guides 在 src/content/guides/*.md，示例 4 条，驱动 /guides/ 与 /guides/rss.xml，字段 bulletinNo、title、description、date、updated?、author(引用 technicians)、category、schematic、keySpec、relatedService(引用 services)、featured、draft
  T:drivetrains 在 src/content/drivetrains.json（file loader），示例 4 条，驱动工单计算器第 1 步，字段 id、code、label、shortLabel、labourRate、bayStamp、fluidSpec、torqueSpec、partsMultiplier、defaultSelected
  T:operations 在 src/content/operations.json（file loader），示例 5 条，驱动工单计算器第 2 步，字段 id、code、label、hours、partsCost、partsSpec、torqueNote、defaultChecked
  T:deposits 在 src/content/deposits.json（file loader），示例 3 条，驱动 /job-card/#deposits 专检定金卡，字段 id(对应 site.payments.links 键名)、code、bay、title、summary、price、duration、creditRule、deliverables[]、ctaLabel
  T:fleetPlans 在 src/content/fleet-plans.json（file loader），示例 3 条，驱动 /fleet-care/ 三档车队方案，字段 id、code、name、fleetBand、rateDisplay、rateUnit、slaTurnaround、blurb、included[]、featured
  T:fleetSla 在 src/content/fleet-sla.json（file loader），示例 10 条，驱动 /fleet-care/ 响应式 SLA 对比表，字段 id、group、metric、values{rotational,priority,zeroDowntime}
  T:technicians 在 src/content/technicians/*.json，示例 5 条，字段 name、role、bayAssignment、hvLevel、certId、yearsActive、pattern(hex-socket/hv-delta/laser-cross/micrometer/cleanroom)、bio、order
  T:equipment 在 src/content/equipment.json（file loader），示例 7 条，驱动 /about/ 校准仪器台账表，字段 id、bay、instrument、purpose、standard、tolerance、calibratedUntil
  T:faq 在 src/content/faq.json（file loader），示例 8 条，驱动折叠问答与 FAQPage 结构化数据，字段 id、question、answer、on[home/job-card/fleet]
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.phone}}、{{site.url}}、{{site.warranty}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22 或更新）。
  [STEP] 3 改 src/site.config.ts，填好店名、口号、描述、正式域名、邮箱、电话、门店地址与营业时间、定金收款链接；再检查 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的车型工时单价、工单工序、专检定金卡、六大服务工位、车队 SLA、技师名录、仪器台账、技术通报和法律条款，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构地址、假技师证书、假校准日期或做不到的质保承诺残留。
  [STEP] 6 运行 npm run check、npm run build，再运行 npm run check:site，全部必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户看首页、/job-card/ 工单计算器、/services/、/fleet-care/ 和联系页，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/job-card/、一个服务详情页、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非维修工坊或本地技术服务门店 then 建议用户改选仓库里更契合的模板，如 atelier 设计开发工作室接单站、bistro 餐饮门店站、lumen SaaS 产品官网、shelf 实物电商独立站、manual 文档站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
