::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-GAZETTE]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:gazette, kind:高密度行业新闻门户、财经供应链电讯与每日晨报付费订阅站, demo_brand:Morningwire, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 gazette 模板，面向高密度行业新闻门户、大宗商品与供应链快讯、财经研究简报及每日晨报订阅媒体。示例品牌 Morningwire（Morningwire Dispatch Press Ltd.）以及所有行情指数、港口与晶圆厂机构名、编辑记者姓名、期号数据和办公地址均为虚构，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要办什么行业媒体、晨报或研究通讯站，怎么改站点配置、怎么换频道与报道、怎么接入订阅收款并自检上线，全部由你照本书执行。
  T:这类站的赚钱方式：卖个人专业版与企业多席位付费订阅（如 Pro Desk 与 Team 10-Seat License）、卖每日晨报纯文本冠名赞助位（/advertise/ 招商刊例）、在报道中附带合规标记的联盟数据链接，以及按需开启谷歌广告（AdSense）。
  T:所有媒体级配置（刊名、口号、正式网址、新闻室与分栏邮箱、期号印章、实时行情指数条、四大行业频道定义、编辑部名录、导航、页脚、订阅结账链接、表单接口、联盟域名、广告 ID）全部集中在 src/site.config.ts；可重复的报道、晨报归档、订阅档位、FAQ 与法律条款都在 src/content 下。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 写 Disallow 禁止抓取；换成正式域名后自动放开收录并输出带正式域名的 sitemap 与 RSS。
  T:首页与 /desks/ 的核心交互组件 EditionBudgetSwitch.astro 提供三档阅读时长预算切换（2-Min Telegraph Wire / 10-Min Executive Briefing / Full Broadsheet Desk，自动持久化到 localStorage）以及按行业分社即时筛选并实时计算预计阅读分钟数。
  T:全站数据图表（WireChartSvg.astro 的四块报纸级矢量数据图板、Mark.astro 报头徽标、scripts/make-og.mjs 生成的 1200x630 分享图）均为本地生成式矢量图形，零外部图库、零第三方字体或脚本依赖。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的行业新闻门户、财经电讯或每日晨报订阅网站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页与 RSS 订阅源
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的 Morningwire 品牌、虚构行情指数、虚构报道数据、虚构编辑姓名或虚构地址原样上线|scope:permanent}
::BOUNDARY{never:替用户捏造未核实的订阅人数、打开率、行业行情报价、监管文件编号或投资收益承诺|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，订阅收款通道、企业采购合规与广告平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，刊物或媒体名称、一句话定位口号、核心覆盖的行业频道与发刊频率、正式域名、新闻室联系邮箱；订阅收款结账链接、表单接收地址、招商报价、广告 ID 有就填，没有就留空，留空会自动退回到站内预填联系单或自动隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动 src/content 下的内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删行业报道、晨报期次、订阅方案、FAQ 或法律条款都在 src/content 对应文件操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 行情基准、编辑署名、受众规模数据、退款承诺和非投资建议免责声明只写用户真实确认过的内容，宁少勿假|source:本书}
::RULE{links then 站内页面链接一律带末尾斜杠（/stories/rss.xml 等静态文件除外）；指向外部网站的链接一律新窗口打开并带 rel=noopener，商业赞助或联盟域名登记在 affiliateHosts 中以自动附加 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/stories/*.md
  T:src/content/editions.json
  T:src/content/tiers.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首页报头主标题与晨报速览栏文案）
  T:src/pages/subscribe.astro（订阅页权益对比矩阵与企业多席位说明）
  T:src/pages/advertise.astro（晨报招商刊例受众指标、三档广告位规格与报价表）
  T:src/pages/about.astro（编辑宪章四条准则与发刊说明）
  T:src/components/WireChartSvg.astro（四块报纸数据矢量图板）
  T:src/components/Mark.astro 和 public/favicon.svg（报头徽标）
  T:src/styles/global.css（顶部 @theme 报纸配色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=媒体或晨报品牌名，用在报头、标题、RSS、法律页与 NewsMediaOrganization 结构化数据
  T:tagline=一句话定位口号，用在首页标题、llms.txt 与 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=中央新闻室主邮箱，用在页脚、联系页、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.tips/subscriptions/advertising/legal=联系页右侧分栏路由邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/issn/filingCutoff=法定出版主体名、注册地址、创刊年份、刊号标识与截稿发刊时间
  T:edition.issueLabel/volume/dateline/updatedUtc=报头左右报耳显示的期号印章、卷号与发稿地印记
  T:announcement.text/href=页面顶部的快讯公告黑条，text 留空即隐藏
  T:indices[]=报头下方的实时行情基准磁带条（ticker、label、value、change、direction 为 up/down/flat）
  T:desks[]=四大行业频道元数据（id、code、label、shortLabel、leadBenchmark、filingSchedule、editor、editorRole、description、chartPlate）
  T:editors[]=关于页编辑部名录（name、role、bureau、beat）
  T:nav[]=报头主导航链接
  T:cta.primary/secondary=报头与首屏主副行动按钮文案与链接
  T:social[]=页脚订阅源与外部状态页链接（internal 区分站内 RSS 与外部链接）
  T:footer.blurb/columns[]=页脚社论简介与三列目录链接
  T:payments.currency/symbol=订阅结算币种与货币符号
  T:payments.links.{free-wire,pro-desk,team-10}=各档订阅方案的外部在线结账链接（如 Stripe Payment Link 或 Lemon Squeezy）；留空时 BuyButton 自动跳到 /contact/?plan=档位ID&billing=计费周期
  T:formEndpoint=免费晨报订阅框与联系页表单的 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=报道与法律 Markdown 正文中指向这些域名的外链在构建期自动附加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告脚本、不生成 /ads.txt；填了才在开启了 slot 的位置渲染广告并生成 /ads.txt
  T:ads.slots.frontpage/story=首页与报道详情页各自的广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:stories 在 src/content/stories/*.md，示例 8 篇（覆盖 maritime、energy、silicon、policy 四个频道），自动生成 /stories/[slug]/、/desks/[desk]/ 与 /stories/rss.xml；字段 dispatchCode、title、deck、summary、desk、deskLabel、dateline、filedAt、date、updated?、author、authorRole、readMinutes、featured、leadStory、wireBullets[固定3条核实要点]、marketDelta{ticker,label,value,change,direction}、keyMetric{label,value,context}、chartPlate(freight-curve/wafer-ledger/hvdc-load/strait-density)、chartCaption、sources[]、draft
  T:editions 在 src/content/editions.json（file loader），示例 6 期，驱动 /briefings/ 每日晨报归档与首页最新一期速览框；字段 id、issueNumber、date、filedUtc、headline、editorNote、leadDesk、readMinutes、dispatchCount、topIndicators[]{ticker,value,change,direction}、highlights[]{desk,deskLabel,title,summary,storySlug}、sponsorLine
  T:tiers 在 src/content/tiers.json（file loader），示例 3 档（free-wire、pro-desk、team-10），驱动 /subscribe/ 价格卡片、月付年付切换与 BuyButton.astro；字段 id、code、name、seatsLabel、monthlyPrice、annualMonthlyPrice、annualTotal、unitNote、blurb、features[]、ctaLabel、featured、order
  T:faq 在 src/content/faq.json（file loader），示例 7 条，驱动首页、订阅页与招商页的折叠问答及 FAQPage 结构化数据；字段 id、question、answer、on[home/subscribe/advertise]
  T:legal 在 src/content/legal/*.md，示例 3 篇（privacy、terms 含行情与政策报道非投资顾问免责声明、refund 含 14 天年付退款政策），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.12 或更新版本）。
  [STEP] 3 改 src/site.config.ts，填好刊名、口号、描述、正式域名、邮箱、行情指数条、频道与编辑名录、订阅收款或表单链接；随后运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的行业报道 stories、晨报归档 editions、订阅档位 tiers、FAQ 与三篇法律条款 legal，字段严格照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何 Morningwire 虚构指数、虚构报道或演示邮箱残留。
  [STEP] 6 运行 npm run check、npm run build 和 npm run check:site，三个命令都必须 0 错全部通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页三档阅读预算切换、频道筛选、晨报归档、订阅年付月付切换与联系单，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成刊名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，绝不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/desks/、/briefings/、/subscribe/、/stories/rss.xml、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 类型与模板检查通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 静态构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品站自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非行业新闻门户或晨报资讯媒体 then 建议用户改选仓库里更契合的模板，如 quill 个人博客与深度评论杂志、lumen SaaS 产品官网、atelier 工作室顾问接单站、cohort 课程训练营、manual 技术文档站、shelf 实物电商独立站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
