::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-BENCHMARK]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:benchmark, kind:测评比价排行榜与参数对比数据站, demo_brand:Scalebench, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 benchmark 模板，测评比价排行榜、参数对比与结构化数据站。示例品牌 Scalebench 以及里面的十款参评产品、跑分数字、账单金额、团队成员全部是虚构的，示例文字为英文。
  T:读这本书的是用户自己的 AI。用户只说要测评或对比什么领域，怎么改配置、怎么换数据、怎么上线由你照本书执行。
  T:这类站的赚钱方式有四种，分别是高意向联盟推广佣金（affiliateUrl 自动带 sponsored 属性与合规披露）、原始数据包订阅（Raw Dataset Pro）、优先复测与分类赞助位（读取 payments.links）、以及可选的谷歌展示广告（ads.adsenseClient）。
  T:所有站点级信息（站名、正式域名、邮箱、公司主体、测试环境说明、联盟披露文案、导航、收款链接、广告账号）都在 src/site.config.ts；所有参评产品、深度报告、套餐、团队与法律条文都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；改成正式域名后自动放开收录。
  T:结构化数据只输出客观的 Dataset、ItemList、TechArticle 与 FAQPage，绝不输出伪造用户星级的 aggregateRating。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己领域的真实测评对比站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能正常打开首页与排行榜
  DONE_WHEN: 线上可访问，README 上线前必换逐条清零，联盟披露清晰合规，用户看过并确认

