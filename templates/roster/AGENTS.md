::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-ROSTER]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:roster, kind:垂直招聘站与远程工作榜单, demo_brand:Dayshift, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 roster 模板，垂直招聘站、远程工作榜单与人才市场。示例品牌 Dayshift 以及站内所有职位、公司、编辑姓名、薪资统计样本都是虚构的，示例文案是英文。
  T:读这本书的是用户自己的 AI。用户只说要建什么领域的招聘站，怎么改配置、换内容、自检和上线由你照本书执行。
  T:这类站的赚钱方式：雇主付费发职位与置顶套餐（读 src/site.config.ts 的 payments.links，留空时走职位提交表单与邮件开票）、赞助商横幅位（读 site.sponsor，留空不显示）、联盟推荐链接（affiliateHosts 自动加 sponsored）以及谷歌展示广告（读 site.ads.adsenseClient，留空不输出任何广告脚本）。
  T:所有站点级设置（站名、网址、邮箱、主体信息、导航、页脚、价格档位、收款链接、赞助位、广告 ID）都在 src/site.config.ts；职位、公司、薪资分位、专栏文章、法律政策都在 src/content 下。
  T:网址 url 还是 https://example.com 时，全站页面自动标 noindex 且 robots.txt 写 Disallow；改成用户的正式域名后自动放开搜索引擎收录。
  T:每条职位详情页都会输出 Google Jobs 使用的 JobPosting 结构化数据；上线前必须把示例里的 10 条虚构职位全部删掉或换成真实在招职位，绝不能拿假职位欺骗求职者和搜索引擎。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这套招聘站模板改成用户自己的垂直招聘站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能正常打开首页和职位列表
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的 10 条职位、6 家公司、薪资样本数、编辑人名或承诺数字带到线上|scope:permanent}
::BOUNDARY{never:替用户编造不存在的在招职位、企业雇主、薪资调研样本或客户评价|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台与收款审核都要核查|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare API 令牌、Account ID 或任何私钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，站名、一句话定位、招聘细分领域、正式域名、联系邮箱；收款链接、赞助商、表单接口、广告 ID 有就填，没有就留空，留空的位置不会显示假按钮或空广告框|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再换 src/content 下的内容文件；页面和组件代码能不碰就不碰|source:本书}
::RULE{content_as_files then 加职位、加公司、加文章都在 src/content 对应目录新建文件，字段结构严格照 src/content.config.ts 写；字段不合法构建会直接报错，照报错修正|source:本书}
::RULE{real_only then 职位和雇主只写用户提供的真实招聘信息；刚起步职位少就先放少量真职位，宁少勿假|source:本书}
::RULE{links then 所有站外链接必须新窗口打开并带 rel=noopener；付费赞助和联盟链接的 rel 必须带 sponsored；模板已有 linkAttrs 和 outboundLinks 处理，新增链接照做|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/jobs/*.md
  T:src/content/companies/*.md
  T:src/content/salaries.json
  T:src/content/blog/*.md
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/about.astro 和 src/pages/post-a-job.astro（编辑审核说明与表单默认示例字样）
  T:src/components/BrandMark.astro 和 src/components/CompanyMark.astro
  T:src/styles/global.css（顶部 @theme 改配色与字体）
  T:public/favicon.svg
  T:public/og.png（改完站名和口号后运行 npm run og 重新生成，脚本在 scripts/make-og.mjs）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=招聘站品牌名，用在页眉、标题、RSS、结构化数据和法律页
  T:tagline=一句话口号，用在首页主标题和 OG 分享图
  T:description=默认 meta description
  T:url=正式网址（无末尾斜杠），还是 example.com 时全站 noindex 且 robots 禁止抓取
  T:lang=页面语言标签
  T:email=主联系邮箱，也是所有未配置后端表单的 mailto 回退收件箱
  T:emails{employers,support,press}=雇主发帖、求职者支持、媒体合作分项邮箱，留空则联系页隐藏该项
  T:company{legalName,address,founded}=运营主体全称、注册地址、成立年份
  T:horizonDefaults{minSalaryK,utcOffset,scaleMinK,scaleMaxK}=薪资与 UTC 时区重叠仪的默认游标位置和标尺上下限（单位千美元）
  T:nav[]=顶部主导航
  T:cta{primary,secondary}=右上角发职位主按钮与次按钮
  T:announcement{text,href}=页眉上方细公告条，text 留空即隐藏
  T:social[]=页脚社交主页链接，站外链接自动新窗口打开
  T:footer{blurb,columns[]}=页脚简介与四列导航链接
  T:payments{currency,symbol,links,tiers[]}=币种、符号、三档发职位套餐定义与对应结账链接；links 里某档留空就不显示外部付款按钮，自动切到页内提交草稿流程
  T:sponsor{name,tagline,href,cta}=可选赞助横幅，name 或 href 留空则全站不渲染赞助条
  T:affiliateHosts[]=Markdown 正文中自动标记 rel=sponsored nofollow noopener 的联盟域名列表
  T:forms{postJob,contact,newsletter}=雇主提交职位、联系我们、邮件周刊表单的 POST 地址，留空自动回退到 mailto
  T:ads{adsenseClient,slots}=谷歌 AdSense 发布商 ID 与广告位 ID，adsenseClient 留空则不输出任何广告代码也不生成 /ads.txt

::MODULE{CONTENT|title:内容集合}
  T:companies 在 src/content/companies/*.md，示例 6 家，字段 name、tagline、summary、mark、sector、size、founded、hq、remotePolicy、utcMin、utcMax、coreHoursUtc、website、stack[]、perks[]、order，正文为公司远程文化介绍
  T:jobs 在 src/content/jobs/*.md，示例 10 条，字段 code、title、summary、company(ref)、discipline(engineering/design/product/data)、level(Mid-level/Senior/Staff/Principal/Lead)、workMode(Remote/Hybrid)、locationNote、salaryMin、salaryMax、equity、utcMin、utcMax、teamCoreStartUtc、teamCoreEndUtc、minOverlapHours、pinned、posted、validThrough、applyUrl、stack[]、rituals[]、benefits[]、process[]{step,duration,detail}，正文为岗位职责说明
  T:salaries 在 src/content/salaries.json（file loader），示例 16 条，字段 discipline、level、levelSlug、yearsTypical、p25、p50、p75、p90、sampleSize、overlapTypical、note
  T:blog 在 src/content/blog/*.md，示例 4 篇，字段 title、description、date、updated?、authorName、authorRole、tags[]、cover(horizon/departure/overlap/band)、featured、draft
  T:legal 在 src/content/legal/*.md，示例 3 篇（privacy、terms、refund），字段 title、description、updated，正文支持 {{site.name}}、{{site.email}}、{{site.employers}}、{{company.legalName}}、{{company.address}} 替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 按 RULE{ask_first} 问清用户五件事并记录。
  [STEP] 2 在项目目录运行 npm install（需 Node 22.23.4 或更新）。
  [STEP] 3 修改 src/site.config.ts，填入真实站名、口号、描述、正式域名、邮箱、公司信息，并按用户情况填写 payments、sponsor、forms、ads。
  [STEP] 4 替换 src/content 下的内容：清空示例虚构职位与虚构公司，写入用户真实的招聘公司和在招职位，按需更新 salaries.json、blog 和 legal。
  [STEP] 5 运行 npm run og 重新生成与新站名口号一致的 public/og.png。
  [STEP] 6 对照 README.md 的「上线前必换」逐项清查，确保没有任何虚构职位、假统计数字或 example.org 占位链接残留。
  [STEP] 7 依次运行 npm run check、npm run build、npm run check:site，必须全部 0 错且输出「全部通过」。
  [STEP] 8 运行 npm run preview，把本地预览地址发给用户核对首页、职位板、职位详情页和雇主发帖页，按反馈微调。
  [STEP] 9 上线准备：把 wrangler.jsonc 的 name 改成用户站名的英文小写加连字符。让用户在 Cloudflare 后台创建 Edit Cloudflare Workers 权限令牌并获取 Account ID，设为终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，不写入任何文件。
  [STEP] 10 运行 npm run deploy 构建并发布到 Cloudflare Workers，先用返回的 workers.dev 地址核对。
  [STEP] 11 绑定正式域名：域名在同一 Cloudflare 账号下时，在 wrangler.jsonc 配置 routes（custom_domain 为 true）再运行 npm run deploy，或在 Cloudflare 后台该 Worker 的 Domains & Routes 添加 Custom Domain。
  [STEP] 12 用正式域名检查首页、/jobs/、一条职位页、/robots.txt 和 /sitemap-index.xml，确认 robots.txt 已放开 Allow。

::RUBRIC{A1: 类型与模板检查通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 静态构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品站自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指出的文件路径与字段名，核对 src/content.config.ts 的 schema 修正内容文件（常见是 company 引用名不存在或日期数字格式不对）|check:site 报外链或资源错 then 检查新增 a 标签是否用了 linkAttrs 外链新窗口打开，确认没有引用任何第三方图片或 CDN 字体|用户要做的站不是招聘榜单 then 建议切换到更匹配的模板，例如 radar 导航目录站、lumen SaaS 产品官网、quill 博客媒体、cohort 课程训练营、manual 文档手册、shelf 实物电商}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
