::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-CIPHER]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:cipher, kind:加密协议、零知识证明、Web3 链上基建与密码学官网, demo_brand:Nullproof, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 cipher 模板，面向零知识证明协议、可验证计算网络、Rollup 证明器与排序器基础设施、密码学 SDK 及链上安全基建官网。示例品牌 Nullproof 及所有版本号、电路门数、审计机构、Git 提交哈希、研究论文与团队成员姓名均为虚构，示例文案为英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么协议或基建站，怎么改配置、换内容、自检和上线由你照本书执行。
  T:这类站的变现方式是托管多 GPU 证明集群与高并发 RPC 订阅收款（按钮读 src/site.config.ts 的 payments.links）、独享排序器与定制电路审计大额合同咨询、生态资助与赞助入口（读 grantUrl）以及密码学研究文章可选谷歌广告位（读 ads.adsenseClient）。
  T:所有站点级配置都在 src/site.config.ts；交互证明器负载、标准电路、安全审计档案、价格方案、对比表、常见问题、研究员、技术论文与法律条款都在 src/content 下按文件管理。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；改成正式域名后自动放开收录。
  T:首屏与 /verifier/ 页的交互式浏览器 WebCrypto SHA-256 承诺证明器、单字节篡改检测器及批量成本模拟器完全由 src/content/workloads.json 驱动；1-Bit Bayer 点阵插画由 src/components/BayerDither.astro 在构建期确定性生成，零外部图片依赖。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的密码学协议、零知识证明或链上基础设施官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，电路指标与安全审计均为真数据，用户看过并确认

