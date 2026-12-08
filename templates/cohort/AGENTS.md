::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-COHORT]
[VERSION:1.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@SITE, template:cohort, kind:网课、训练营站, demo_brand:Fernstep, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 cohort 模板，网课、训练营站。示例品牌 Fernstep 和里面所有人名、数字、证言、评价都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：卖课、卖会员（课程页和价格页的报名按钮读收款链接）。
  T:所有站点级信息（站名、网址、邮箱、导航、广告、收款链接）都在 src/site.config.ts；可重复的内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站对搜索引擎不收录，robots.txt 也是禁止；换成正式域名后自动放开。
  T:课程页的每周时长滑块按课程字段自动算完成日期，加课只要把章节、时长字段填全。
  T:每门课一个收款链接，同一门课的不同开班日期共用它。
  T:试看课是文字课；要放视频，用户自己托管视频文件放 public，或接受加载第三方播放器，先问用户。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的数字、证言、评价、认证说法、人名上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，例如公司地址、用户数、收入、评价|scope:permanent}
::BOUNDARY{never:删掉这几页 about contact privacy terms refund，谷歌广告和收款平台审核都要看|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本只在用户填了广告 ID 后由模板自己加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，站名、一句话定位、内容领域、正式域名、联系邮箱；广告 ID、联盟链接、收款链接有就填，没有就留空，留空的位置不会显示|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再动内容；组件和页面代码能不碰就不碰|source:本书}
::RULE{content_as_files then 加一条内容就在对应目录新建一个文件，字段照同目录已有文件的结构写；字段不对构建会报错，照报错补|source:本书}
::RULE{real_only then 内容只写用户给的或用户确认过的；用户还没有内容时，先上少量真内容，宁少勿假|source:本书}
::RULE{links then 指向别的网站的链接新窗口打开；联盟和付费推荐链接的 rel 带 sponsored；模板已经这样处理，新加链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/courses/*.md
  T:src/content/lessons/<course>/*.md
  T:src/content/teachers/*.md
  T:src/content/paths/*.md
  T:src/content/posts/*.md
  T:src/content/testimonials/*.json
  T:src/content/faqs/*.md
  T:src/content/plans/*.json
  T:src/content/legal/*.md
  T:src/styles/global.css (@theme colours and fonts only)
  T:public/favicon.svg
  T:npm run og (scripts/make-og.mjs) to redraw public/og.png after renaming

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:url=site address; while it is https://example.com every page outputs noindex and robots.txt disallows everything; astro.config reads it
  T:name=school/brand name
  T:tagline=short line for titles/footer/OG
  T:description=default meta description
  T:hero.eyebrow/title/accent/lead=home headline (accent gets the dashed coral underline); also used by npm run og
  T:lang / locale / currency=html lang, date and price formatting
  T:founded=year shown in footer and JSON-LD
  T:email=contact address (contact page, legal tokens, footer)
  T:formEndpoint=optional POST backend for the contact form; empty = mailto fallback
  T:payments.checkoutUrl=default payment link for every enrol/buy button (courses/paths/plans can override with their own checkout)
  T:payments.note=small print under buy buttons
  T:payments.refundDays=refund window, fills %REFUND_DAYS% in content and the pricing table
  T:cohort.seats=default seats per cohort
  T:cohort.defaultHoursPerWeek=planner fallback when a course has no hoursPerWeek
  T:cohort.accessMonths=months recordings stay open (planner copy, pricing lead)
  T:ads.adsenseClient=empty prints nothing; filled loads the ad script, renders AdSlot and generates /ads.txt
  T:ads.slots.article / ads.slots.lesson=ad unit ids for journal posts and free lessons
  T:affiliateNote=disclosure shown under sponsored kit links
  T:nav=header navigation
  T:headerCta=header button
  T:footer.blurb / footer.columns=footer text and link columns
  T:social=external profiles (open in new tab)

::MODULE{CONTENT|title:内容集合}
  T:courses 在 src/content/courses/*.md，示例 6 条，字段 title、summary、track、level(beginner/intermediate/advanced)、teacher(ref)、price、checkout?、weeks、hoursPerWeek?、schedule、seats?、cohorts[start, seatsLeft]、outcomes[]、audience[]、notFor[]、kit[name, note, href?, sponsored]、chapters[title, summary, lessons[title, minutes, preview?]]、featured、order、body=Why this course
  T:lessons 在 src/content/lessons/<course>/<lesson>.md，示例 3 条，字段 title、description、course(ref)、chapter、minutes、body=lesson text
  T:paths 在 src/content/paths/*.md，示例 3 条，字段 title、summary、outcome、courses(ref[])、price、checkout?、order、body
  T:teachers 在 src/content/teachers/*.md，示例 4 条，字段 name、role、location、short、links[label, href]、order、body=bio
  T:posts 在 src/content/posts/*.md，示例 4 条，字段 title、description、pubDate、updatedDate?、author(ref teachers)、tags[]、draft
  T:testimonials 在 src/content/testimonials/*.json，示例 7 条，字段 quote、name、role、course(ref)、cohort、result?、order
  T:faqs 在 src/content/faqs/*.md，示例 9 条，字段 question、show[home/pricing/course]、order、body=answer
  T:plans 在 src/content/plans/*.json，示例 3 条，字段 name、blurb、price、pricePrefix?、interval、features[]、cta、action(checkout//path)、checkout?、featured、order
  T:legal 在 src/content/legal/*.md，示例 3 条，字段 title、description、updated、order、body (supports %SITE_NAME% %SITE_EMAIL% %SITE_URL% %REFUND_DAYS% tokens)

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install。需要 Node 22.23.4 或更新。
  [STEP] 3 改 src/site.config.ts，站名、口号、描述、url、邮箱、导航、页脚、社交账号，变现相关的按用户给的填。
  [STEP] 4 换内容，把示例内容文件删掉或改写成用户领域的真内容，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条清，清完一条勾一条。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个都要 0 错。
  [STEP] 7 运行 npm run preview，把本地地址给用户看首页和一个内页，按用户意见改。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，在 Custom 下拉里选 Edit Cloudflare Workers 模板建令牌，再从后台复制账号 ID；两样都设成环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进文件。
  [STEP] 9 运行 npm run deploy（先构建再上传 dist）。成功后会给一个 workers.dev 地址，打开核对。
  [STEP] 10 绑正式域名：域名已经在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，值为 [{ "pattern": "用户的域名", "custom_domain": true }]，再运行一次 npm run deploy；也可以让用户在后台这个 Worker 的 Settings 里加 Custom Domain。
  [STEP] 11 用正式域名打开首页、一个内页、/robots.txt、/sitemap-index.xml 核对；robots.txt 不再是禁止才算放开收录。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 看报错里的文件和行号，多半是内容文件的字段不符合 src/content.config.ts，照报错补齐|部署报认证错误 then 核对两个环境变量，令牌要用 Edit Cloudflare Workers 模板建，账号要选对|用户要的站型跟这套模板差得远 then 告诉用户换哪一套更合适，六套是 radar 导航站、lumen 产品官网、quill 博客杂志、cohort 网课、manual 文档、shelf 卖货}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
