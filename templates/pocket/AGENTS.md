::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-POCKET]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:pocket, kind:独立软件与多平台应用下载买断站, demo_brand:Sundial, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 pocket 模板，用于手机应用、平板工具、桌面软件与命令行独立产品的展示、安装包下载和授权买断官网。示例软件 Sundial 及其公司、版本号、哈希值、人物与用户反馈全部是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么软件的官网，怎么改配置、换内容、构建自检和部署上线由你照本书执行。
  T:这类站的变现方式有三类，一是买断授权或订阅收款链接（读 src/site.config.ts 的 payments.links），二是多平台商店与直装包分发（读 downloads 和 src/content/builds.json），三是博客与手册里的可选谷歌广告（ads.adsenseClient）及联盟外链（affiliateHosts）。
  T:所有站点级信息都在 src/site.config.ts；可重复的内容都在 src/content 下，新增内容只需新建或编辑对应文件。
  T:网址 url 还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；改成用户正式域名后自动放开搜索收录。
  T:整站设备边框和软件界面（PlayableSundial、DeviceFrame、ScreenSpecimen、SyncSchematic）全部由 HTML 与内联 SVG 绘出，二维码由 src/lib/qr.ts 纯代码生成，零位图截图、零外部请求。
  T:结构化数据 SoftwareApplication 只输出真实价格档位 offers，不输出虚假 aggregateRating 星级评分；若用户没有真实用户反馈，必须把 src/content/notes.json 清空为 []，首页证言区会自动隐藏。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这套 pocket 模板改成用户自己的软件或应用官网，并部署到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能正常打开首页与下载页
  DONE_WHEN: 线上可访问，README.md「上线前必换」逐条清完，下载链接、校验值与收款链接均核对无误并经用户确认

