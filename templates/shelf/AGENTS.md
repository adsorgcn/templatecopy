::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-SHELF]
[VERSION:1.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@SITE, template:shelf, kind:品牌独立站（卖实物）, demo_brand:Fettlework, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 shelf 模板，品牌独立站（卖实物）。示例品牌 Fettlework 和里面所有人名、数字、证言、评价都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：卖货（购物车汇总后跳到配置里的收款链接；每个商品也可以单独配直购链接）。
  T:所有站点级信息（站名、网址、邮箱、导航、广告、收款链接）都在 src/site.config.ts；可重复的内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站对搜索引擎不收录，robots.txt 也是禁止；换成正式域名后自动放开。
  T:内置商品插画只画陶器器型；卖别的东西就给商品填 photos 字段，用用户自己的商品照片（放 public）。
  T:静态站不能把购物车明细传给通用收款链接；要逐项结算，需要接收款平台的购物车接口，先跟用户说清。
  T:商品的评价会输出评分结构化数据；没有真实评价就删掉 reviews 字段，不能让虚构评价上线。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的数字、证言、评价、认证说法、人名上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，例如公司地址、用户数、收入、评价|scope:permanent}
::BOUNDARY{never:删掉这几页 about contact privacy terms refund shipping，谷歌广告和收款平台审核都要看|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本只在用户填了广告 ID 后由模板自己加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，站名、一句话定位、内容领域、正式域名、联系邮箱；广告 ID、联盟链接、收款链接有就填，没有就留空，留空的位置不会显示|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再动内容；组件和页面代码能不碰就不碰|source:本书}
::RULE{content_as_files then 加一条内容就在对应目录新建一个文件，字段照同目录已有文件的结构写；字段不对构建会报错，照报错补|source:本书}
::RULE{real_only then 内容只写用户给的或用户确认过的；用户还没有内容时，先上少量真内容，宁少勿假|source:本书}
::RULE{links then 指向别的网站的链接新窗口打开；联盟和付费推荐链接的 rel 带 sponsored；模板已经这样处理，新加链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/products/*.md
  T:src/content/categories.json
  T:src/content/glazes.json
  T:src/content/journal/*.md
  T:src/content/help/*.md
  T:src/content/pages/*.md（about、contact、privacy、terms、refund、shipping）
  T:src/styles/global.css（顶部 @theme 改颜色和字体）
  T:public/favicon.svg
  T:public/og.png 和 public/apple-touch-icon.png（用 npm run og 重新生成，脚本在 scripts/make-og.mjs）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=店名，用在页眉、标题、政策和结构化数据
  T:legalName=公司全称，用在法律页和 Organization 结构化数据
  T:tagline=口号，用在首页标题、页脚和 OG 图
  T:description=默认 meta 描述
  T:url=站点网址，astro.config 从这里读；还是 example.com 时全站 noindex、robots 写 Disallow，换成真域名后自动放开
  T:lang=页面语言
  T:locale=日期和金额格式
  T:currency=币种（结构化数据、购物车、结算都读它）
  T:email=联系邮箱（联系页、页脚、政策正文里的 {{email}}、mailto 回退）
  T:address=工作室地址（联系页、页脚、条款、结构化数据），留空就不显示
  T:studioHours=营业时间说明
  T:social[]=社交链接（label、url），新窗口打开
  T:nav[]=主导航
  T:footer[]=页脚链接分栏
  T:announcement{text,href}=顶部公告条，text 留空就隐藏
  T:firing{number,out,pieces,next,cone,peak}=当前窑次信息（首页、窑卡、售罄提示），商品文件里可以用 firing 单独覆盖
  T:shipping{freeOver,dispatch,returnsDays,rates[]}=包邮门槛、发货时效、退货天数、运费档位（购物车、结算、商品页折叠项、政策里的 {{tokens}} 都读它）
  T:checkoutUrl=整单收款链接，结算页的 Continue to payment 按钮跳这里
  T:formEndpoint=联系表单提交地址，空则改成发邮件
  T:newsletterEndpoint=订阅表单提交地址，空则改成发邮件
  T:adsenseClient=广告发布商 ID，空则全站不输出任何广告代码；填了才加载脚本、输出广告位并生成 /ads.txt
  T:adSlots.journal=手记文末的广告位 ID
  T:affiliateHosts[]=Markdown 里指向这些域名的链接自动加 rel=sponsored nofollow
  T:ogImage=默认分享图路径
  T:themeColor=浏览器主题色

::MODULE{CONTENT|title:内容集合}
  T:categories 在 src/content/categories.json（file loader），示例 4 条，字段 id、title、blurb、order、art{form,glaze}
  T:glazes 在 src/content/glazes.json（file loader），示例 6 条，字段 id、name、code、surface(gloss/satin/matte)、color、edge、inside、note、behaviour
  T:products 在 src/content/products/*.md，示例 15 条，字段 title、category(ref)、price、summary、glazes(ref[])、form?、clay、glazeLine?、photos[]{src,alt,glaze?}、sizes[]{label,price}、dimensions{height,width,capacity?,weight?}、specs[]{label,value}、firing?、made、left、featured、isNew、order、buyUrl?、reviews[]{name,place,rating,date,text,highlight}、正文=商品故事
  T:journal 在 src/content/journal/*.md，示例 4 条，字段 title、description、date、author、still[]{form,glaze}（封面静物）、products(ref[])、draft
  T:help 在 src/content/help/*.md，示例 6 条，字段 title、summary、topic、order
  T:pages 在 src/content/pages/*.md，示例 6 条，字段 title、summary、kind(policy/page)、updated?、facts[]{value,label}、people[]{name,role,bio}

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
