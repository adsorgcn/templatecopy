::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-LAUNCHPAD]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:launchpad, kind:开源项目与命令行工具及软件激活码官网, demo_brand:Anvil, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 launchpad 模板，面向开源项目、命令行工具、开发者 SDK、编辑器或浏览器插件与商业软件激活码官网。示例品牌 Anvil 及所有版本号、哈希值、跑分、插件、赞助商、维护者姓名均为虚构，示例文案为英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么工具站，怎么改配置、换内容、自检和上线由你照本书执行。
  T:这类站的变现方式是开源核心引流加商业 Pro 与 Team 激活码收款（按钮读 src/site.config.ts 的 payments.links）、企业级 SLA 合同咨询、开源赞助（读 sponsorUrl）以及工程手记可选谷歌广告位（读 ads.adsenseClient）。
  T:所有站点级配置都在 src/site.config.ts；命令演示、跑分、参数表、插件、发行版、价格方案、赞助商、维护者、博客与法律页都在 src/content 下按文件管理。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；改成正式域名后自动放开收录。
  T:首页交互式终端与 SVG 毫秒火焰图完全由 src/content/commands.json 驱动，安装渠道切换器由 src/site.config.ts 的 installChannels 驱动，改数据即可换演示，不必重写交互脚本。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的开发者工具或插件产品官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，二进制链接与校验值均为真数据，用户看过并确认

