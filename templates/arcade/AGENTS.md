::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-ARCADE]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:arcade, kind:独立游戏官网、互动叙事与跑团世界观设定站、典藏版直购与媒体资料包网站, demo_brand:Clockwork Harbor, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 arcade 模板，面向独立电子游戏、互动小说、桌面跑团设定集、实体典藏盒直购页以及媒体与主播新闻资料包（Press Kit）。示例游戏 Clockwork Harbor、工作室 Saltglass Interactive Ltd.、四位主创姓名、北港地址与三档版本定价全部虚构，示例文字为英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么游戏或世界观项目网站，怎么改配置、怎么换设定档案与版本定价、怎么自检部署上线由你照本书执行。
  T:这类站的变现方式：直售无 DRM 数字版、原声音乐与电子设定集捆绑包、限量实体典藏盒，也支持跳往外部商店结账；开发日志专栏同时支持可选的谷歌广告（AdSense）。
  T:所有站点级配置（游戏名、一句话卖点、工作室名与地址、目标平台、发售窗口、公告条、导航、页脚、各版本收款链接、表单接收地址、广告 ID）集中在 src/site.config.ts；可重复的业务内容全部在 src/content 下按文件管理。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 写 Disallow；改成正式域名后重新构建自动放开收录。
  T:首页与 /world/ 的核心交互组件 WorldFieldGuide.astro 直接读取 src/content/world/*.md，提供「1.1m 退潮白昼班次」与「5.8m 大潮提灯夜班」实时切换，同步联动 DioramaSvg.astro 的矢量水位线、灯窗亮起效果以及角色证词与线索；/press/ 的 PressCopyKit.astro 直接读取 src/content/press/*.json 提供媒体一键复制。
  T:全站图形（Mark.astro 徽标、DioramaSvg.astro 的六幅多层建筑与机械矢量剖面图、scripts/make-og.mjs 生成的 1200x630 分享图）全部是本地生成式矢量图形，零外部图床或第三方字体脚本。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的游戏官网、世界观展示站或工作室项目主页，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能正常打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的游戏名 Clockwork Harbor、虚构工作室 Saltglass Interactive、虚构主创人名、演示地址或实体典藏盒编号承诺原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有的主机平台移植版本、帧率认证、实体周边材质、无条件退款天数或音乐版权买断声明|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个基础与合规页面，支付渠道与广告平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，游戏或项目名称、一句话核心卖点、工作室名称与支持平台发售时间、正式域名、联系邮箱；各版本结账链接、愿望单链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到站内预订表单或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完立刻运行 npm run og 重新生成分享图 public/og.png，再改内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删世界观条目、版本定价、开发日志、媒体一键复制块、FAQ 或法律条款都在 src/content 对应文件操作，字段严格对照同目录已有文件与 src/content.config.ts，字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 硬件最低配置、支持系统、发售窗口、实体版内容物与直播配乐授权只写用户明确确认的真实事实，没有的版本和特性如实删减，宁少勿假|source:本书}
::RULE{links then 站内页面链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，赞助或联盟域名登记在 affiliateHosts 中自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/world/*.md
  T:src/content/editions/*.json
  T:src/content/devlog/*.md
  T:src/content/press/*.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/components/HomeHero.astro（首页首屏主标题、四格技术参数与右侧预览剖面框）
  T:src/pages/editions.astro（版本页实体盒内容物拆解、对比矩阵与最低硬件配置表）
  T:src/pages/press.astro（媒体资料包页徽标展示板与直播视频授权说明）
  T:src/pages/about.astro（工作室缘起、四条创作准则与团队成员卡片）
  T:src/components/DioramaSvg.astro（六幅多层矢量建筑与装置插图）
  T:src/components/Mark.astro 和 public/favicon.svg（游戏或工作室矢量徽标）
  T:src/styles/global.css（顶部 @theme 海港暮色与黄铜提灯配色及字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=游戏或作品名称，用在页眉、标题、结构化数据、法律页与 OG 图
  T:tagline=一句话卖点口号，用在首页标题、llms.txt 与 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站自动 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主联系邮箱，用在联系页、页脚、法律条款 {{site.email}} 与表单 mailto 回退
  T:emails.press/support/legal=联系页与媒体页展示的分栏邮箱，留空即隐藏对应栏位
  T:studio.legalName/shortName/founded/address/teamSize/releaseWindow/genre/playtime/platforms[]=工作室法定名称、简称、成立年份、地址、团队规模、发售窗口、类型、流程时长与支持平台列表
  T:harborTelemetry.*=页眉与页脚展示的版本构建号与世界观基准状态文字
  T:announcement.text/href=页眉顶部的预售或试玩公告条，text 留空即隐藏
  T:nav[]=顶部主导航链接（末尾带斜杠）
  T:cta.primary/secondary/press=页眉与首屏主副行动按钮文案与链接
  T:wishlistUrl=外部愿望单链接，留空不用
  T:payments.currency/symbol=结算币种与货币符号
  T:payments.links.{standard-digital,soundtrack-bundle,collector-box}=各版本外部在线结账网址；留空时 BuyButton 自动跳转到 /contact/?edition=对应版本ID
  T:formEndpoint=联系与评测码申请表单 POST 地址；留空时自动组装结构化邮件拉起访客邮箱客户端
  T:social[]=页脚外部社区与频道链接（label、href），自动新窗口打开
  T:footer.blurb/columns[]=页脚简介与四列导航链接
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码且不生成 /ads.txt；填了才在开发日志文末加载广告位并生成 /ads.txt
  T:ads.slots.devlog=开发日志详情页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:world 在 src/content/world/*.md，示例 6 条，驱动首页与 /world/ 的双态图鉴切换器，字段 code、title、category(Locations/Cast/Contraptions)、roleOrDeck、summary、coordinates、diorama(lock-station/bell-tower/cast-ivo/cast-senna/escapement/hydrophone)、lowTide{shiftTime,waterLevel,accessState,alibiOrReading,clueUnlocked}、highTide{shiftTime,waterLevel,accessState,alibiOrReading,clueUnlocked}、order、正文=详细设定
  T:editions 在 src/content/editions/*.json，示例 3 条（standard-digital、soundtrack-bundle、collector-box），驱动首页与 /editions/ 版本卡片和 BuyButton.astro，字段 id(对应 site.payments.links 的键)、code、name、subtitle、price、format、deliveryNote、badge、includes[]、ctaLabel、featured、order
  T:devlog 在 src/content/devlog/*.md，示例 4 条，驱动 /devlog/ 列表、详情页与 /devlog/rss.xml，字段 title、description、date、updated?、dispatchCode、author、authorRole、readingTime、diorama、tags[]、featured、draft
  T:press 在 src/content/press/*.json，示例 4 条，驱动 /press/ 的记者一键复制台 PressCopyKit.astro，字段 id、code、title、usageHint、copyText、order
  T:faq 在 src/content/faq.json（file loader），示例 8 条，驱动折叠问答 FaqAccordion.astro 与 FAQPage 结构化数据，字段 id、category、question、answer、on[home/editions/press/faq]
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms 含直播与视频变现许可、refund 含数字退款与实体盒补发规则），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{studio.legalName}}、{{studio.shortName}}、{{studio.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22 或更新版本）。
  [STEP] 3 改 src/site.config.ts，填好游戏名、卖点口号、描述、正式域名、邮箱、工作室信息与支持平台、收款链接；再核对 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的世界观条目、版本定价、开发日志、媒体一键复制块、FAQ 和三份法律条款，并同步更新 /editions/ 的硬件配置表与 /about/ 的团队成员，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构工作室、虚构主创姓名或演示配置残留。
  [STEP] 6 依次运行 npm run check、npm run build、npm run check:site，三个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页、世界观高低潮切换台、版本购买按钮、媒体一键复制台与联系表单，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成项目名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/world/、/editions/、/press/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 类型校验通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建或类型校验报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非游戏或世界观作品展示站 then 建议用户改选仓库里更契合的模板，如 lumen SaaS 软件产品官网、shelf 实物电商独立站、quill 博客杂志专栏、manual 产品技术文档站、atelier 工作室顾问接单站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
