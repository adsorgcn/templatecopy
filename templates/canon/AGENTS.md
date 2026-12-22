::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-CANON]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:canon, kind:品牌视觉规范手册、企业设计系统治理门户、Token 浏览器与媒体资产中心, demo_brand:Northstar Manual, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 canon 模板，面向企业品牌视觉识别手册（Brand Guidelines）、设计系统治理门户（Design-System Portal）、Design Tokens 文档站与新闻媒体素材下载中心（Press Kit Hub）。示例门户 Northstar Manual、示例运营商 Meridian Transit、Pier 14 地址以及 MT-Coat 00 至 09 色号均为原创虚构演示数据，示例正文为英文。
  T:读这本书的是用户自己的 AI。用户只需说明要做哪个品牌或产品设计系统的规范站，如何改配置、换色板与徽标、改素材包与授权档位、自检并部署上线均由你按本书执行。
  T:这类站的变现与转化方式：在下载页销售面向商业合作伙伴或外包供应商的 UI 组件库授权、建筑导视 CAD 图纸包授权或 OEM 涂装规范授权（读取 site.payments.links）；同时版本发布日志详情页支持可选的谷歌广告（AdSense）。
  T:全站品牌级配置（手册名、口号、正式网址、部门邮箱、主体信息、版本状态、公告条、主导航、页脚、商业授权结账链接、表单接收地址、广告 ID）全部集中在 src/site.config.ts；结构化内容全部在 src/content 下。
  T:当网址仍是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录并输出 Sitemap。
  T:首页、色彩页与徽标页的核心交互工作台 BrandGovernanceLab.astro 直接读取 src/content/tokens/*.json 的八色色板，在浏览器端实时计算任意前景色与背景色的 WCAG 2.1 相对亮度对比度、渲染导视牌预览、切换徽标 1.5 倍安全区卡尺，并一键复制 Tailwind v4 CSS、W3C Design Tokens JSON 或行内 SVG。
  T:站内所有规范插图（IdentitySpecimenSvg.astro 的四类生成式矢量图板、Mark.astro 徽标与 scripts/make-og.mjs 渲染的分享图）均为本地生成式矢量图形，所有字体均由 Fontsource 本地打包，零外部 CDN 依赖。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的品牌规范手册、设计系统门户或媒体资产中心，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的 Meridian Transit 品牌名、Pier 14 地址、线路代号或演示下载包原样上线|scope:permanent}
::BOUNDARY{never:替用户编造未经确认的商标注册声明、色彩认证编号、合作授权价格或退款承诺|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，商业收款与广告审核都依赖完整合规页|scope:permanent}
::BOUNDARY{never:在模板里使用真实第三方商业色卡商标名或从外部 CDN 加载字体、脚本和图片；谷歌广告脚本仅在用户填写 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，品牌或设计系统手册名称、一句话定位、核心色板与字体或品牌主体信息、正式域名、联系邮箱；商业授权收款链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动回退到站内审核咨询表单或自动隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 重新生成分享图，再替换 public/kits 与 src/content 下的内容文件；页面骨架和交互组件能不改就不改|source:本书}
::RULE{content_as_files then 增删色彩 Token、媒体下载包、商业授权档位、语态规则、版本发布记录或法律政策都在 src/content 对应目录操作，字段严格对齐 src/content.config.ts 中的 schema|source:本书}
::RULE{contrast_discipline then 替换色板时必须在色彩页对比度实验室核验前景与背景搭配，高亮暖色底（如琥珀色或明黄色）之上必须使用深色文字，严禁在浅亮色块上排白色文字|source:本书}
::RULE{links then 站内页面链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，联盟或赞助域名写入 affiliateHosts 以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:src/components/Mark.astro 和 public/favicon.svg（品牌主标志与 16px 简化微标）
  T:src/content/tokens/*.json（8 个核心色彩与材质 Token）
  T:src/content/kits/*.json 和 public/kits/*（免费媒体素材包与 Token 下载文件）
  T:src/content/licenses/*.json（商业 UI、导视 CAD 与 OEM 授权档位）
  T:src/content/voice/*.json（品牌语态与文案正误对照条目）
  T:src/content/changelog/*.md（设计系统版本更新日志）
  T:src/content/legal/*.md（privacy、terms、refund 三份合规政策）
  T:src/components/IdentitySpecimenSvg.astro（四套品牌规范生成式矢量图板）
  T:src/pages/about.astro（设计标准办公室或品牌团队介绍与治理流程）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=品牌手册或设计系统门户名称，用于页眉、标题、结构化数据与法律页
  T:tagline=一句话定位口号，用于首页主视觉、页脚、llms.txt 与 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；保留 https://example.com 时全站 noindex 且 robots.txt 禁止抓取，换成正式域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主品牌审核邮箱，用于联系页、页脚、法律文本占位符替换与表单 mailto 回退
  T:emails.governance/press/legal=联系页右侧部门直达邮箱，留空即隐藏对应栏位
  T:company.legalName/operatorName/address/founded/edition/networkScope=法定维护主体、品牌简称、办公地址、创立年份、当前手册版次与适用业务范围
  T:statusBadge.version/note=页眉公告条与页脚显示的标准版本号和无障碍合规摘要
  T:announcement.text/href=顶部新版本发布公告条，text 留空即整条隐藏
  T:nav[]=顶部主导航章节列表
  T:cta.primary/secondary=页眉与页尾行动区主副按钮文案与链接
  T:social[]=外部代码仓或媒体归档链接（自动新窗口打开）
  T:footer.blurb/columns[]=页脚简介与三列章节导航
  T:payments.currency/symbol=商业授权结算币种与货币符号
  T:payments.links.{vendor-ui-kit,signage-cad-suite,enterprise-oem-seat}=各档商业授权在线结账链接；留空时 BuyButton 自动跳到 /contact/?tier=对应ID 并预填咨询项
  T:formEndpoint=联系页品牌审核与授权申请表单 POST 地址；留空时自动组装结构化邮件调用本地邮件客户端
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告脚本且不生成 /ads.txt；填写后仅在版本日志详情页渲染广告并生成 /ads.txt
  T:ads.slots.changelog=版本日志详情页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:tokens 在 src/content/tokens/*.json，示例 8 条，驱动首页色带、/color/ 色卡与 BrandGovernanceLab 对比度矩阵，字段 id、name、cssVar、tailwindKey、hex、rgb、hsl、coatCode、finish、role、group(Foundation/Typography & Ink/Signal & Wayfinding)、recommendedInk、prohibitedOn[]、order
  T:kits 在 src/content/kits/*.json，示例 4 条，驱动 /downloads/ 免费媒体与 Token 下载区，字段 code、title、category、formats[]、sizeLabel、checksum、summary、contents[]、downloadHref(指向 public/kits/ 下真实静态文件)、downloadFilename、usageRight、order
  T:licenses 在 src/content/licenses/*.json，示例 3 条（vendor-ui-kit、signage-cad-suite、enterprise-oem-seat），驱动 /downloads/ 商业授权卡片与 /contact/ 下拉预填，字段 id、code、name、price、unit、summary、audience、deliverables[]、slaNote、cta、featured、order
  T:voice 在 src/content/voice/*.json，示例 5 条，驱动 /voice/ 正误文案对比卡，字段 code、title、channel、principle、rationale、approvedExample、prohibitedExample、annotation、order
  T:changelog 在 src/content/changelog/*.md，示例 4 条（v2.4.0 至 v2.1.0），驱动首页近期更新、/changelog/ 列表、/changelog/[slug]/ 详情与 /changelog/rss.xml，字段 version、title、description、date、updated?、category(Tokens & Wayfinding/Typography/Identity & Logo/Accessibility)、breaking、affectedChapters[]、authorRole、draft
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文与描述支持 {{site.name}}、{{site.email}}、{{site.url}}、{{company.legalName}}、{{company.address}} 自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），记录用户答复。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.12 或更新版本）。
  [STEP] 3 修改 src/site.config.ts，填好手册名、口号、描述、正式域名、邮箱、主体信息与收款或表单地址；同步替换 Mark.astro、public/favicon.svg，并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 更新 src/styles/global.css 的 @theme 变量，并替换 src/content 下的色彩 Token、媒体下载包（含 public/kits 静态包）、商业授权档位、语态规则、版本发布记录与三份法律条款。
  [STEP] 5 对照 README.md 的「上线前必换」逐条核查，确认没有任何 Meridian Transit、Northstar Manual 或虚构地址残留。
  [STEP] 6 依次运行 npm run check、npm run build、npm run check:site，三个命令都必须 0 错全部通过。
  [STEP] 7 运行 npm run preview，把本地预览发给用户核对首页、对比度与卡尺实验室、各规范章节、下载授权页和联系审核单，按反馈微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成用户站名的英文小写短横线格式。请用户在 Cloudflare 后台 Account API tokens 页面用 Edit Cloudflare Workers 模板创建令牌并复制 Account ID，在终端环境变量设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，绝不写进文件。
  [STEP] 9 运行 npm run deploy（自动构建并上传 dist），打开返回的 workers.dev 地址核验。
  [STEP] 10 绑定正式域名：域名在同一 Cloudflare 账号下时，可在 wrangler.jsonc 配置 custom_domain 路由后再次 npm run deploy，或在 Cloudflare 控制台该 Worker 的 Settings 中添加 Custom Domain。
  [STEP] 11 用正式域名访问首页、/color/、/logo/、/downloads/、/robots.txt、/sitemap-index.xml，确认 robots.txt 已变为 Allow 即完成上线。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建或类型检查报错 then 查看报错指向的文件与字段，对照 src/content.config.ts 修正 JSON 或 Markdown frontmatter 字段类型|部署报认证错误 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，确认令牌基于 Edit Cloudflare Workers 模板且账号匹配|用户要做的站型并非品牌规范手册或设计系统门户 then 建议用户改选仓库里更贴合的模板，如 manual 技术产品文档站、lumen SaaS 软件官网、atelier 创意工作室接单站、quill 深度内容出版站、shelf 实物电商独立站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