::BOUNDARY{never:让示例里虚构的下载链接、SHA-256 哈希、45 倍跑分、虚构插件、虚构赞助商和假人名上线|scope:permanent}
::BOUNDARY{never:替用户编造未提供的基准测试数字、二进制校验值、安全承诺、公司地址或客户名单|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几页，收款平台与广告审核都要检查|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；广告脚本仅在用户填写 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何私钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，项目或工具名、一句话定位、工具类型与目标开发者、正式域名、联系邮箱；代码仓库链接、安装命令、激活码收款链接、赞助链接和广告 ID 有就填，没有就留空，留空的位置会自动回退或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再换 src/content 下的内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删插件、发行版、文章或套餐都在 src/content 对应目录操作，字段严格照 src/content.config.ts 的结构写；构建报错就按报错位置补齐字段|source:本书}
::RULE{real_only then 二进制下载地址、SHA-256 校验值、安装命令和性能数据只能写用户给的真实数据；用户暂时没有某类内容就先精简，宁少勿假|source:本书}
::RULE{links then 指向外部网站的链接必须带 target=_blank 和 rel=noopener，赞助或联盟域名加 sponsored；模板的 linkAttrs 和 Markdown 插件已自动处理，新增链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/commands.json（首屏交互终端命令与 SVG 火焰图阶段数据）
  T:src/content/benchmarks.json（首页冷启动速度与内存对比条）
  T:src/content/flags.json（快速上手页 CLI 参数参考表）
  T:src/content/plugins/*.md（插件与扩展详情）
  T:src/content/releases/*.md（二进制版本下载矩阵与 SHA-256 校验值）
  T:src/content/plans/*.json、src/content/compare.json、src/content/faq.json（开源版与商业激活码套餐）
  T:src/content/sponsors.json（赞助商列表）
  T:src/content/team/*.json 与 src/content/blog/*.md（维护者与技术手记）
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/styles/global.css（顶部 @theme 改配色与字体）
  T:public/favicon.svg 与 src/components/Mark.astro（品牌图标）
  T:public/og.png（改完站名和口号后运行 npm run og 由 scripts/make-og.mjs 重新生成）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=工具或项目名称，用于页眉、标题、SEO 与法律页占位符
  T:binary=命令行可执行文件名，用于终端提示符与命令示例
  T:tagline=一句话口号，用于首页标题与 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:latestVersion=当前最新版本号标签
  T:binarySize=单文件体积标签
  T:coreLicense=开源核心许可证名称（如 MIT）
  T:url=正式网址（末尾不带斜杠）；仍是 example.com 时全站 noindex 且 robots.txt 写 Disallow
  T:lang=页面语言代码
  T:email=主联系邮箱，用于页脚、法律页 {{site.email}} 与表单 mailto 回退
  T:emails{sales,support,security}=联系页分栏邮箱，某项留空则隐藏该项
  T:company{legalName,address,founded}=公司法律全称、注册地址与成立年份
  T:repoUrl=源码仓库外链
  T:sponsorUrl=外部赞助页面链接，留空时赞助按钮跳 /contact/?topic=sponsorship
  T:installChannels[]{id,label,command,runCommand,note}=全站联动的安装渠道列表
  T:social[]{label,href}=社区与状态页外链
  T:nav[]{label,href}=顶部主导航
  T:cta{primary,secondary,sales}=页眉行动按钮
  T:announcement{text,href}=顶部版本公告条，text 留空则隐藏
  T:footer{blurb,columns[]}=页脚简介与四列导航
  T:payments{currency,symbol,links}=币种符号与 core、pro、team、enterprise 的买断（once）和年付（annual）结账链接，留空则回退到快速上手或联系页
  T:formEndpoint=联系表单后端地址，留空则走访客本地邮件客户端
  T:affiliateHosts[]=Markdown 中自动附加 sponsored 属性的外部域名列表
  T:ads{adsenseClient,slots}=谷歌广告发布商 ID 与文章广告位 ID，adsenseClient 留空则全站不输出任何广告脚本且不生成 /ads.txt

::MODULE{CONTENT|title:内容集合}
  T:commands 在 src/content/commands.json，示例 5 条，字段 id、chip、command、aliases[]、summary、totalMs、baselineMs、baselineLabel、speedup、peakRssMb、threads、exitCode、lines[]{tone,text}、phases[]{id,label,ms,rss,threads,tone,detail}
  T:plugins 在 src/content/plugins/*.md，示例 8 条，字段 name、packageName、category(Core/Community/Pro)、version、sizeKb、author、installCmd、summary、capabilities[]、configToml、featured、order，正文为插件文档
  T:releases 在 src/content/releases/*.md，示例 6 条，字段 version、title、date、summary、perfDelta、breaking、channel(Stable/LTS)、binaries[]{platform,arch,filename,size,url,sha256}，正文为版本说明
  T:plans 在 src/content/plans/*.json，示例 4 条，字段 id、name、badge、blurb、priceOnce、priceAnnual、unit、note?、features[]、cta、featured、contactSales、order
  T:compare 在 src/content/compare.json，示例 14 条，字段 id、group、feature、values（按 plan id 映射布尔值或短文本）
  T:faq 在 src/content/faq.json，示例 6 条，字段 id、question、answer、on[](home/pricing)
  T:flags 在 src/content/flags.json，示例 10 条，字段 id、flag、short?、arg?、defaultVal、edition(Core/Pro)、description
  T:benchmarks 在 src/content/benchmarks.json，示例 3 条，字段 id、tool、role、coldMs、rssMb、deps、highlight
  T:sponsors 在 src/content/sponsors.json，示例 8 条，字段 id、name、tier(Foundry/Supporter)、tagline、href
  T:team 在 src/content/team/*.json，示例 4 条，字段 name、handle、role、bio、focus、order
  T:blog 在 src/content/blog/*.md，示例 4 条，字段 title、description、date、updated?、author(ref team)、tags[]、diagram(mmap/binary/merkle/ed25519)、readout、featured、draft
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 title、description、updated，正文支持 {{site.name}} 等配置占位符

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 按 RULE{ask_first} 问清用户五项基本信息并记录。
  [STEP] 2 在模板项目根目录运行 npm install（需 Node 22.23.4 或更新版本）。
  [STEP] 3 修改 src/site.config.ts，填入真实项目名、命令名、正式域名 url、安装渠道命令、仓库地址、邮箱与收款链接。
  [STEP] 4 按 MODULE{CONTENT} 替换 src/content 下的命令演示、插件、二进制发行版及 SHA-256 校验值、定价方案、技术文章与法律条款。
  [STEP] 5 运行 npm run og 重新生成与新站名及口号匹配的 public/og.png。
  [STEP] 6 对照 README.md 的「上线前必换」逐条核查，确认没有遗留虚构哈希值、虚构跑分、虚构插件或假人名。
  [STEP] 7 运行 npm run build 与 npm run check:site，确保两项均 0 错误且输出全部通过。
  [STEP] 8 本地运行 npm run preview 让用户核对首页交互终端、定价页与下载页，按反馈微调。
  [STEP] 9 把 wrangler.jsonc 的 name 改为英文小写连字符站名；引导用户在终端设置环境变量 CLOUDFLARE_API_TOKEN（使用 Edit Cloudflare Workers 模板创建）与 CLOUDFLARE_ACCOUNT_ID，不写入任何项目文件。
  [STEP] 10 运行 npm run deploy 部署到 Cloudflare Workers，打开返回的 workers.dev 地址核验。
  [STEP] 11 绑定正式域名后再次访问首页、内页、/robots.txt 与 /sitemap-index.xml，确认 robots.txt 已放开 Allow。

::RUBRIC{A1: 分享图生成通过|check:cmd|run:"npm run og"|expect:0}
::RUBRIC{A2: 静态构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品站自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指出的文件名与字段名，对照 src/content.config.ts 的 schema 修正类型或字数长度|部署认证失败 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，确认令牌具备 Edit Cloudflare Workers 权限|用户并非做开发者工具或插件站 then 建议切换到更匹配的模板，如 radar 导航站、lumen SaaS 产品官网、quill 博客杂志、cohort 课程训练营、manual 文档手册、shelf 实物电商}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
