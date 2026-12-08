::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-LUMEN]
[VERSION:1.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@SITE, template:lumen, kind:AI SaaS 产品官网（深色）, demo_brand:Lampwright, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 lumen 模板，AI SaaS 产品官网（深色）。示例品牌 Lampwright 和里面所有人名、数字、证言、评价都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：卖订阅（价格页每个套餐的按钮读收款链接）。
  T:所有站点级信息（站名、网址、邮箱、导航、广告、收款链接）都在 src/site.config.ts；可重复的内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站对搜索引擎不收录，robots.txt 也是禁止；换成正式域名后自动放开。
  T:首屏可玩的提问演示，问题、答案、来源都在 src/content/demo/*.json；改成用户自己的产品时，按同样结构写三到四组真实问答。
  T:登录和注册页是静态表单，不能真的登录；用户有自己的产品后台时，把配置里的登录、注册地址指过去。
  T:首页各屏的眉标、标题和工作流程四步写在 src/pages/index.astro，改首页文案要动这个文件。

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
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/site.config.ts
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/plans/*.json
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/compare.json
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/faq.json
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/features.json
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/logos.json
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/demo/*.json
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/blog/*.md
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/changelog/*.md
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/integrations/*.md
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/customers/*.md
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/help/*.md
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/legal/*.md
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/content/team/*.json
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/public/favicon.svg
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/components/Mark.astro（logo 图形）
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/src/styles/global.css（只改最上面的 @theme：颜色和字体）
  T:C:/Users/easts/Projects/dsh-site-templates-v1.0-2026-12-07/templates/lumen/scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=站名/产品名，用在页头、标题、法律页、分享卡
  T:tagline=口号，用在首页标题和分享卡
  T:description=默认 meta 描述
  T:url=正式网址；还是 https://example.com 时全站 noindex，robots.txt 写 Disallow，改成真域名后自动放开收录，canonical/sitemap/og 也从这里取
  T:lang=<html lang>
  T:email=主联系邮箱，联系页、法律页、表单退回 mailto 时用
  T:emails.sales/support/security=联系页上分渠道显示的邮箱，留空就不显示
  T:company.legalName/address/founded=公司法定名、地址、成立年份，用在页脚、法律页、结构化数据
  T:social[]=社交账号，外链一律新窗口打开
  T:nav[]=顶部导航
  T:cta.primary/secondary/sales=页头按钮和结尾 CTA 的按钮
  T:announcement.text/href=页头上方的公告条，text 留空就隐藏
  T:footer.blurb/columns[]=页脚简介和链接分栏
  T:payments.currency/symbol=币种和货币符号
  T:payments.links.{candle,lamp,lighthouse}.{monthly,annual}=各套餐月付/年付的收款链接；留空时按钮跳到 /signup/?plan=…&billing=…
  T:app.signinAction/signupAction=登录、注册表单提交到的地址；留空时提交后显示友好提示
  T:formEndpoint=联系表单的后端地址；留空时退回 mailto
  T:ads.adsenseClient=广告账号；留空就完全不输出广告代码，填了才加载广告脚本、输出广告位并生成 /ads.txt
  T:ads.slots.article=博客文章里那个广告位的 slot id

::MODULE{CONTENT|title:内容集合}
  T:blog 在 src/content/blog/*.md，示例 4 条，字段 title、description、date、updated?、author(引用 team)、tags、cover(aperture/slit/sweep/horizon/lattice/lens)、featured、draft
  T:changelog 在 src/content/changelog/*.md，示例 7 条，字段 title、version、date、summary、kinds(new/improved/fixed/security)
  T:integrations 在 src/content/integrations/*.md，示例 10 条，字段 name、summary、category、glyph、status(Available/Beta)、reads[]、permissions[]、sync、setupMinutes、builtBy、docsUrl?、order
  T:customers 在 src/content/customers/*.md，示例 3 条，字段 company、headline、summary、industry、size、region、wordmark(serif/mono/heavy/spaced)、cover、quote{text,name,role}、stats[{value,label}]、uses(引用 integrations)、date
  T:help 在 src/content/help/*.md，示例 9 条，字段 title、description、category(5 个固定分类)、order、updated
  T:legal 在 src/content/legal/*.md，示例 3 条，字段 title、description、updated
  T:team 在 src/content/team/*.json，示例 5 条，字段 name、role、bio、order
  T:plans 在 src/content/plans/*.json，示例 3 条，字段 id(对应 site.payments.links 的键)、name、blurb、monthly、annual、unit、note?、features[]、cta、featured、contactSales、order
  T:compare 在 src/content/compare.json，示例 17 条，字段 id、group、feature、values{planId: true/false/文字}、position(自动，等于数组顺序)
  T:faq 在 src/content/faq.json，示例 10 条，字段 id、question、answer、on[home/pricing]、position(自动)
  T:logos 在 src/content/logos.json，示例 8 条，字段 id、name、style、position(自动)
  T:features 在 src/content/features.json，示例 6 条，字段 id、title、body、glyph、size(wide/normal)、specimen[]?、position(自动)
  T:demo 在 src/content/demo/*.json，示例 4 条，字段 order、question、keywords[]、answer(用 [1][2][3] 标引用)、sources[{title,where,updated,lines[],cited}]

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
