::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-LINEN]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:linen, kind:诊所康养律所顾问与本地预约门店, demo_brand:Birchroom, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 linen 模板，面向诊所、物理治疗与康养工作室、牙科门诊、心理咨询室、律所顾问及本地一对一预约门店。示例品牌 Birchroom 和里面所有执业医师姓名、注册号、毕业院校、收费、报销档位、地址、科普文字都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：单次预约转化（跳外部预约系统或内置预约表单）、多次疗程卡与礼品卡直售（读配置里的收款链接）、以及居家科普指南带来的本地搜索流量与可选广告位。
  T:所有站点级信息（店名、网址、邮箱、电话、地址、营业时间、导航、预约系统链接、次卡收款链接、广告）都在 src/site.config.ts；可重复的内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站对搜索引擎不收录，robots.txt 也是禁止；换成正式域名后自动放开。
  T:首页与预约页的分诊与自付费用估算器由 src/content/triage.json 驱动，关联 src/content/treatments 和 src/content/team；非医疗门店（如律所或咨询室）可以把部位改成业务领域，把报销档位改成顾问档位或会员折扣。
  T:全站插画（解剖运动图、人物植物纹章、四间诊室透视图、街区地图）都是本地内联 SVG；用户有真实门店或团队照片时，可把图片放进 public 并在对应页面替换。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的预约门店或专业机构网站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的医师或顾问姓名、注册编号、学位院校、医疗承诺、收费和地址上线|scope:permanent}
