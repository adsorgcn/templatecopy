::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-FOUNDRY]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:foundry, kind:数字商品、字体图标、设计素材与模板独立小店, demo_brand:Kerncraft, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 foundry 模板，用于原创字体、矢量图标集、UI 组件包、设计素材、预设与可下载模板的展示、在线试排和授权买断独立站。示例品牌 Kerncraft 及其公司、人物、商品规格、价格、更新日志与外链全部是虚构的，示例文案是英文。
  T:读这本书的是用户自己的 AI。用户只说要卖什么数字商品或素材，怎么改配置、换内容、构建自检和部署上线由你照本书执行。
  T:这类站的变现方式有三类，一是单品按工位阶梯与授权范围买断收款（读 src/site.config.ts 的 payments.links），二是全店打包通兑卡 All-Access Vault Pass（读 seatTiers 与 payments.links），三是手记文章与工作台推荐里的联盟外链（affiliateTools 与 affiliateHosts）及可选谷歌广告（ads.adsenseClient）。
  T:所有站点级信息都在 src/site.config.ts；可重复的数字商品、授权条款矩阵、常见问答、手记文章、团队成员和法律政策都在 src/content 下，一条内容对应一个文件或数组项。
  T:网址 url 还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成用户的正式域名后自动放开搜索收录。
  T:整站商品构造图（SpecimenArt）、24px 图标光学网格检视器（IconKeylineInspector）和实时打字试排台（SpecimenPlayground）全部采用本地自托管字体与内联 SVG 绘制，零第三方脚本、零外部图床。
  T:商品结构化数据 Product 只输出按工位档位计算的真实买断价格 offers，绝不输出虚构星级评分 aggregateRating；收款链接留空时对应外跳购买按钮自动隐藏，不会出现死链。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这套 foundry 模板改成用户自己的数字商品或字体素材小店，并部署到用户自己的 Cloudflare 账号
  ACCEPT: npm run check 0 错 + npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能正常打开首页、目录页与商品详情页
  DONE_WHEN: 线上可访问，README.md「上线前必换」逐条清完，商品文件信息、授权规则与收款链接全部核对无误并经用户确认

