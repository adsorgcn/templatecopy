::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-COUNSEL]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:counsel, kind:律师事务所、会计税务所与管理咨询合伙人站, demo_brand:Alder & Vance, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 counsel 模板，面向律师事务所、会计税务师事务所与高管管理咨询合伙人机构。示例品牌 Alder & Vance（Alder & Vance LLP）以及所有合伙人姓名、执业资格、双城地址、匿名代表性案件、财务节税数字和收费标准均为虚构，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么业务站，怎么改配置、怎么换合伙人与业务内容、怎么核查行业合规声明并上线由你照本书执行。
  T:这类站的变现方式：固定总价的第一阶段书面诊断备忘录（Phase I Fixed-Fee Memorandum）、带书面封顶上限的专项申报或交易执行（Capped Stage Execution）、常年法务或财税顾问包月（Monthly Advisory Retainer）以及付费合伙人咨询预约（Paid Partner Consultation）；同时客户简报专栏支持可选的谷歌广告（AdSense）。
  T:所有站点级配置（事务所名、网址、邮箱、分案台邮箱、监管披露语、档期提示、导航、页脚、付费预约链接、套餐收款链接、表单地址、广告 ID）都在 src/site.config.ts；业务内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页首屏和 /consult/ 页顶部的交互式案情分诊与固定费用卷宗（MatterTriage.astro）读取 src/content/triage.json 和 src/content/partners/*.md，实时生成初步委任备忘录（指明业务组卷号与主办合伙人、4 份利益冲突与立项必交文件、阶段固定/封顶费用与免责声明），并通过 URL 参数自动预填 /consult/ 的利益冲突审查表单。
  T:全站插图（BriefDiagram.astro 的六种法律税务架构图、PartnerSeal.astro 的六种合伙人几何篆刻纹章、scripts/make-og.mjs 生成的分享图）均为本地生成式 SVG 矢量图，零外部字体或图库依赖。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的律所、会计税务所或管理咨询机构官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能正常打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐项清完且无任何虚构执业资格或假案例残留，用户看过并确认

::BOUNDARY{never:让示例里虚构的合伙人姓名、执业证照、匿名案件金额、节税比例、收费承诺或办公地址原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有持有的律师、注册会计师、税务师执业资格或虚构胜诉结案业绩|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，行业合规审查、收款平台和广告平台审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，机构或事务所名称、一句话业务定位、核心执业领域与所在司法管辖区、正式域名、立项联系邮箱；收款链接、付费预约日历链接、表单接收地址、执业监管披露语和广告 ID 有就填，没有就留空，留空会自动退回到 /consult/ 立项页或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完检查 scripts/make-og.mjs 并运行 npm run og 更新分享图，再改 src/content 下的内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删业务领域、合伙人、代表性案例、收费方案、分诊参数或客户简报都在 src/content 对应目录操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{compliance_and_real_only then 合伙人资质、监管声明、案例指标和收费规则只写用户真实持有并确认过的内容，并在 /results/ 和 /terms/ 保留过往业绩不保证未来结果及法律税务不依赖声明（Non-Reliance Notice）|source:本书}
::RULE{links then 站内链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，赞助或合作链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/triage.json
  T:src/content/practices/*.md
  T:src/content/partners/*.md
  T:src/content/results/*.json
  T:src/content/fees/*.json
  T:src/content/compare.json
  T:src/content/faq.json
  T:src/content/briefings/*.md
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/index.astro（首页大标题、四格事务所实绩与传统按小时计费对比表文案）
  T:src/pages/about.astro（关于页四格事实、创立背景与四条执业准则）
  T:src/pages/fees.astro（60 分钟付费合伙人策略咨询卡片金额与说明）
  T:src/components/ConsultBand.astro（页尾利益冲突审查行动区标题与提示语）
  T:src/components/Mark.astro 和 public/favicon.svg（事务所徽标）
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=事务所或咨询机构简称，用在页眉、标题、引用与结构化数据
  T:tagline=一句话定位口号，用在首页标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主联络邮箱，用在联系页、页脚、政策正文 {{site.email}} 和表单 mailto 回退
  T:emails.intake/taxDesk/press/ethics=利益冲突立项台、税务申报台、媒体学术与职业道德合规台分栏邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/chambers/partnersCount/regulatoryNote=法定执业主体全称、办公地址、成立年份、执业城市时区、合伙人人数与行业监管广告披露声明
  T:docket.term/conflictTurnaround/note=页眉与立项台显示的当前档期与冲突审查时效说明
  T:social[]=外部行业名录或机构主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/fees=页眉和行动区按钮文案与链接
  T:announcement.text/href=页眉上方专项公告条，text 留空即隐藏
  T:footer.blurb/columns[]=页脚简介与四列目录链接
  T:bookingUrl=付费合伙人咨询预约日历链接；留空时自动跳到 /consult/?matter=partner-consultation
  T:payments.currency/symbol=收费币种与货币符号
  T:payments.links.{phase-one-memo,capped-execution,counsel-retainer,partner-consultation}=各收费方案在线收款链接；留空时自动跳到 /consult/?matter=对应方案ID
  T:formEndpoint=立项与联系表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在客户简报文末渲染广告位并生成 /ads.txt
  T:ads.slots.briefings=客户简报详情页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:triage 在 src/content/triage.json（单文件配置），驱动首页首屏与 /consult/ 的案情分诊与固定费用卷宗，包含 disclaimer、areas[4]（关联 partnerSlug 与 4 份立项文件清单 documents[4]）、scopes[3] 和 urgencies[2]
  T:practices 在 src/content/practices/*.md，示例 6 条，字段 code、title、shortTitle、triageArea、tagline、summary、diagram(6 种架构图之一)、leadPartner(引用 partners)、coCounsel(引用 partners[])、phaseOneFee、executionBand、turnaround、deliverables[]、stages[]{stage,title,fee,output}、order、正文=业务方法论
  T:partners 在 src/content/partners/*.md，示例 6 条，字段 name、role、chambers(London/Toronto/London & Toronto)、docketCode、seal(6 种几何印章之一)、yearsPracticing、admissions[]、languages[]、education[]、focus[]、summary、directDesk、quote、order、正文=合伙人履历
  T:results 在 src/content/results/*.json，示例 6 条，字段 docketNo、practice(引用 practices)、practiceLabel、leadPartner(引用 partners)、clientProfile、jurisdictions、title、posture、outcome、metrics[3]{label,value}、feeStructure、year、featured、order
  T:fees 在 src/content/fees/*.json，示例 3 条，字段 id(对应 site.payments.links 的键)、code、name、blurb、price(数字或 null)、priceDisplay、unit、turnaround、deliverables[]、cta、featured、order
  T:compare 在 src/content/compare.json（file loader），示例 9 条，驱动 /fees/ 治理对比表，字段 group、feature、values{phase-one-memo,capped-execution,counsel-retainer}
  T:faq 在 src/content/faq.json（file loader），示例 6 条，驱动折叠问答与 FAQPage 结构化数据，字段 question、answer、on[home/fees/consult]
  T:briefings 在 src/content/briefings/*.md，示例 4 条，字段 docketNo、title、description、date、updated?、author(引用 partners)、practice(引用 practices)、jurisdiction、tags[]、diagram、featured、draft
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.url}}、{{site.intake}}、{{site.ethics}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），记录机构名称、执业领域、所在管辖区、正式域名与邮箱。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更新）。
  [STEP] 3 改 src/site.config.ts，填好机构名、口号、描述、正式域名、邮箱、法定主体与行业监管披露语、收款或预约链接；再按实际业务更新 scripts/make-og.mjs 并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的分诊配置、业务领域、合伙人档案、代表性案例、收费方案、FAQ、客户简报和法律与不依赖条款，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构合伙人证照、虚构案件金额或演示提示语残留。
  [STEP] 6 运行 npm run check、npm run build 和 npm run check:site，三个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页分诊卷宗、合伙人页、收费页与利益冲突立项表单，按用户反馈微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，绝不写进任何代码文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一个业务页、一个合伙人页、/fees/、/consult/、/terms/、/robots.txt 和 /sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 类型与模板检查通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter、JSON 字段或合伙人引用 slug|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非律所、财税所或专业咨询机构 then 建议用户改选仓库里更契合的模板，如 atelier 设计技术工作室接单站、lumen SaaS 产品官网、quill 博客杂志、cohort 课程训练营、manual 文档站、shelf 实物电商独立站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