::BOUNDARY{never:让示例里虚构的软件指标、SHA-256 哈希、人名、用户手记或占位下载链接带到线上|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，例如下载量、用户评价、内存占用、加密认证或公司地址|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这些必备页面，应用商店、广告与收款平台审核都要检查|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、图标、二维码图片或脚本；广告脚本仅在用户填了 adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID、签名私钥或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，软件名称、一句话定位、支持哪些平台与安装包地址、正式域名、联系邮箱；收款链接、联盟域名、广告 ID 有就填，没有就留空，留空的位置会自动隐藏或平滑回退|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再运行 npm run og 更新分享图，随后替换 src/content 下的内容文件；通用布局组件尽量不改|source:本书}
::RULE{content_as_files then 加版本日志、手册章节、博客文章或价格档位就在对应目录新建文件，字段严格照 src/content.config.ts 写；构建报错就按提示补齐字段|source:本书}
::RULE{real_only then 安装包大小、SHA-256 校验值、系统要求、价格和证言只写用户提供的真实数据；没有真实评价就把 src/content/notes.json 设为空数组 []|source:本书}
::RULE{links then 指向外部网站的下载、商店、社交和收款链接必须新窗口打开并带 rel=noopener；联盟推荐链接在 affiliateHosts 登记以自动附加 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/screens.json（首屏可交互演示数据与四屏功能深潜）
  T:src/content/builds.json（下载页各平台安装包、体积与 64 位 SHA-256 校验值）
  T:src/content/plans/*.json 与 src/content/compare.json（定价卡与功能对比表）
  T:src/content/notes.json（用户反馈，无真评价时改成 []）
  T:src/content/faq.json（首页、下载页与定价页常见问题）
  T:src/content/changelog/*.md（版本发布记录）
  T:src/content/help/*.md（用户手册章节）
  T:src/content/blog/*.md 与 src/content/team/*.json（博客文章与团队成员）
  T:src/content/legal/*.md（privacy、terms、refund 政策正文）
  T:src/styles/global.css（顶部 @theme 颜色与字体令牌）
  T:public/favicon.svg 与 public/og.png（运行 npm run og 由 scripts/make-og.mjs 重新生成）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=软件或产品名，用在页眉、标题、结构化数据、OG 图与政策页 {{site.name}}
  T:tagline=一句话口号，用在首页主标题和 OG 分享图
  T:description=默认 meta 描述（保持 120 到 160 字符）
  T:url=正式域名（无末尾斜杠），还是 example.com 时全站 noindex 且 robots 禁抓，换真域名后自动放开
  T:lang=页面语言标签
  T:email=主联系邮箱（联系页、页脚、表单 mailto 回退与 {{site.email}}）
  T:emails{support,licenses,security}=技术支持、授权开票、安全披露邮箱，某项留空就不在联系页展示
  T:company{legalName,address,founded}=公司法定名称、地址与创立年份，用于页脚、关于页和法律条款
  T:release{version,codename,date,channel}=当前主版本号、代号与发布日期
  T:downloads{handset,slate,desktop}=三种硬件形态对应的切换标签、主下载按钮文案、商店或直装链接与快捷键提示
  T:social[]=外部主页链接（自动新窗口打开）
  T:nav[]=顶部主导航链接
  T:announcement{text,href}=页眉上方发版公告条，text 留空即隐藏
  T:footer{blurb,columns[]}=页脚简介与四列导航链接
  T:payments{currency,symbol,refundDays,links}=币种、符号、退款保障天数（{{payments.refundDays}}）及各档位收款链接，链接留空时回退到 /download/?plan=档位ID
  T:affiliateHosts[]=Markdown 里指向这些域名的外链自动标记 rel=sponsored nofollow noopener
  T:formEndpoint=联系表单 POST 接口地址，留空时提交自动唤起访客邮件客户端发信
  T:ads{adsenseClient,slots}=谷歌广告发布商 ID 与广告位编号，adsenseClient 留空时全站零广告代码且不生成 /ads.txt

::MODULE{CONTENT|title:内容集合}
  T:screens 在 src/content/screens.json（file loader），示例 4 条（today、dial、ledger、plaintext），控制首屏可交互微缩应用与首页四屏深潜区块
  T:builds 在 src/content/builds.json（file loader），示例 5 条，字段 id、title、formFactor(handset/slate/desktop)、channel、version、date、size、arch、sha256（严格 64 位十六进制）、requirements、useDirect、notes[]
  T:plans 在 src/content/plans/*.json，示例 3 条（free、lifetime、pro），字段 id、name、badge、blurb、price、cadence、note、features[]、cta、featured、order
  T:compare 在 src/content/compare.json（file loader），示例 12 条，字段 id、group、feature、values{planId:boolean|string}
  T:notes 在 src/content/notes.json（file loader），示例 6 条，字段 id、quote、name、role、setup；无真实用户评价时设为 []
  T:faq 在 src/content/faq.json（file loader），示例 10 条，字段 id、question、answer、on[](home/pricing/download)
  T:changelog 在 src/content/changelog/*.md，示例 6 篇，字段 title、version、codename、date、summary、kinds[](new/improved/fixed/security)、screen、specimenLabel、specimenValue
  T:help 在 src/content/help/*.md，示例 6 篇，字段 title、description、category、order、updated、readout
  T:blog 在 src/content/blog/*.md，示例 4 篇，字段 title、description、date、updated?、author(ref team)、tags[]、screen、featured、draft
  T:team 在 src/content/team/*.json，示例 3 人，字段 name、role、handle、bio、focus、order
  T:legal 在 src/content/legal/*.md，示例 3 篇（privacy、terms、refund），字段 title、description、updated

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 按 RULE{ask_first} 问清用户五件事并记录回答。
  [STEP] 2 在项目目录运行 npm install（需 Node 22.23.4 或更新版本）。
  [STEP] 3 修改 src/site.config.ts，填入真实软件名、口号、url、邮箱、版本号、各平台下载链接与收款链接，然后运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content/ 下的安装包清单、可交互屏幕文案、定价方案、手册、更新日志、博客与团队资料；没有真实用户评价就把 src/content/notes.json 改成 []。
  [STEP] 5 打开 README.md 的「上线前必换」清单，逐项核查清理（包括首页、下载页、关于页写死的演示说明）。
  [STEP] 6 运行 npm run check、npm run build 和 npm run check:site，确认全部 0 错通过。
  [STEP] 7 运行 npm run preview，请用户预览首页交互、下载页校验值复制与定价页跳转，按反馈微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符；指导用户在 Cloudflare 后台使用 Edit Cloudflare Workers 模板创建 API 令牌并获取 Account ID，在终端设为环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写入任何文件。
  [STEP] 9 运行 npm run deploy 构建并上传 dist，打开返回的 workers.dev 地址核对。
  [STEP] 10 绑定正式域名：域名在同一 Cloudflare 账号下时，在 wrangler.jsonc 添加 routes（[{ "pattern": "用户的域名", "custom_domain": true }]）再运行 npm run deploy，或在 Cloudflare 后台该 Worker 的 Settings 中添加 Custom Domain。
  [STEP] 11 用正式域名访问首页、/download/、/pricing/、/robots.txt 与 /sitemap-index.xml，确认 robots.txt 已放开收录且所有下载与收款链接正常打开。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件与字段，常见原因是 Markdown 头部含未加引号的冒号或 builds.json 的 sha256 不足 64 位十六进制，按 src/content.config.ts 修正|部署报认证错误 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，确认令牌采用 Edit Cloudflare Workers 权限模板|用户的站点不是软件或应用下载买断站 then 建议切换到更匹配的模板，例如 lumen 在线 SaaS 官网、manual 技术文档站、shelf 实物电商品牌站、quill 博客杂志站、radar 导航目录站或 cohort 课程站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
