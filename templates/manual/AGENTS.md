::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-MANUAL]
[VERSION:1.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@SITE, template:manual, kind:产品文档、教程知识库站, demo_brand:Halftick, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 manual 模板，产品文档、教程知识库站。示例品牌 Halftick 和里面所有人名、数字、证言、评价都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要什么站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式：给用户自己的工具或 SaaS 做文档；做教程站时文中可放联盟链接。
  T:所有站点级信息（站名、网址、邮箱、导航、广告、收款链接）都在 src/site.config.ts；可重复的内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站对搜索引擎不收录，robots.txt 也是禁止；换成正式域名后自动放开。
  T:左侧目录按内容文件里的分组和顺序字段生成；每篇文档会同时输出一份原始 Markdown（同路径加 .md），给 AI 读。
  T:Ctrl+K 或 Cmd+K 搜索的索引构建时自动生成，不用手改。
  T:状态页是静态的，显示的是上次构建时的数据，不是实时监控。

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
  T:src/content/docs/**/*.md
  T:src/content/api/*.md
  T:src/content/changelog/*.md
  T:src/content/status/systems.json
  T:src/content/incidents/*.md
  T:src/content/pages/*.md
  T:public/favicon.svg
  T:src/components/Logo.astro
  T:scripts/og.svg（改完运行 npm run og 重新生成 public/og.png）
  T:src/styles/global.css（只改最上面的 @theme 和深色那一段配色）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=站名（页头、标题、页脚）
  T:label=站名旁的小标签（Manual）
  T:tagline=一句话口号（首页、页脚、llms.txt）
  T:description=页面没写描述时用的默认 meta description
  T:url=站点网址。还是 https://example.com 时全站 noindex、robots.txt 写 Disallow，换成真域名后自动放开；astro.config 从这里读 site
  T:lang=html 的 lang 属性
  T:company=条款和隐私页里的法律主体名
  T:email=联系邮箱（联系页、法律页、mailto 退路）
  T:edition=手册版本号，显示在首页和页脚
  T:nav=主导航
  T:cta{label,href}=页头右侧按钮（外链会在新窗口打开）；href 留空就隐藏
  T:checkout{label,url,note}=收款或升级按钮，在首页收尾区读取；url 留空就隐藏，不写死任何支付平台
  T:social=页脚里的外部链接
  T:footer=页脚栏目和链接
  T:docGroups=文档的章，排列顺序决定章号 1–4
  T:api{baseUrl,version,groups}=接口基础地址、版本、分组顺序（决定 A.n 编号）
  T:home{quickstart,example,facts}=首页快速开始卡片挑哪几篇、第一个请求用哪个接口、规格表里的产品数字
  T:editBaseUrl=可选的“建议修改”链接前缀
  T:formEndpoint=联系表单的提交地址；留空就打开访客自己的邮件程序
  T:adsenseClient=AdSense 发布商 ID；留空时不输出任何广告代码，也不生成 ads.txt
  T:adSlots{article,rail}=正文末尾和右侧栏的广告位 ID
  T:ogImage=默认分享图路径

::MODULE{CONTENT|title:内容集合}
  T:docs 在 src/content/docs/<chapter>/*.md，示例 16 条，字段 title、description（至少 40 字符）、group（必须是 site.config 里 docGroups 的某个 id）、order、updated、keywords（进 A–Z 索引，"a: b" 表示二级词条）、sponsored[{name,url,note}]
  T:api 在 src/content/api/*.md，示例 10 条，字段 title、description、group（必须是 api.groups 的某个 id）、order、method、path、params[{name,in,type,required,description}]、samples[{label,lang,code}]、response{status,body}、keywords
  T:changelog 在 src/content/changelog/*.md，示例 5 条，字段 version、date、title、summary、tags[new/improved/fixed/deprecated]
  T:systems 在 src/content/status/systems.json，示例 5 条，字段 id、name、description、state[operational/degraded/outage/maintenance]
  T:incidents 在 src/content/incidents/*.md，示例 3 条，字段 title、impact[minor/major/maintenance]、started、resolved、systems[]
  T:pages 在 src/content/pages/*.md（about、contact、privacy、terms；可用 {{name}} {{email}} {{company}} {{url}} 占位），示例 4 条，字段 title、description、updated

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
