::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-NEXUS]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:nexus, kind:AI Agent 技能、MCP 服务与工作流市场站, demo_brand:Skillloom, stack:Astro 7 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 nexus 模板，面向开发者的 AI Agent 技能包、本地 MCP 协议服务与确定性提示词工作流市场站。示例品牌 Skillloom 以及所有技能哈希、发布者、作者、评测数据、联盟伙伴均为虚构英文演示内容，不含任何真实 AI 厂商或 IDE 商标。
  T:读这本书的是用户自己的 AI。用户只说要做什么站，怎么改配置、换内容、检查和上线由你照本书执行。
  T:这套模板支持四条变现路径，分别是卖 Pro 技能工作流组合包、卖验证发布者置顶席位、放隔离算力或网关联盟链接、以及接入谷歌广告。
  T:全站配置集中在 src/site.config.ts，重复性内容全部放在 src/content 下，一条内容对应一个独立文件。
  T:当 src/site.config.ts 的 url 还是 https://example.com 时，整站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开搜索引擎收录。
  T:全站核心交互是五种通用宿主配置实时变形（Terminal CLI、JSON MCP Host、TOML Harness、Skill Markdown、cURL HTTP）加三步空跑追踪与零信任权限矩阵，全部由 src/content/skills/*.md 的结构化字段自动编译驱动。
  T:提交页与联系页的表单在未填 formEndpoint 时会自动回退为 mailto 邮件唤起，无需后端也能收信。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这套 nexus 模板改成用户自己的真实站点，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能正常访问首页与目录页
  DONE_WHEN: 线上正式域名可打开，README.md 中「上线前必换」逐条清零，用户核对确认

::BOUNDARY{never:让示例里虚构的 SHA-256 哈希、发布者组织、评测百分比、作者人名、虚拟联盟链接直接上线|scope:permanent}
::BOUNDARY{never:替用户编造未提供的事实，包括下载量、客户评价、安全认证、公司地址或团队成员|scope:permanent}
::BOUNDARY{never:在示例或公共模板文案里写入真实 AI 厂商与编辑器商标名称|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台和收款渠道审核都会核查|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本仅在用户填写 adsenseClient 后由模板按需加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare API 令牌、账号 ID 或任何私钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前先问清用户五件事，分别是站名、一句话定位、收录细分领域、正式域名、联系邮箱；收款链接、联盟链接、表单接口和广告 ID 有就填，没有就留空|source:本书}
::RULE{config_first then 先改 src/site.config.ts 并运行 npm run og 重新生成分享图，再替换 src/content 下的内容文件，同时把 src/lib/hosts.ts 里的示例下载域名改成用户自己的仓库或包地址|source:本书}
::RULE{content_as_files then 新增或修改技能包、组合包、文章或作者都在 src/content 对应子目录操作，严格遵守 src/content.config.ts 的字段约束|source:本书}
::RULE{real_only then 只上线用户真实审核或发布的包与真实价格条款，数量少也没关系，宁少勿假|source:本书}
::RULE{links then 所有站外链接必须新窗口打开并带 rel=noopener，联盟推广链接必须带 rel="sponsored noopener"，模板的 linkAttrs 工具函数已内置该规则|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/lib/hosts.ts（把示例安装域名 registry.example.org 改成用户自己的真实分发地址）
  T:src/content/skills/*.md
  T:src/content/bundles/*.json
  T:src/content/blog/*.md
  T:src/content/authors/*.json
  T:src/content/legal/*.md
  T:public/favicon.svg
  T:src/components/Mark.astro（左上角跳线台图标）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）
  T:src/styles/global.css（仅需改顶部 @theme 配色与字体变量）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=站点或注册表品牌名称，用于页头、页面标题、分享图和法律页
  T:edition=站名右侧的规范或目录版本小标，例如 SPEC v2.4
  T:tagline=一句话口号，用于首页标题与 OpenGraph 分享图
  T:description=默认 meta description，保持 120 到 160 字符
  T:url=正式站点网址，无末尾斜杠；保持 https://example.com 时全站 noindex 且 robots.txt 写 Disallow
  T:lang=页面 html lang 语言属性
  T:email=主联系邮箱，用于页脚、法律条款与表单 mailto 回退
  T:emails.publishers/support/security=联系页分渠道邮箱，任意一项留空即自动隐藏该卡片
  T:company.legalName/address/founded=公司法定名称、注册地址与成立年份
  T:social[]=页脚外部社区与源码链接，自动新窗口打开
  T:nav[]=顶部主导航菜单
  T:cta.primary/secondary=页头右侧行动按钮
  T:announcement.text/href=页头顶部通告读数条，text 留空即整条隐藏
  T:footer.blurb/columns[]=页脚简介与四栏导航链接
  T:payments.currency/symbol=结算币种与货币符号
  T:payments.featuredSlotMonthly=提交页验证发布者置顶席位的月费数字
  T:payments.links=各商业组合包（对应 src/content/bundles 的 id）及 featured-slot 的结账链接；留空时自动引导至联系页或提交表单
  T:affiliates[]=隔离算力或网关联盟伙伴列表，渲染带 sponsored noopener 的外链；清空数组或 href 留空即不显示
  T:formEndpoint=提交页与联系页表单的后端接收地址，留空时自动使用访客本地邮件客户端发送
  T:ads.adsenseClient=AdSense 发布商编号，留空时不输出任何广告脚本、广告位或 ads.txt
  T:ads.slots.article/directory=博客文章页与技能目录页的广告位 slot 编号

::MODULE{CONTENT|title:内容集合}
  T:skills 在 src/content/skills/*.md，示例 10 条，字段含 title、summary、kind（Skill 或 MCP Server 或 Workflow）、category（8 个工程分类之一）、tier（Free 或 Pro）、version、tokens（80 到 500 整数）、sha256（64 位十六进制）、publisher、verifiedPublisher、heroFeatured、featuredOrder、updated、toolName、capabilities（filesystem、network、networkHosts、secrets）、inputParams[]、sampleArgs、trace（trigger、toolCall、verdict）、prompts[]、affiliatePartnerId?
  T:bundles 在 src/content/bundles/*.json，示例 3 条，字段含 id（对应 payments.links 键名）、name、tagline、price、billingLabel、licenseScope、featured、order、skills[]（引用 skills）、highlights[]、deliverables[]、ctaLabel
  T:blog 在 src/content/blog/*.md，示例 4 条，字段含 title、description、date、updated?、author（引用 authors）、tags[]、diagram（budget 或 sandbox 或 schema 或 boundary）、featured、draft
  T:authors 在 src/content/authors/*.json，示例 4 条，字段含 name、role、handle、bio、focus、order
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段含 title、description、updated，正文可用 {{site.name}}、{{site.email}}、{{company.legalName}} 等占位符

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 按 RULE{ask_first} 问清用户五项基础信息与变现链接配置并记录。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.23.4 或更高版本）。
  [STEP] 3 修改 src/site.config.ts 填入品牌名、口号、正式 url、邮箱、公司主体及收款、联盟、广告配置，然后运行 npm run og 更新 public/og.png。
  [STEP] 4 按用户实际分发地址更新 src/lib/hosts.ts 中的命令模板，再把 src/content/authors、src/content/skills、src/content/bundles 和 src/content/blog 替换为用户真实内容。
  [STEP] 5 打开 README.md 的「上线前必换」清单逐项核对清理，确保没有虚构哈希、虚构团队、虚构评测数字或 example.org 占位外链残留。
  [STEP] 6 依次运行 npm run check、npm run build 和 npm run check:site，确认全部 0 错通过。
  [STEP] 7 运行 npm run preview 让用户检查首页五宿主切换与空跑追踪、/skills/ 筛选页、一个技能详情页以及 /bundles/ 和 /submit/ 页面，按反馈调整。
  [STEP] 8 上线准备，将 wrangler.jsonc 的 name 改为用户站名的英文小写加连字符；指导用户在 Cloudflare 后台使用 Edit Cloudflare Workers 模板创建 API 令牌并复制账号 ID，在终端设置环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，绝不写入任何文件。
  [STEP] 9 运行 npm run deploy 完成构建与上传，打开返回的 workers.dev 地址核验。
  [STEP] 10 绑定正式域名，在 Cloudflare Worker 后台添加 Custom Domain 或在 wrangler.jsonc 配置 routes 后再次运行 npm run deploy。
  [STEP] 11 通过正式域名访问首页、/skills/、/robots.txt、/llms.txt 与 /sitemap-index.xml，确认 robots.txt 已放开收录。

::RUBRIC{A1: 类型与模板检查通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 静态构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品站自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看终端指出的内容文件名与字段名，对照 src/content.config.ts 修正字段格式（例如 sha256 必须满 64 位、tokens 不超过 500、author 与 skills 引用存在）|部署报认证错误 then 核对终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID 是否已导出且令牌具备 Edit Cloudflare Workers 权限|用户需要的并不是开发者技能与协议服务市场站 then 建议选用同仓库更贴合的模板，例如 radar AI 工具导航站、lumen SaaS 产品官网、manual 技术文档站、quill 博客杂志站、cohort 课程训练营站或 shelf 实物电商站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