::BOUNDARY{never:让示例里虚构的第三方审计机构、假 Commit 哈希、11.8 kB 跑分、虚构电路和假研究员姓名上线|scope:permanent}
::BOUNDARY{never:替用户伪造未完成的安全审计报告、形式化验证背书、吞吐量跑分、SLA 赔付承诺或代币收益暗示|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几页，收款平台、企业采购与广告审核都要检查|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；广告脚本仅在用户填写 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID、RPC 私钥或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，协议或项目名、一句话定位、核心技术方向与目标客户、正式域名、联系邮箱；代码仓库链接、SDK 安装命令、集群收款链接、生态资助链接、真实审计报告和广告 ID 有就填，没有就留空或精简，留空的位置会自动回退或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再换 src/content 下的内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 增删电路、审计档案、研究论文或套餐都在 src/content 对应目录操作，字段严格照 src/content.config.ts 的结构写；构建报错就按报错位置补齐字段|source:本书}
::RULE{real_only then 安全审计报告、提交哈希、证明耗时、约束门数与费用节省比例只能写用户给的真实数据；用户暂时没有外部审计就先隐藏或如实说明待审计，严禁造假|source:本书}
::RULE{links then 指向外部网站的链接必须带 target=_blank 和 rel=noopener，赞助或联盟域名加 sponsored；模板的 linkAttrs 和 Markdown 插件已自动处理，新增链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/workloads.json（首屏与 /verifier/ 交互式 SHA-256 承诺证明器与批量成本模拟数据）
  T:src/content/circuits/*.md（标准电路规格、约束门数、耗时与 SDK 示例）
  T:src/content/audits/*.md（独立安全审计档案、Commit 哈希与漏洞修复表）
  T:src/content/plans/*.json、src/content/compare.json、src/content/faq.json（开源版、托管集群与独享排序器方案）
  T:src/content/team/*.json 与 src/content/research/*.md（密码学团队与技术论文）
  T:src/content/legal/*.md（privacy、terms 含非金融无代币声明、refund）
  T:src/styles/global.css（顶部 @theme 改配色与字体）
  T:public/favicon.svg、src/components/Mark.astro 与 src/components/BayerDither.astro（像素标志与 1-Bit Bayer 点阵插画）
  T:public/og.png（改完站名和口号后运行 npm run og 由 scripts/make-og.mjs 重新生成）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=协议或网络名称，用于页眉、标题、SEO 与法律页占位符
  T:sdkPackage=开发者 SDK 包名，用于代码示例与占位符
  T:cliBinary=命令行可执行程序名
  T:tagline=一句话口号，用于首页标题与 OG 双色分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:protocolVersion=当前协议规范版本号
  T:proofSize=定长证明体积标签（如 11.8 kB）
  T:verifyTime=验证耗时标签（如 1.9 ms）
  T:coreLicense=开源许可证名称（如 Apache-2.0 / MIT）
  T:url=正式网址（末尾不带斜杠）；仍是 example.com 时全站 noindex 且 robots.txt 写 Disallow
  T:lang=页面语言代码
  T:email=主联系邮箱，用于页脚、法律页 {{site.email}} 与表单 mailto 回退
  T:emails{enterprise,audits,grants,security}=联系页分栏收件箱，某项留空则隐藏该项
  T:company{legalName,address,founded}=基金会或公司法律全称、注册地址与成立年份
  T:repoUrl=源码仓库外链
  T:specUrl=形式化规范文档外链
  T:grantUrl=生态资助申请外链，留空时按钮自动跳 /contact/?topic=grant
  T:install{ts,rust,cli}=SDK 与命令行安装命令
  T:social[]{label,href}=代码库、规范、论坛与状态页外链
  T:nav[]{label,href}=顶部主导航
  T:cta{primary,secondary,enterprise}=页眉与行动按钮
  T:announcement{text,href}=顶部协议状态公告条，text 留空则隐藏
  T:footer{blurb,columns[]}=页脚简介与四列导航
  T:payments{currency,symbol,links}=币种符号与 open、cluster、sequencer 的月付（monthly）和年付（annual）结账链接，留空则回退到电路目录或联系页
  T:formEndpoint=联系表单后端地址，留空则走访客本地邮件客户端
  T:affiliateHosts[]=Markdown 中自动附加 sponsored 属性的外部域名列表
  T:ads{adsenseClient,slots}=谷歌广告发布商 ID 与研究论文广告位 ID，adsenseClient 留空则全站不输出任何广告脚本且不生成 /ads.txt

::MODULE{CONTENT|title:内容集合}
  T:workloads 在 src/content/workloads.json，示例 4 条，字段 id、name、shortLabel、domainTag、circuitSlug、defaultBatch、proofSizeKb、constraintsPerOp、directL1CostUsd、fixedSettlementUsd、proverPerOpUsd、baseProveMs、perOpProveMs、verifyMs、defaultPayload、leaves[3]、summary
  T:circuits 在 src/content/circuits/*.md，示例 6 条，字段 name、code、category(Rollup/Privacy/Consensus/Compute)、arithmetization、constraints、proofSizeKb、proveTimeSec、verifyTimeMs、peakRamGb、auditStatus(Formally Verified/Audited)、auditId、summary、publicInputs[]、privateWitness[]、sdkSnippet、featured、order，正文为电路架构与门预算表
  T:audits 在 src/content/audits/*.md，示例 4 条，字段 title、firm、date、commitHash、protocolVersion、scope[]、summary、counts{critical,high,medium,low,informational}、findings[]{code,severity,title,module,status,fixCommit}、order，正文为审计摘要
  T:plans 在 src/content/plans/*.json，示例 3 条（open、cluster、sequencer），字段 id、name、badge、blurb、priceMonthly、priceAnnual、unit、note?、features[]、cta、featured、contactSales、order
  T:compare 在 src/content/compare.json，示例 12 条，字段 id、group、feature、values（按 plan id 映射布尔值或短文本）
  T:faq 在 src/content/faq.json，示例 7 条，字段 id、question、answer、on[](home/pricing/verifier)
  T:team 在 src/content/team/*.json，示例 4 条，字段 name、handle、role、bio、focus、order
  T:research 在 src/content/research/*.md，示例 4 条，字段 title、subtitle、description、date、updated?、author(ref team)、paperId、tags[]、plate(sphere/merkle/hypercube/horizon)、readout、featured、draft
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 title、subtitle、description、updated，正文支持 {{site.name}} 等配置占位符

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 按 RULE{ask_first} 问清用户五项基本信息并记录。
  [STEP] 2 在模板项目根目录运行 npm install（需 Node 22.23.4 或更新版本）。
  [STEP] 3 修改 src/site.config.ts，填入真实协议名、SDK 包名、正式域名 url、安装命令、仓库地址、邮箱与集群收款链接。
  [STEP] 4 按 MODULE{CONTENT} 替换 src/content 下的交互负载、标准电路、真实安全审计记录、证明集群定价、研究论文与法律条款。
  [STEP] 5 运行 npm run og 重新生成与新站名及口号匹配的 public/og.png。
  [STEP] 6 对照 README.md 的「上线前必换」逐条核查，确认没有遗留虚构审计机构、假 Commit 哈希、虚构跑分、虚构电路或假人名。
  [STEP] 7 运行 npm run build 与 npm run check:site，确保两项均 0 错误且输出全部通过。
  [STEP] 8 本地运行 npm run preview 让用户核对首页交互式 SHA-256 证明器、电路页、审计页与定价页，按反馈微调。
  [STEP] 9 把 wrangler.jsonc 的 name 改为英文小写连字符站名；引导用户在终端设置环境变量 CLOUDFLARE_API_TOKEN（使用 Edit Cloudflare Workers 模板创建）与 CLOUDFLARE_ACCOUNT_ID，不写入任何项目文件。
  [STEP] 10 运行 npm run deploy 部署到 Cloudflare Workers，打开返回的 workers.dev 地址核验。
  [STEP] 11 绑定正式域名后再次访问首页、内页、/robots.txt 与 /sitemap-index.xml，确认 robots.txt 已放开 Allow。

::RUBRIC{A1: 分享图生成通过|check:cmd|run:"npm run og"|expect:0}
::RUBRIC{A2: 静态构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品站自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指出的文件名与字段名，对照 src/content.config.ts 的 schema 修正类型或字数长度|部署认证失败 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，确认令牌具备 Edit Cloudflare Workers 权限|用户并非做加密协议或可验证计算基建站 then 建议切换到更匹配的模板，如 launchpad 开源命令行与插件站、lumen SaaS 产品官网、manual 文档手册、radar 导航站、quill 技术博客}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