::BOUNDARY{never:让示例里虚构的品牌名 Kerncraft、主理人人名、虚构版本号、占位收款链接或占位试用包链接带到线上|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，例如字形数量、包含图标数、兼容软件承诺、退款天数或公司注册地址|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这些必备信任与政策页，收款平台和广告审核都要核验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、图标、图片或统计脚本；谷歌广告脚本仅在用户填了 adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID、收款密钥或任何私密凭据写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，店名或工坊名、一句话定位、卖哪些数字商品及价格与收款链接、正式域名、联系邮箱；联盟链接与广告 ID 有就填，没有就留空，留空的位置会自动隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再运行 npm run og 重新生成分享图 public/og.png，随后替换 src/content 下的商品、条款和文章文件；通用布局组件尽量不改|source:本书}
::RULE{content_as_files then 新增或修改数字商品、手记文章、团队成员就在 src/content 对应目录新建或编辑文件，字段严格照 src/content.config.ts 写；构建报错时照报错提示补齐字段|source:本书}
::RULE{real_only then 商品包含的文件格式、体积、字形或组件数量、授权范围与价格只写用户确认过的真实数据；若用户售卖自有字体或图标，需把试排台字体或预览 SVG 换成用户真实试用资源|source:本书}
::RULE{links then 指向外部网站的收款、下载、社交和工具链接必须新窗口打开并带 rel=noopener；联盟推荐链接写在 affiliateTools 或登记到 affiliateHosts 以自动附加 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts（站点信息、工位阶梯倍数、通兑卡价格、收款链接、联盟工具、广告配置）
  T:src/content/catalog/*.md（数字商品详情、规格表、格式清单与版本更新日志）
  T:src/content/eula.json（首页与 /licensing/ 共用的 5 条白话永久授权对照表）
  T:src/content/faq.json（首页、通兑卡页与授权页常见问答）
  T:src/content/journal/*.md 与 src/content/team/*.json（工坊技术手记与创作者简介）
  T:src/content/legal/*.md（privacy、terms、refund 三份政策页正文）
  T:src/styles/global.css（顶部 @theme 纸墨配色与本地字体栈，以及 320px 零横向溢出基础样式）
  T:src/components/SpecimenPlayground.astro 与 src/components/IconKeylineInspector.astro（若用户换成自有试用字体或自有图标预览时修改）
  T:public/favicon.svg 与 public/og.png（运行 npm run og 由 scripts/make-og.mjs 重新生成）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=工坊或店铺名称，用于页眉、标题、结构化数据、OG 分享图与政策页 {{site.name}}
  T:tagline=一句话定位口号，用于首页主标题、页脚和 OG 分享图
  T:description=默认 meta 描述（建议 120 到 160 字符）
  T:url=正式域名（无末尾斜杠），仍是 example.com 时整站 noindex 且 robots 禁抓，换真域名后自动放开
  T:lang=页面语言标签
  T:locale=日期与货币格式区域
  T:email=主联系邮箱（联系页、页脚、表单 mailto 回退与 {{site.email}}）
  T:emails{licenses,custom,support}=授权开票、定制嵌入、技术支持分设邮箱，某项留空即在联系页隐藏
  T:company{legalName,address,founded}=法定主体名称、地址与创立年份，用于页脚、关于页和法律文档
  T:edition{issue,updated,upm}=样张刊号、更新日期与技术制式角标
  T:social[]=外部社交或作品主页链接（新窗口打开）
  T:nav[]=顶部主导航菜单
  T:announcement{text,href}=页眉上方发版公告条，text 设为空字符串即隐藏整条
  T:footer{blurb,columns[]}=页脚简介与四列目录链接
  T:seatTiers[]=四档工位阶梯配置（id、label、seats、multiplier 单品乘数、vaultPrice 通兑卡买断价、paymentKey、note）
  T:licenseScopes[]=三种授权范围（web-print 标准 1x、app-embed 应用内嵌 1.5x、vault 全店通兑）
  T:payments{currency,symbol,refundDays,links}=币种、符号、损坏文件保障天数（{{payments.refundDays}}）以及各档通兑卡、各单品和 trial-pack 的收款或下载链接，某条链接留空则自动隐藏对应外跳按钮
  T:affiliateTools[]=首页工作台推荐工具卡片（name、kind、note、href），设为空数组 [] 即整块隐藏
  T:affiliateHosts[]=Markdown 正文里指向这些域名的外链自动标记 rel=sponsored nofollow noopener
  T:formEndpoint=联系表单 POST 接口地址，留空时提交自动唤起访客邮件客户端生成预填草稿
  T:ads{adsenseClient,slots}=谷歌广告发布商 ID 与手记广告位编号，adsenseClient 留空时全站零广告脚本且不生成 /ads.txt
  T:ogImage=默认分享图路径
  T:themeColor=浏览器主题色

::MODULE{CONTENT|title:内容集合}
  T:catalog 在 src/content/catalog/*.md，示例 8 条（3 套字体、2 套图标、3 套 Astro/UI 与网格包），字段 title、category(Typefaces/Icon Sets/Astro/UI Kits)、price、summary、tagline、specimenMode(serif/grotesk/mono/icons)、artVariant、sampleText、formats[]、itemCount、packageSize、version、released、axes、features[]、freeTrial、featured、order、paymentKey、specs[]{label,value}、changelog[]{version,date,note}
  T:eula 在 src/content/eula.json（file loader），示例 5 条，字段 id、ruleNumber、title、scope、canDo[]、cannotDo[]、plainNote
  T:faq 在 src/content/faq.json（file loader），示例 8 条，字段 id、question、answer、on[](home/pass/licensing)
  T:journal 在 src/content/journal/*.md，示例 4 篇，字段 title、description、date、updated?、author(ref team)、codepoint、artVariant、readingNote、featured、draft
  T:team 在 src/content/team/*.json，示例 2 人，字段 name、role、desk、bio、specialty、order
  T:legal 在 src/content/legal/*.md，示例 3 篇（privacy、terms、refund），字段 title、description、updated，正文支持 {{site.name}} 等记号替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 按 RULE{ask_first} 向用户问清五件事并记录回答。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更新版本）。
  [STEP] 3 修改 src/site.config.ts，填入真实店名、口号、正式域名 url、联系邮箱、工位阶梯定价与 payments.links 收款直链，没有联盟工具就把 affiliateTools 设为 []，然后运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content/catalog/*.md 下的商品文件，以及 eula.json、faq.json、journal/*.md、team/*.json 和 legal/*.md；核对每个商品的 paymentKey 与 payments.links 对应。
  [STEP] 5 对照 README.md 的「上线前必换」逐条清理所有 Kerncraft 虚构信息（含页脚虚构演示声明及关于页、通兑卡页写死的文案）。
  [STEP] 6 依次运行 npm run check、npm run build 和 npm run check:site，确认全部 0 错通过。
  [STEP] 7 运行 npm run preview 供用户本地预览试排交互、目录筛选与收款跳转，按反馈修改后关闭本地预览进程。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名英文小写加连字符；指导用户在 Cloudflare 后台用 Edit Cloudflare Workers 模板创建 API 令牌并复制 Account ID，在终端设为环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何项目文件。
  [STEP] 9 运行 npm run deploy 构建并上传 dist，打开返回的 workers.dev 网址核对页面与链接。
  [STEP] 10 绑定正式域名：域名在同一 Cloudflare 账号下时，在 wrangler.jsonc 添加 routes（[{ "pattern": "用户的域名", "custom_domain": true }]）后再次运行 npm run deploy，或在 Cloudflare 后台该 Worker 的 Settings 中添加 Custom Domain。
  [STEP] 11 用正式域名访问首页、/catalog/、/pass/、/licensing/、/robots.txt 与 /sitemap-index.xml，确认 robots.txt 已放开收录且所有收款与下载链接正常打开。

::RUBRIC{A1: 类型与模板检查通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 静态构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品站自检全部通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的内容文件与字段，常见原因是 Markdown 头部含未加引号的冒号、category 不在三个枚举值内或 summary 长度不在 45 到 210 字符之间，照 src/content.config.ts 修正|部署报认证错误 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，确认令牌基于 Edit Cloudflare Workers 权限模板创建|用户的站点不是数字商品或设计素材小店 then 建议切换到更匹配的模板，例如 shelf 实物电商品牌站、pocket 独立软件与多平台应用下载站、lumen 在线 SaaS 产品官网、quill 博客杂志站、manual 技术文档站或 cohort 在线课程站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
