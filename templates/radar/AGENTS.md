::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-RADAR]
[VERSION:1.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@SITE, template:radar, kind:AI 工具导航目录站, demo_brand:Sweepline, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 radar 模板，AI 工具导航目录站。示例品牌 Sweepline 和里面所有人名、数字、证言、评价都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：联盟佣金（工具的访问按钮走联盟链接）、付费收录和置顶（提交页的档位）、卖广告位（广告页）、谷歌广告。
  T:所有站点级信息（站名、网址、邮箱、导航、广告、收款链接）都在 src/site.config.ts；可重复的内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站对搜索引擎不收录，robots.txt 也是禁止；换成正式域名后自动放开。
  T:首页和目录页的雷达图按内容自动画：分类的 order 决定方位，pricing 决定离圆心的环，评分决定光点大小；加工具不用碰雷达代码。
  T:分类最多 8 个，正好分满一圈；要更多分类先跟用户说清雷达会变挤。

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
  T:src/site.config.ts（站名、网址、邮箱、导航、表单、广告 ID、收款链接、广告报价，全在这一个文件）
  T:src/content/tools/*.md（加、改工具，每个工具一个文件）
  T:src/content/categories/*.md（分类；order 决定雷达方位）
  T:src/content/lists/*.md（Best X for Y 榜单）
  T:src/content/posts/*.md（博客文章）
  T:src/content/editors/*.md（编辑/作者）
  T:src/content/legal/*.md（隐私、条款、退款政策正文）
  T:src/styles/global.css 顶部 @theme（三种颜色和字体）
  T:public/favicon.svg（站点图标）
  T:scripts/make-og.mjs（改站名和口号后运行 npm run og，重新生成 public/og.png）
  T:src/lib/data.ts 里的 WEIGHTS（评分公式权重，一般不用改）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=站名（标题、页头、页脚、法律页）
  T:tagline=口号（首页标题、页脚）
  T:description=默认 meta 描述和 llms.txt 简介
  T:url=正式网址；还是 https://example.com 时全站 noindex，robots.txt 写 Disallow，换成真域名后自动放开收录；astro.config.ts 的 site 也从这里读
  T:lang=<html lang>
  T:email=公开联系邮箱，也是所有表单没填 endpoint 时 mailto 的收件地址
  T:newsletterName=Newsletter 名称
  T:since=建站年份（页脚版权）
  T:nav=主导航
  T:footer=页脚四栏链接
  T:social=社交账号（外链，新窗口打开；留空数组就不显示）
  T:forms.contact / forms.submit / forms.newsletter=三个表单的 POST 地址，留空就退成 mailto
  T:ads.adsenseClient=广告联盟发布商 ID，留空时不加载任何广告代码、不出广告位、不生成 ads.txt
  T:ads.slots.home / directory / article=三处广告位的 slot ID
  T:affiliateNote=联盟链接按钮下方的说明文字
  T:submitTiers[]=提交页的收录档位（名称、价格、周期、要点、payUrl 收款链接）
  T:advertise.stats[]=广告页的受众数据
  T:advertise.placements[]=广告页售卖的广告位（名称、价格、计价单位、说明、payUrl 收款链接；留空就链到 /contact/）
  T:isPlaceholderDomain（自动计算，不用改）=判断网址是不是 example.com 占位

::MODULE{CONTENT|title:内容集合}
  T:tools 在 src/content/tools/*.md，示例 32 条，字段 name、tagline、summary、category（引用 categories）、pricing（free/freemium/trial/paid）、priceLine、plans[{name,price,detail}]、tags、platforms（web/desktop/mobile/cli/api/extension/self-hosted）、features、strengths、weaknesses、bestFor、scores{quality,ease,value,privacy}（1–10，signal 按公式自动算）、mark（16 种手绘 logo 形状）、tone（ink/signal/paper）、website、affiliate（可选，联盟链接）、alternatives（引用 tools）、reviewer（引用 editors）、sponsored、featured、added、tested、正文=评测
  T:categories 在 src/content/categories/*.md，示例 8 条，字段 name、label（可选，雷达边缘上显示的短名）、short、description、order（0–7，决定在雷达上的扇区）、正文=该分类的测试方法
  T:lists 在 src/content/lists/*.md，示例 4 条，字段 title、short、description、audience、updated、editor（引用 editors）、criteria、picks[{tool,award,why}]、正文=导语
  T:posts 在 src/content/posts/*.md，示例 3 条，字段 title、description、kicker、published、updated（可选）、author（引用 editors）、tools（引用 tools）、正文
  T:editors 在 src/content/editors/*.md，示例 3 条，字段 name、role、beat、since、正文=简介
  T:legal 在 src/content/legal/*.md，示例 3 条，字段 title、description、updated、正文（{{site}} {{email}} {{url}} 自动替换成配置里的值）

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