::BOUNDARY{never:让示例里虚构的十款产品、跑分延迟、价格、读者规模、团队人名上线|scope:permanent}
::BOUNDARY{never:替用户编造未经实测或未经核实的产品参数、跑分、认证说法或用户星级 aggregateRating|scope:permanent}
::BOUNDARY{never:删掉必备合规页 about contact privacy terms refund 或隐藏联盟佣金披露提示|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本仅在用户填写 adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何私有密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，站名、一句话定位、测评对比细分领域、正式域名、联系邮箱；联盟链接、收款链接、广告 ID 有就填，没有就留空，留空的位置会自动回退或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再改 src/content 下的内容文件；若细分分类变了，同步更新 src/content.config.ts 的分类枚举|source:本书}
::RULE{content_as_files then 新增一款参评产品就在 src/content/contenders 下新建一个 md 文件，字段照现有文件填写；字段不合 schema 构建会直接指出具体文件与字段|source:本书}
::RULE{real_only then 测评数据只写用户实测或官方公开可查的真实数据；宁可先上线 4 到 6 款真测评，也不要凑假数据|source:本书}
::RULE{links then 所有站外链接新窗口打开并带 noopener；联盟推广链接填在 affiliateUrl 字段或把域名加入 affiliateHosts，确保带 sponsored 属性|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/contenders/*.md
  T:src/content/reports/*.md
  T:src/content/plans/*.json
  T:src/content/team/*.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/content.config.ts（分类 categories 与许可证 licenses 枚举）
  T:src/styles/global.css（顶部 @theme 改配色和字体）
  T:public/favicon.svg
  T:public/og.png（修改 scripts/make-og.mjs 后运行 npm run og 重新生成）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=站点或实验室名称，用于页眉、标题、政策与结构化数据
  T:tagline=一句话口号，用于首页大标题、分享图与标题后缀
  T:description=默认 meta description（建议 120 到 160 字符）
  T:url=正式站点网址，无末尾斜杠；还是 example.com 时全站 noindex 且 robots.txt 写 Disallow
  T:lang=页面语言代码
  T:email=主联系邮箱，用于联系页、法律页 {{site.email}} 占位符与表单 mailto 回退
  T:emails{methodology,partnerships,corrections}=联系页展示的分部门邮箱，留空则隐藏对应卡片
  T:company{legalName,address,founded}=运营主体全称、地址与成立年份
  T:harness{cycle,version,runsPerPoint,confidenceLevel,cpu,memory,storage,network,kernel,repoUrl}=当前基准测试环境参数，页眉状态条、页脚和方法论页都读这里
  T:disclosure{banner,shortNote}=全站联盟佣金与编辑独立性披露文案
  T:affiliateHosts[]=Markdown 正文里指向这些域名的外链自动加 rel=sponsored noopener
  T:social[]=页脚社交与代码仓库链接，自动新窗口打开
  T:nav[]=顶部主导航菜单
  T:cta{primary,secondary}=页眉右侧行动按钮
  T:footer{blurb,columns[]}=页脚简介与四栏导航链接
  T:payments{currency,symbol,links}=商业套餐与赞助位收款链接，键名对应 src/content/plans/*.json 的 id，留空则跳到联系页
  T:formEndpoint=联系表单 POST 接口地址，留空则自动用访客邮件客户端发送
  T:ads{adsenseClient,slots}=Google AdSense 发布商 ID 与广告位 ID，留空则不输出任何广告代码也不生成 /ads.txt

::MODULE{CONTENT|title:内容集合}
  T:contenders 在 src/content/contenders/*.md，示例 10 条，字段 name、tagline、summary、category、license、awardBadge?、versionTested、runHash、testedAt、四项子评分（speedScore、costScore、reliabilityScore、opennessScore，0 到 100）、14 项实测维度（p50Ms、p50CiMs、p99Ms、p99CiMs、coldStartMs、throughputOps、costPerMillion、idleFloorMonthly、egressPerGb、uptimePct、durabilityRpo、replicationRegions、selfHostable、wireProtocol、exportFormat）、vendorUrl、affiliateUrl?、bestFor、avoidIf、pros[]、tradeoffs[]、workloadCurve[4]、pricingModel、正文=深度实测分析
  T:reports 在 src/content/reports/*.md，示例 4 条，字段 title、description、date、updated?、author(ref team)、figure(burst-cliff/quorum-tail/cost-multiplier/nvme-queue)、keyFinding、contendersTested(ref[] contenders)、tags[]、draft
  T:plans 在 src/content/plans/*.json，示例 3 条，字段 id、kind(dataset/audit/sponsorship)、name、blurb、monthly、annual、unit、deliverables[]、cta、featured、firewallNote、order
  T:team 在 src/content/team/*.json，示例 4 条，字段 name、role、specialty、bio、order
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{company.legalName}}、{{company.address}}
  T:faq 在 src/content/faq.json（file loader），示例 7 条，字段 question、answer、on[](methodology/advertise)

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），记录下来。
  [STEP] 2 在项目目录确认依赖已装好（npm install），Node 版本需 22.23.4 或更新。
  [STEP] 3 修改 src/site.config.ts，填入站名、口号、描述、正式 url、邮箱、公司信息、测试环境说明、收款链接与广告账号。
  [STEP] 4 替换 src/content/contenders 等目录下的示例文件为用户领域的真实测评内容；若默认参评产品文件名变了，同步更新 src/components/LeaderboardWorkbench.astro 与 src/pages/compare.astro 里的默认预选 slug。
  [STEP] 5 对照 README.md 的「上线前必换」逐项清理虚构数据，修改站名或口号后运行 npm run og 重新生成 public/og.png。
  [STEP] 6 运行 npm run build 与 npm run check:site，确认两项全部 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户确认首页权重重排、单品测评页与对比矩阵。
  [STEP] 8 上线准备，把 wrangler.jsonc 的 name 改成英文小写连字符站名；引导用户在 Cloudflare 后台用 Edit Cloudflare Workers 模板创建令牌并获取账号 ID，在终端设置环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，绝不写进文件。
  [STEP] 9 运行 npm run deploy 构建并部署到 Cloudflare Workers，打开返回的 workers.dev 地址核对。
  [STEP] 10 绑定正式域名，域名在同一 Cloudflare 账号下时可在 wrangler.jsonc 添加 routes（pattern 填域名且 custom_domain 设为 true）后再次运行 npm run deploy，或在后台 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名访问首页、/leaderboard/、一篇 /reviews/ 详情页、/robots.txt 与 /sitemap-index.xml，确认 robots.txt 已放开收录。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的内容文件与字段，核对 src/content.config.ts 的 schema 与引用 slug 是否存在|部署报认证错误 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，确认令牌基于 Edit Cloudflare Workers 模板创建|用户要的站型并非测评对比排行榜 then 提示用户改选更匹配的模板，例如 radar 导航目录站、lumen SaaS 产品官网、quill 博客杂志、cohort 课程社区、manual 文档站或 shelf 电商独立站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