::BOUNDARY{never:替用户编造执业资质、治愈率、患者评价、无障碍设施或门店没提供的服务|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几页，预约信任、广告与收款平台审核都要看|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本只在用户填了广告 ID 后由模板自己加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，门店或机构名、一句话定位、服务领域、正式域名、联系邮箱；预约系统链接、次卡收款链接、广告 ID 有就填，没有就留空，留空的收款按钮和广告位不会显示|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再动 src/content 内容；组件和页面代码能不碰就不碰|source:本书}
::RULE{content_as_files then 加一条服务、团队成员、次卡或科普指南就在对应目录新建一个文件，字段照同目录已有文件的结构写；字段不对构建会报错，照报错补|source:本书}
::RULE{real_only then 执业人员、资质编号、收费与场地说明只写用户给的或用户确认过的；用户还没有很多内容时，先上少量真内容，宁少勿假|source:本书}
::RULE{links then 指向别的网站的链接新窗口打开且带 noopener；联盟和付费推荐链接的 rel 带 sponsored nofollow noopener；模板已经这样处理，新加链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/triage.json
  T:src/content/treatments/*.md
  T:src/content/team/*.md
  T:src/content/packages/*.json
  T:src/content/guides/*.md
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/styles/global.css（顶部 @theme 改颜色和字体）
  T:public/favicon.svg
  T:public/og.png（改完站名和口号运行 npm run og 重新生成，脚本在 scripts/make-og.mjs）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=门店或机构简称，用在页眉、标题、分享图、政策和结构化数据
  T:tagline=一句话口号，用在首页标题和 OG 分享图
  T:description=默认 meta 描述
  T:url=正式域名，无尾斜杠；还是 example.com 时全站 noindex、robots 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签
  T:locale=日期和金额格式区域
  T:email=主联系邮箱（联系页、页脚、政策正文里的 {{site.email}}、表单邮件回退）
  T:phone=前台电话，留空就不显示
  T:emails{bookings,billing}=预约邮箱与票据邮箱，留空自动回退到 email
  T:company{legalName,address,neighbourhood,founded,registrationNote}=法人全称、地址、所在街区、创立年份、执业与票据说明
  T:cancellationHours=免费改期或取消的小时数，预约页和退改政策里的 {{site.cancellationHours}} 读它
  T:hours[]=每周营业时间表（days、time、note）
  T:bookingUrl=外部在线预约日历链接，留空则全站预约按钮跳到内置 /book/#request-visit 预约申请表并自动带入所选项目
  T:formEndpoint=静态表单后端地址，留空则提交时打开访客邮件客户端发送预填好的预约或咨询邮件
  T:affiliateHosts[]=Markdown 里指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:social[]=社交与社区链接（label、href），新窗口打开
  T:nav[]=顶部主导航
  T:cta{primary,secondary}=主次行动按钮文案与链接
  T:announcement{text,href}=顶部日光公告条，text 留空就隐藏
  T:footer{blurb,columns[]}=页脚简介与四列导航链接
  T:payments{currency,symbol,links}=币种符号与多次卡或礼品卡收款链接（键名对应 src/content/packages 里的 id），不填链接就不显示直接收款按钮而改为前台登记
  T:ads{adsenseClient,slots.guide}=谷歌广告发布商 ID 与指南文末广告位 ID，adsenseClient 留空则全站零广告代码且不生成 /ads.txt
  T:themeColor=浏览器主题色

::MODULE{CONTENT|title:内容集合}
  T:treatments 在 src/content/treatments/*.md，示例 6 条，字段 title、summary、duration、fee、followUpFee、bodyArea、study、lead(ref team)、focusAreas[]、firstHourSteps[](3 条)、idealFor、order，正文=诊室流程说明
  T:team 在 src/content/team/*.md，示例 4 条，字段 name、role、credentials、registrationId、summary、clinicalFocus[]、languages[]、room、yearsPractising、portrait、education[]、order，正文=执业经历与理念
  T:triageRegions 与 coverageTiers 同在 src/content/triage.json，regions 字段 id、label、shortTag、promptNote、treatment(ref treatments)、checklist[](3 条)、mapHotspot{cx,cy,r}；coverageTiers 字段 id、label、shortLabel、coverageRate(0 到 1)、note
  T:packages 在 src/content/packages/*.json，示例 3 条，字段 id、name、sessions、price、savingsNote、validity、summary、perks[]、ctaLabel、featured、kind(package/voucher)、order
  T:guides 在 src/content/guides/*.md，示例 5 条，字段 title、description、date、updated?、bodyArea、study、author(ref team)、routineMinutes、equipment、keyTakeaways[](3 条)、draft，正文=居家练习步骤
  T:faq 在 src/content/faq.json，示例 8 条，字段 question、answer、on[](home 或 book)
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 title、description、updated，正文支持 {{site.name}} 等记号自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install。需要 Node 22.23.4 或更新。
  [STEP] 3 改 src/site.config.ts，把店名、口号、描述、url、邮箱、电话、地址、营业时间、预约链接、次卡收款链接按用户给的填好。
  [STEP] 4 换内容，把 src/content 下的示例诊疗项目、团队成员、分诊配置、次卡、指南和政策改成用户机构的真实内容，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保不留任何虚构医师资质或虚假场地说明，并运行 npm run og 重绘分享图。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个都要 0 错。
  [STEP] 7 运行 npm run preview，把本地地址给用户核对首页分诊估算器、服务详情页和预约页，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选 Edit Cloudflare Workers 模板建令牌，再复制账号 ID；两样都设成环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（先构建再上传 dist）。成功后会给一个 workers.dev 地址，打开核对。
  [STEP] 10 绑正式域名：域名已经在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；也可以让用户在后台这个 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一个服务内页、/book/、/robots.txt、/sitemap-index.xml 核对；robots.txt 不再是 Disallow 才算放开收录。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 看报错里的文件和行号，多半是 src/content 下某个文件的字段或引用 id 不符合 src/content.config.ts，照报错补齐|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，令牌要用 Edit Cloudflare Workers 模板创建|用户要的站型跟预约门店差得远 then 告诉用户换更合适的一套，比如卖实物用 shelf、软件产品官网用 lumen、博客杂志用 quill、课程用 cohort、技术文档用 manual、工具导航用 radar}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
