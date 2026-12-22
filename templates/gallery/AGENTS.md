::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-GALLERY]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:gallery, kind:当代美术馆与商业画廊及摄影画册和限量版画空间, demo_brand:Northlight, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 gallery 模板，面向当代艺术馆、商业画廊、摄影师画册与限量编号版画印务室。示例品牌 Northlight 以及所有艺术家、策展人、展览、版画尺寸与版数、地址均为虚构，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么艺术馆、画廊或个人作品版画站，怎么改配置、怎么换展品和展览、怎么自检上线由你照本书执行。
  T:这类站的赚钱方式涵盖限量编号版画与定制画框销售、分时展览门票与私享导览预约、年度赞助人与藏家俱乐部会费，同时策展专栏文章支持可选的谷歌广告（AdSense）。
  T:所有站点级信息（馆名、网址、分桌邮箱、开放时间、导航、页脚、装裱加价、收款链接、预约链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的展览、藏品、文章、策展人、会员档位与政策都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页、收藏页与作品详情页的交互看画室（ViewingRoomConsole.astro）直接读取 src/content/works/*.md 的尺寸、价格、版数与画芯，支持 5500K 北向天窗光、3000K 暖色射灯与暗房放映厅三种灯光切换、1.75 米观众剪影真实比例对照，以及裸片、白橡木悬浮框、氧化黑铝博物馆框实时换框计价。
  T:所有图形（ArtworkPlate.astro 的六种博物馆级几何与物影版画矢量图、FloorPlan.astro 的展厅建筑平面图、CuratorMonogram.astro 的策展人印记、scripts/make-og.mjs 生成的展览海报分享图）均为本地生成式矢量图形，不依赖任何图库照片或外部资源。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的画廊、美术馆或限量版画作品站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的艺术家姓名、虚构展览、假馆藏编号、假版数或巴塞尔地址原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有授权或不存在的艺术家生平、藏品版数、免税资质或装裱材质承诺|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台和收款平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，画廊或品牌名称、一句话定位、主营展览或作品类型、正式域名、联系邮箱；收款链接、私享预约链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到联系询盘页或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删展览、版画藏品、评论文章、策展人或会员方案都在 src/content 对应目录操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 作品版数、纸张与装裱参数、门票价格和会员权益只写用户真实拥有并确认过的内容；非公益免税机构必须删掉免税捐赠表述，宁实勿假|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，赞助或联盟链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/exhibitions/*.md
  T:src/content/works/*.md
  T:src/content/essays/*.md
  T:src/content/curators/*.json
  T:src/content/tiers/*.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首页海报主标题与四格场馆概况）
  T:src/pages/visit.astro 与 src/components/FloorPlan.astro（门票档位、开放时间表与展厅平面图）
  T:src/pages/membership.astro（会员权益对比表与年度版画说明）
  T:src/pages/about.astro（场馆历史与四条策展准则）
  T:src/components/Mark.astro 和 public/favicon.svg（馆徽与图标）
  T:src/styles/global.css（顶部 @theme 配色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=画廊、美术馆或版画室名称，用在页眉、展签、标题与法律页
  T:tagline=一句话口号，用在首页标题、页脚和 OG 海报图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主接待邮箱，用在联系页、页脚、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.acquisitions/curatorial/press/legal=联系页分桌邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/hours/skylight=法定机构名、展馆地址、成立年份、开放时间与空间采光说明
  T:season.code/rooms/note=页眉与行动区显示的当前展季与开放提示
  T:social[]=外部档案与主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/patron=页眉和结尾行动区按钮文案与链接
  T:announcement.text/href=页眉上方展览通告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列目录链接
  T:bookingUrl=私享看画或导览预约链接；留空时自动跳到 /contact/?inquiry=viewing
  T:payments.currency/symbol=标价币种与货币符号
  T:payments.framingUpcharge.{unframed,oak,aluminium}=看画室三档装裱方案的加价金额
  T:payments.links.*=各版画作品、门票导览及会员方案的在线收款链接；留空时自动跳到 /contact/ 并预填所选作品、画框和报价
  T:formEndpoint=询盘表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在专栏文末渲染广告位并生成 /ads.txt
  T:ads.slots.essays=策展文章页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:exhibitions 在 src/content/exhibitions/*.md，示例 4 条（2 Current、1 Upcoming、1 Archive），字段 code、title、subtitle、summary、status、room、startDate、endDate、openingNote、curator(引用 curators)、artists[]、featuredWorks(引用 works[])、plate(6 种版画画芯之一)、featured、order、正文=策展论述
  T:works 在 src/content/works/*.md，示例 6 条，驱动看画室与收藏页，字段 accessionNo、title、artist、artistOrigin、year、medium、paperSpec、widthCm、heightCm、dimensions、editionTotal、editionAvailable、artistProofs、price、paymentKey(对应 site.payments.links 键名)、plate、room、category、defaultFrame(unframed/oak/aluminium)、summary、provenance、featured、order、正文=印制工艺与保存说明
  T:essays 在 src/content/essays/*.md，示例 4 条，字段 folioNo、title、description、date、updated?、author(引用 curators)、discipline、tags[]、plate、featured、draft
  T:curators 在 src/content/curators/*.json，示例 4 条，字段 name、role、department、yearsAtKunsthalle、geometry(skylight/plinth/meridian/folio)、bio、order
  T:tiers 在 src/content/tiers/*.json，示例 3 条（Friend、Print Patron、Benefactor），字段 id、paymentKey、code、name、price、cadence、taxDeductible、blurb、benefits[]、cta、featured、order
  T:faq 在 src/content/faq.json（file loader），示例 8 条，驱动折叠问答与 FAQPage 结构化数据，字段 id、question、answer、on[membership/visit/collection]
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{site.acquisitions}}、{{site.legal}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更新）。
  [STEP] 3 改 src/site.config.ts，填好馆名、口号、描述、正式域名、邮箱、地址开放时间、装裱加价以及收款或预约链接；再检查 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的展览、编号版画藏品、策展成员、会员档位、FAQ、评论文章和法律政策，字段严格照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构艺术家、假馆藏编号、假版数或虚构巴塞尔地址残留。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页、展览页、看画室灯光比例切换、参观平面图和联系询盘页，按用户意见微调。
  [STEP] 8 上线准备，把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名，域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一场展览详情页、/collection/ 看画室、/visit/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非画廊美术馆或摄影版画作品站 then 建议用户改选仓库里更契合的模板，如 atelier 设计技术工作室接单站、quill 博客杂志、shelf 实物电商独立站、lumen SaaS 产品官网、cohort 课程训练营}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
