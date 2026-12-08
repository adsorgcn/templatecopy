::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-QUILL]
[VERSION:1.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@SITE, template:quill, kind:博客、Newsletter、杂志型内容站, demo_brand:Lampblack, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 quill 模板，博客、Newsletter、杂志型内容站。示例品牌 Lampblack 和里面所有人名、数字、证言、评价都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：谷歌广告（文中两处广告位）、联盟推荐、付费会员（会员页按钮读收款链接）。
  T:所有站点级信息（站名、网址、邮箱、导航、广告、收款链接）都在 src/site.config.ts；可重复的内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站对搜索引擎不收录，robots.txt 也是禁止；换成正式域名后自动放开。
  T:读者在文章里选中文字可以划线、写页边笔记，数据只存在读者自己的浏览器里，不需要后端。
  T:会员页写的权益（如无广告）只是文案，静态站做不了登录和内容门槛；用户要真做付费墙，需要接外部会员系统，先跟用户说清。
  T:播客单集填了 audio 字段才出现播放器；音频文件放 public 里，不外链第三方音频。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的数字、证言、评价、认证说法、人名上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，例如公司地址、用户数、收入、评价|scope:permanent}
::BOUNDARY{never:删掉这几页 about contact privacy terms，谷歌广告和收款平台审核都要看|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本只在用户填了广告 ID 后由模板自己加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，站名、一句话定位、内容领域、正式域名、联系邮箱；广告 ID、联盟链接、收款链接有就填，没有就留空，留空的位置不会显示|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再动内容；组件和页面代码能不碰就不碰|source:本书}
::RULE{content_as_files then 加一条内容就在对应目录新建一个文件，字段照同目录已有文件的结构写；字段不对构建会报错，照报错补|source:本书}
::RULE{real_only then 内容只写用户给的或用户确认过的；用户还没有内容时，先上少量真内容，宁少勿假|source:本书}
::RULE{links then 指向别的网站的链接新窗口打开；联盟和付费推荐链接的 rel 带 sponsored；模板已经这样处理，新加链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/styles/global.css（顶部的 @theme 颜色/字体变量和 :root 字号间距变量）
  T:src/content/posts/*.md
  T:src/content/authors/*.md
  T:src/content/topics/*.json
  T:src/content/episodes/*.md
  T:src/content/pages/*.md（privacy / terms / refund）
  T:src/pages/about.astro（关于页文字）
  T:public/favicon.svg
  T:public/audio/（可选，放播客音频文件）
  T:public/og.png（改完站名后运行 npm run og 重新生成）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=站名（报头、标题、RSS、法律页、分享图）
  T:tagline=报头下面的口号
  T:description=默认 meta description
  T:url=站点网址；保持 https://example.com 时全站 noindex，robots.txt 写 Disallow；astro.config 从这里读 site
  T:lang / locale=html lang 和 og:locale
  T:email=联系邮箱（联系页、法律页、表单的 mailto 回退）
  T:publisher=页脚和法律页里的法定出版方名称
  T:founded=创刊年（页脚版权）
  T:edition.volume / edition.cadence=首页日期行（卷号、出刊频率）
  T:nav=主导航
  T:navCta=导航里的朱红按钮
  T:footer=页脚链接栏
  T:social=“Elsewhere”社交链接（新窗口打开）
  T:twitterHandle=Twitter 卡片的 twitter:site
  T:ogImage=默认分享图路径（用 npm run og 生成）
  T:newsletter.formEndpoint / name / schedule=订阅表单的提交地址（为空时用 mailto）、Newsletter 名称、发送时间
  T:contactFormEndpoint=联系表单提交地址（为空时用 mailto）
  T:membership.currency / currencyCode / defaultPeriod=价格符号、结构化数据里的货币代码、价格切换默认显示月付还是年付
  T:membership.plans[]=套餐（id, name, monthly, yearly, blurb, perks, monthlyUrl, yearlyUrl, featured），按钮打开这些收款链接
  T:membership.giftUrl=礼物会员收款链接（为空时隐藏该区块）
  T:ads.adsenseClient=广告客户号；为空时不输出任何广告代码、广告位和 ads.txt
  T:ads.slots.articleFirst / articleSecond / archive=各广告位的 slot id
  T:affiliateDisclosure=书架联盟推荐下面的披露文字
  T:podcast.name / description / platforms=播客名称、简介、收听平台链接

::MODULE{CONTENT|title:内容集合}
  T:posts 在 src/content/posts/*.md，示例 10 条，字段 title、dek、published、updated?、author (reference authors)、topic (reference topics)、plate{style: rings/hatch/tide/drops/leaves/glyph, glyph?, caption}、lead、marginNote?、shelf[{title, maker, note, href, kind: affiliate/sponsored}]、draft、body (Markdown; [^n] footnotes become margin notes)
  T:authors 在 src/content/authors/*.md，示例 3 条，字段 name、role、short、location?、since?、plate (bookplate pattern)、links[{label, href}]、body (full bio)
  T:topics 在 src/content/topics/*.json，示例 5 条，字段 name、mark (pilcrow/caret/stet/circle/transpose/hash)、summary、intro、order
  T:episodes 在 src/content/episodes/*.md，示例 4 条，字段 title、number、published、duration、summary、host (reference authors)、guest{name, role}、topic? (reference topics)、chapters[{at, title}]、audio?、body (show notes)
  T:pages 在 src/content/pages/*.md，示例 3 条，字段 title、summary、updated、body (supports {{site.name}} {{site.email}} {{site.url}} {{site.publisher}})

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
