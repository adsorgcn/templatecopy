::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-LEDGER]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:ledger, kind:B2B SaaS、金融计费与 API 产品官网（浅色）, demo_brand:Clearbook, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 ledger 模板，B2B SaaS、金融计费与 API 产品官网（浅色），是深色 lumen 的浅色棉纸账本搭档。示例品牌 Clearbook 和里面所有公司名、人名、数字、证言都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：卖 SaaS 订阅、API 用量阶梯套餐和企业年框合同（价格页套餐按钮读 src/site.config.ts 的 payments.links，留空跳注册页；博客支持可选谷歌广告）。
  T:所有站点级信息（站名、网址、邮箱、公司名、导航、收款链接、表单地址、广告账号）都在 src/site.config.ts；结构化内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex，robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页首屏可玩的复式记账 API 沙盒与费率对账器，事件数据全在 src/content/sandbox/*.json；改成用户自己的计费或 API 产品时，按同样字段换成用户的真实业务事件。
  T:静态 API 参考页 /reference/ 读 src/content/endpoints/*.json；登录和注册页是静态表单，用户有产品后台时在 src/site.config.ts 的 app.signinAction 和 app.signupAction 填后台接口地址。
  T:首页的大标题、亮点条、信任条标题、三步结算架构文案写在 src/pages/index.astro；交易量费用测算器的阶梯公式写在 src/components/VolumeCalculator.astro。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的数字、证言、客户名、审计认证说法、人名上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，例如公司地址、客户数、延迟指标、SLA、证言评价|scope:permanent}
::BOUNDARY{never:删掉这几页 about contact privacy terms refund，谷歌广告和收款平台审核都要看|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本只在用户填了广告 ID 后由模板自己加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，站名、一句话定位、产品与计费模式、正式域名、联系邮箱；收款链接、后台登录注册地址、广告 ID 有就填，没有就留空，留空的位置不会出错或乱显示|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再换 src/content 内容，最后按需改首页固定文案；通用组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 加一条内容就在对应目录新建一个文件，字段照同目录已有文件的结构写；字段不对构建会报错，照报错补|source:本书}
::RULE{real_only then 内容只写用户给的或用户确认过的；用户还没有客户案例或数据时，先删掉虚构案例只上真内容，宁少勿假|source:本书}
::RULE{links then 指向别的网站的链接新窗口打开且带 noopener；联盟和付费推荐链接的 rel 带 sponsored；模板已经这样处理，新加链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/sandbox/*.json
  T:src/content/endpoints/*.json
  T:src/content/plans/*.json
  T:src/content/compare.json
  T:src/content/faq.json
  T:src/content/features.json
  T:src/content/logos.json
  T:src/content/customers/*.md
  T:src/content/changelog/*.md
  T:src/content/blog/*.md
  T:src/content/team/*.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首屏标题、亮点条、三步架构段文案）
  T:src/components/VolumeCalculator.astro（交易量费用测算阶梯）
  T:src/components/Mark.astro（左上角品牌图形）
  T:public/favicon.svg
  T:scripts/make-og.mjs（改完站名和口号后运行 npm run og 重新生成 public/og.png）
  T:src/styles/global.css（顶部 @theme 改颜色和字体）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=站名或产品名，用在页眉、标题、法律页、结构化数据与 OG 分享图
  T:tagline=一句话口号，用在首页标题与 OG 分享图
  T:description=默认 meta 描述（保持 120 到 160 字符）
  T:url=站点正式网址（不带末尾斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，改成真域名后自动放开收录
  T:lang=页面语言（用于 html lang）
  T:email=主联系邮箱，用于法律页、联系页与表单 mailto 回退
  T:emails.sales/support/security=联系页分渠道邮箱，留空则隐藏该渠道
  T:company.legalName/address/founded=公司法定全称、注册地址、成立年份，用于页脚、关于页时间线、法律条款与结构化数据
  T:social[]=外部账号链接（label、href），一律新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/sales=页眉与底部行动区按钮文字和链接
  T:announcement.text/href=页眉上方公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列导航链接
  T:payments.currency/symbol=计价币种代码与货币符号
  T:payments.links.{sandbox,growth,enterprise}.{monthly,annual}=各套餐月付和年付结账链接；留空时自动回退到 /signup/?plan=…&billing=…
  T:app.signinAction/signupAction=登录与注册表单提交的后端地址；留空时提交会在页内提示联系开通
  T:formEndpoint=联系表单 POST 地址；留空时回退为打开访客邮件客户端
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站不输出任何广告脚本或标签，填写后启用博客广告位并生成 /ads.txt
  T:ads.slots.article=博客文章广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:sandbox 在 src/content/sandbox/*.json，示例 4 条，字段 order、chipLabel、eventType、description、currency、symbol、amountCents、taxRateBps、taxJurisdiction、isReversal、idempotencyPrefix、accounts{receivable,receivableName,fee,feeName,tax,taxName,payout,payoutName}
  T:endpoints 在 src/content/endpoints/*.json，示例 6 条，字段 order、method(POST/GET/WEBHOOK)、path、title、summary、status、idempotent、fields[{name,type,note}]、requestJson、responseJson、ledgerEffect
  T:plans 在 src/content/plans/*.json，示例 3 条，字段 id(对应 site.payments.links 的键)、name、blurb、monthly、annual、unit、rateNote、note?、features[]、cta、featured、contactSales、order
  T:compare 在 src/content/compare.json（file loader），示例 12 条，字段 group、feature、values{planId: true/false/文字}
  T:faq 在 src/content/faq.json（file loader），示例 6 条，字段 question、answer、on[home/pricing]
  T:logos 在 src/content/logos.json（file loader），示例 8 条，字段 name、style(serif/mono/heavy/spaced)
  T:features 在 src/content/features.json（file loader），示例 5 条，字段 title、body、engraving(6 种铜版画枚举)、size(wide/normal)、specimen[{side,account,amount}]
  T:customers 在 src/content/customers/*.md，示例 3 条，字段 company、headline、summary、industry、size、region、wordmark、cover、quote{text,name,role}、stats[{value,label}]、date
  T:changelog 在 src/content/changelog/*.md，示例 5 条，字段 title、version、date、summary、kinds[new/improved/fixed/security]
  T:blog 在 src/content/blog/*.md，示例 4 条，字段 title、description(50..200 字)、date、updated?、author(引用 team)、tags[]、cover(6 种铜版画枚举)、featured、draft
  T:team 在 src/content/team/*.json，示例 5 条，字段 name、role、bio、order
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 title、description、updated，正文支持 {{site.name}} 等配置占位符

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install。需要 Node 22.23.4 或更新。
  [STEP] 3 改 src/site.config.ts，把站名、口号、描述、正式 url、邮箱、公司主体、导航、页脚、收款链接和表单接口按用户给的信息填好，再运行 npm run og 重新生成分享大图 public/og.png。
  [STEP] 4 换内容，把 src/content 下的示例文件删掉或改写成用户产品的真实接口、套餐、文章与案例，字段照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条清理虚构数字、客户名、团队名和示例条款，清完一条勾一条。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个都要 0 错。
  [STEP] 7 运行 npm run preview，把本地预览地址给用户看首页、价格页和 API 参考页，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，在 Custom 下拉里选 Edit Cloudflare Workers 模板建令牌，再从后台复制账号 ID；两样都设成环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，绝不写进文件。
  [STEP] 9 运行 npm run deploy（先构建再上传 dist）。成功后会给一个 workers.dev 地址，打开核对。
  [STEP] 10 绑正式域名：域名已经在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；也可以让用户在后台这个 Worker 的 Settings 里加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/pricing/、/reference/、/robots.txt、/sitemap-index.xml 核对；robots.txt 不再是禁止才算正式放开收录。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 看报错里的文件和行号，多半是内容文件的字段不符合 src/content.config.ts，照报错补齐|部署报认证错误 then 核对两个环境变量，令牌要用 Edit Cloudflare Workers 模板建，账号要选对|用户要的站型跟这套模板差得远 then 告诉用户换哪一套更合适，仓库里有 radar 导航站、lumen 深色产品官网、ledger 浅色金融与 API 产品官网、quill 博客杂志、cohort 网课、manual 文档、shelf 卖货}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
