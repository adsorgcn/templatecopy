::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-FORGE]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:forge, kind:外贸工厂、B2B 工业制造与硬件供应链出海站, demo_brand:Kestrel Works, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 forge 模板，面向外贸制造工厂、CNC 精密加工、压铸注塑与 OEM/ODM 硬件供应链出海获客。示例品牌 Kestrel Works（虚构主体 Kestrel Industrial Co., Ltd.）及所有零件图号、阶梯单价、机台参数、三坐标实测值、客户项目、工程师姓名与厂房地址均为虚构，示例文字为英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么工厂或工业品站，怎么改配置、怎么换产品与设备数据、怎么自检部署由你照本书执行。
  T:这类站的变现与获客方式：通过 /rfq/ 多零件联动 BOM 询盘台接大宗定制订单（Bulk RFQ）与开模工装合同（OEM/ODM Tooling），通过 site.payments.links 在线直售实物工程样品包（Sample Kits），同时 /notes/ 下的 DFM 工程设计指南支持可选的谷歌广告（AdSense）。
  T:所有站点级配置（厂名、口号、网址、主邮箱与分部门邮箱、公司主体与厂房规模、排期提示、导航、页脚、样品包收款链接、询盘表单接口、广告 ID）都在 src/site.config.ts；所有可重复业务内容都在 src/content 各子目录下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；改成正式域名后自动放开搜索引擎收录。
  T:首页首屏、产品详情页 /products/[slug]/ 和询盘台 /rfq/ 的正交爆炸图拆解与实时批量核价器（ExplodedQuoter.astro）直接读取 src/content/products/*.md 的 callouts、tiers、unitMassKg 与 nreUsd，并通过 URL 参数把选定图号、数量和表面处理带入 /rfq/ 自动预填询盘表。
  T:全站所有装配与剖视工程图（AssemblySvg.astro 的六幅正交图纸）、工程师几何徽章（BadgeSvg.astro）和 scripts/make-og.mjs 生成的分享图均为本地矢量图形与本地 Fontsource 字体，不加载任何外部字体、脚本或图库照片。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的外贸工厂或 B2B 工业制造出海官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的厂名、机台数量、公差承诺、三坐标实测值、客户案例、价格或工程师人名原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有的加工设备、检测仪器、认证编号、交期承诺或出口业绩|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，海外采购合规审查、收款平台与广告平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，工厂或品牌名、一句话主营定位、主打产品或加工工艺清单、正式域名、接询盘邮箱；样品包在线收款链接、表单 Webhook 地址、广告 ID 有就填，没有就留空，留空会自动回退到 /rfq/ 询盘页或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完检查 scripts/make-og.mjs 并运行 npm run og 更新分享图，再替换 src/content 下的内容文件；组件和布局代码能不动就不动|source:本书}
::RULE{content_as_files then 增删产品、样品包、设备、材料、应用案例、DFM 文章、成员或 FAQ 都在 src/content 对应子目录按单文件操作，字段严格照同目录现有文件和 src/content.config.ts 编写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 机台型号台数、公差范围、样品单价、交期与客户应用只写用户真实具备并确认过的数据；暂无公开客户案例时，用用户真实的自产样件实测数据代替，宁实勿夸|source:本书}
::RULE{links then 站内目录链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，赞助或合作链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/products/*.md
  T:src/content/kits/*.json
  T:src/content/machines/*.json
  T:src/content/alloys/*.json
  T:src/content/applications/*.json
  T:src/content/notes/*.md
  T:src/content/team/*.json
  T:src/content/faq/*.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首页首屏四格工厂指标卡文案）
  T:src/pages/capabilities.astro（表面处理膜厚与补偿表）
  T:src/pages/quality.astro（四道质检门禁、首件三坐标样表与四层海运包装说明）
  T:src/pages/about.astro（工厂概况四格事实与四条车间准则）
  T:src/components/ExplodedQuoter.astro（材质倍率、硬质阳极交期增幅与免治具费批量阈值）
  T:src/components/AssemblySvg.astro（六幅正交工程装配与剖视图）
  T:src/components/Mark.astro 和 public/favicon.svg（工厂徽标）
  T:src/styles/global.css（顶部 @theme 配色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=工厂或外贸品牌名，用在页眉、标题、法律条款与结构化数据
  T:tagline=一句话技术定位，用在首页主标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主联络邮箱，用在联系页、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.rfq/quality/logistics/legal=工程报价、质检计量、国际物流与法务分部门邮箱，留空即自动隐藏对应联络卡或回退到主邮箱
  T:company.legalName/address/founded/floorArea/machines/corridors[]=法定公司名、厂房与物流仓地址、成立年份、车间面积、设备总数与支持贸易走廊
  T:capacity.bay/prototypeLead/note=页眉和行动区显示的当前工段排期与打样交期提示
  T:social[]=外部图纸库或行业名录链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary=页眉主副行动按钮文案与链接
  T:announcement.text/href=页眉上方机台档期通告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚工厂简介与四列目录链接
  T:payments.currency/symbol=报价币种与货币符号（默认 USD 与 $）
  T:payments.links.{actuator-kit,enclosure-kit,alloy-swatch}=各实物样品包的在线结账链接；留空时自动跳到 /rfq/?kit=对应样品包ID
  T:formEndpoint=RFQ 与联系表单 POST 接收地址；留空时自动生成格式化 BOM 文本并调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在 /notes/[slug]/ 技术指南底部渲染广告位并生成 /ads.txt
  T:ads.slots.notes=技术指南文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:products 在 src/content/products/*.md，示例 6 条，字段 partNo、name、category(Actuators & Motion/Sealed Enclosures/Thermal & Fluid/Metrology & Tooling)、summary、drawing(6 种正交工程图之一)、hsCode、primaryAlloy、headlineTolerance、surfaceRoughness、protectionRating、envelopeMm、unitMassKg、nreUsd、baseLeadDays、sampleKitId、featured、order、tiers[4]{qty,label,unitUsd,leadDays}、callouts[6]{pin,subCode,title,tolerance,material,qcTest}、dimensions[]{code,feature,nominal,tolerance,gauge}、正文=工艺与定制范围说明
  T:kits 在 src/content/kits/*.json，示例 3 条，字段 id(对应 site.payments.links 的键)、code、name、summary、priceUsd、creditNote、dispatch、weightKg、contents[]、featured、order
  T:machines 在 src/content/machines/*.json，示例 6 条，字段 bay、model、process、units、envelope、repeatability、spindleOrSpec、order
  T:alloys 在 src/content/alloys/*.json，示例 6 条，字段 grade、family(Aluminum/Stainless Steel/Copper & Brass/Titanium/Polymer)、temper、tensileMpa、densityGcm3、minTolerance、finishes、typicalParts、order
  T:applications 在 src/content/applications/*.json，示例 4 条，字段 code、sector、clientAlias、partRef(引用 products)、alloyUsed、annualVolume、challenge、outcome、metricLabel、metricValue、order
  T:notes 在 src/content/notes/*.md，示例 4 条，字段 docNo、title、description、date、updated?、author(引用 team)、topic(5-Axis Milling/Sealing & IP68/Surface Finishing/Export Logistics)、tags[]、drawing、keyRule、relatedProducts[](引用 products)、draft
  T:team 在 src/content/team/*.json，示例 4 条，字段 name、role、department、yearsExperience、badge(trunnion/caliper/crosshair/helix)、bio、order
  T:faq 在 src/content/faq/*.json，示例 6 条，字段 question、answer、on[home/rfq]、order
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.rfq}}、{{site.quality}}、{{site.legal}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记清楚。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更新版本）。
  [STEP] 3 修改 src/site.config.ts，填好厂名、口号、描述、正式域名、各部门邮箱、公司与厂房信息、样品包收款链接与表单地址；再按主打产品更新 scripts/make-og.mjs 右侧参数并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的产品、样品包、设备清单、材料表、客户应用、工程师资料、DFM 文章、FAQ 和三份法律商业条款，字段严格对照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条清查，确保没有任何虚构厂名、假机台数、假实测 Cpk、假单价或假客户残留。
  [STEP] 6 运行 npm run check、npm run build 和 npm run check:site，三个命令都必须 0 错全部通过。
  [STEP] 7 运行 npm run preview，把预览地址发给用户核对首页爆炸图核价器、产品规格页、机台能力页和 /rfq/ 询盘台，按用户反馈微调（调完记得停止本地预览进程）。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板生成令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，绝不写进任何仓库文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑定正式域名：域名已在同一 Cloudflare 账号下时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一个产品规格页、/rfq/、/robots.txt、/sitemap-index.xml 逐一核验；确认 robots.txt 已输出 Allow 才算上线完成。

::RUBRIC{A1: 类型与内容校验通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 静态构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品站自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建或类型检查报错 then 查看报错指向的具体文件路径与字段名，对照 src/content.config.ts 修正 frontmatter 或 JSON 字段|部署报认证错误 then 检查 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 环境变量是否设置正确，确认令牌使用 Edit Cloudflare Workers 模板且对应正确账号|用户要做的是面向个人消费者的零售潮牌电商而非 B2B 工厂制造站 then 建议用户改选仓库里更契合的模板，如 shelf 或 linen 实物电商独立站、atelier 设计顾问接单站、lumen SaaS 产品官网、manual 技术文档站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
