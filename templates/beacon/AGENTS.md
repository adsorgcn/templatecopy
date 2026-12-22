::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-BEACON]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:beacon, kind:系统状态监控、安全合规信任中心与基础设施 SaaS 官网（浅色）, demo_brand:Watchpost, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 beacon 模板，适用于系统可用性监控、公开状态页（Status Page）、安全合规信任中心（Trust Center）与基础设施 SaaS 产品官网。示例品牌 Watchpost 及站内所有公司名、人名、节点指标、故障复盘与安全审计认证均为虚构演示，示例文字为英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：卖监控或基础设施 SaaS 订阅套餐、签企业级合规年框合同（价格页套餐按钮读 src/site.config.ts 的 payments.links，留空跳注册页；技术博客支持可选谷歌广告）。
  T:所有站点级信息（站名、网址、邮箱、公司名、导航、收款链接、表单地址、广告账号）都在 src/site.config.ts；结构化内容都在 src/content 下，按文件校验。
  T:网址还是 https://example.com 时，全站自动输出 noindex，robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页首屏与 /status/ 页的 90 天多区域心跳拨盘和故障升级演练器组件是 src/components/HeartbeatScrubber.astro，区域与历史降级日数据全在 src/content/probes.json；改成用户自己的监控或基础设施产品时，换成用户的真实服务与可用性数据。
  T:公开状态页 /status/ 读 src/content/services.json 和 src/content/incidents/*.json；安全合规信任中心 /trust/ 读 src/content/controls.json 和 src/content/subprocessors.json，审计报告卡片、加密说明与漏洞披露政策写在 src/pages/trust.astro。
  T:探测间隔与 SLA 误差预算计算器写在 src/components/CheckCalculator.astro；登录和注册页是静态表单，用户有后台接口时填进 src/site.config.ts 的 app.signinAction 和 app.signupAction。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」特别是 /trust/ 安全合规声明逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的安全审计认证、合规徽章、PGP 指纹、分处理商、SLA 数字、故障记录、客户名或人名上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，特别是 ISO 认证、审计报告、加密机制、可用率 SLA、客户数与证言|scope:permanent}
::BOUNDARY{never:删掉这几页 about contact privacy terms refund，谷歌广告和收款平台审核都要看|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本只在用户填了广告 ID 后由模板自己加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，站名、一句话定位、核心产品与套餐计费模式、正式域名、联系邮箱；收款链接、真实合规资质、后台登录注册地址、广告 ID 有就填，没有就留空或删掉虚构演示项|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再换 src/content 内容并清理 src/pages/trust.astro 的虚构合规样本，最后按需微调首页文案；通用组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 加一条内容就在对应目录新建文件或在对应 JSON 数组加一项，字段照已有结构写；字段不对构建会报错，照报错补|source:本书}
::RULE{real_only then 内容只写用户给的或用户确认过的；用户还没有某项安全认证或客户名单时，必须删掉虚构认证和虚构客户，宁少勿假|source:本书}
::RULE{links then 指向别的网站的链接新窗口打开且带 noopener；联盟和付费推荐链接的 rel 带 sponsored；模板已经这样处理，新加链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/probes.json
  T:src/content/services.json
  T:src/content/incidents/*.json
  T:src/content/controls.json
  T:src/content/subprocessors.json
  T:src/content/plans/*.json
  T:src/content/compare.json
  T:src/content/faq.json
  T:src/content/features.json
  T:src/content/logos.json
  T:src/content/changelog/*.md
  T:src/content/blog/*.md
  T:src/content/team/*.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/trust.astro（信任中心审计报告卡片、加密说明与漏洞披露政策）
  T:src/pages/status.astro（公开状态页区域节点表与状态文案）
  T:src/pages/index.astro（首屏标题、状态概览卡片、各段导语）
  T:src/components/CheckCalculator.astro（探测频率与套餐推荐阈值）
  T:src/components/Mark.astro 与 public/favicon.svg（品牌图形）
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
  T:emails.sales/support/security=联系页与信任中心分渠道邮箱，留空则隐藏该渠道
  T:company.legalName/address/founded=公司法定全称、注册地址、成立年份，用于页脚、关于页时间线、法律条款与结构化数据
  T:social[]=外部账号链接（label、href），一律新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/sales=页眉与底部行动区按钮文字和链接
  T:announcement.text/href=页眉上方公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列导航链接
  T:payments.currency/symbol=计价币种代码与货币符号
  T:payments.links.{starter,quorum,enterprise}.{monthly,annual}=各套餐月付和年付结账链接；留空时自动回退到 /signup/?plan=…&billing=…
  T:app.signinAction/signupAction=登录与注册表单提交的后端地址；留空时提交会在页内提示联系开通
  T:formEndpoint=联系表单 POST 地址；留空时回退为打开访客邮件客户端
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站不输出任何广告脚本或标签，填写后启用博客广告位并生成 /ads.txt
  T:ads.slots.article=博客文章广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:probes 在 src/content/probes.json（file loader），示例 4 个区域，字段 id、label、pops、sla90d、baseLatencyMs、jitterSeed、checksPerDay、tlsDaysRemaining、degradedDays[{day,dateLabel,incidentId,uptimePct,p95Ms,failedChecks,headline,summary,timeline[{time,stage,detail}]}]
  T:services 在 src/content/services.json（file loader），示例 6 个监控服务面，字段 id、name、group、status(operational/degraded)、uptime90d、p50Ms、p95Ms、intervalSec、quorumSpec、note
  T:incidents 在 src/content/incidents/*.json，示例 4 条复盘档案，字段 order、code、title、dateLabel、duration、severity(minor/degraded/advisory)、affectedServices[]、quorumVote、rootCause、remediation、timeline[{time,actor,event}]
  T:controls 在 src/content/controls.json（file loader），示例 8 条安全控制项，字段 id、domain(Cryptography/Access & Identity/Probe Isolation/Incident & Continuity)、title、specification、evidenceArtifact、cadence、status(verified/scheduled)
  T:subprocessors 在 src/content/subprocessors.json（file loader），示例 6 家分处理商，字段 id、vendor、url、purpose、dataScope、region、safeguard
  T:plans 在 src/content/plans/*.json，示例 3 条，字段 id(对应 site.payments.links 的键)、name、blurb、monthly、annual、unit、rateNote、note?、features[]、cta、featured、contactSales、order
  T:compare 在 src/content/compare.json（file loader），示例 12 条，字段 group、feature、values{planId: true/false/文字}
  T:faq 在 src/content/faq.json（file loader），示例 7 条，字段 question、answer、on[home/pricing]
  T:logos 在 src/content/logos.json（file loader），示例 8 条，字段 name、style(serif/mono/heavy/spaced)
  T:features 在 src/content/features.json（file loader），示例 4 条，字段 code、title、body、diagram(6 种技术图枚举)、size(wide/normal)、telemetry[{status,label,value}]
  T:changelog 在 src/content/changelog/*.md，示例 5 条，字段 title、version、date、summary、kinds[new/improved/fixed/security]
  T:blog 在 src/content/blog/*.md，示例 4 条，字段 title、description(50..200 字)、date、updated?、author(引用 team)、tags[]、cover(6 种技术图枚举)、featured、draft
  T:team 在 src/content/team/*.json，示例 5 条，字段 name、role、bio、order
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 title、description、updated，正文支持 {{site.name}} 等配置占位符

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），同时确认用户实际拥有的安全合规资质与真实分处理商名单。
  [STEP] 2 在项目目录运行 npm install。需要 Node 22.23.4 或更新。
  [STEP] 3 改 src/site.config.ts，把站名、口号、描述、正式 url、邮箱、公司主体、导航、页脚、收款链接和表单接口按用户给的信息填好，再运行 npm run og 重新生成分享大图 public/og.png。
  [STEP] 4 换内容，把 src/content 下的监控服务、控制项、分处理商、套餐、文章和团队换成用户的真实数据，并在 src/pages/trust.astro 删除任何未实际取得的安全审计认证样本，字段照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条清理虚构合规声明、SLA 数字、客户名、团队名和示例法律条款，清完一条勾一条。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个都要 0 错。
  [STEP] 7 运行 npm run preview，把本地预览地址给用户看首页、/status/、/trust/ 和 /pricing/，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，在 Custom 下拉里选 Edit Cloudflare Workers 模板建令牌，再从后台复制账号 ID；两样都设成环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，绝不写进文件。
  [STEP] 9 运行 npm run deploy（先构建再上传 dist）。成功后会给一个 workers.dev 地址，打开核对。
  [STEP] 10 绑正式域名：域名已经在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；也可以让用户在后台这个 Worker 的 Settings 里加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/status/、/trust/、/pricing/、/robots.txt、/sitemap-index.xml 核对；robots.txt 不再是禁止才算正式放开收录。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 看报错里的文件和行号，多半是内容文件的字段不符合 src/content.config.ts，照报错补齐|部署报认证错误 then 核对两个环境变量，令牌要用 Edit Cloudflare Workers 模板建，账号要选对|用户要的站型跟这套模板差得远 then 告诉用户换哪一套更合适，仓库里有 radar 导航站、lumen 深色产品官网、ledger 浅色金融与 API 官网、beacon 状态监控与安全信任中心官网、quill 博客杂志、cohort 网课、manual 文档、shelf 卖货}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
