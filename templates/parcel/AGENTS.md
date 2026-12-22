::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-PARCEL]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:parcel, kind:房产租售、买手经纪、建筑空间与园区招商站, demo_brand:Cornerstone, stack:Astro 7 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 parcel 模板，面向房产买手经纪、建筑住宅租售、设计工作室与商业园区空间招商及城市街区指南。示例品牌 Cornerstone 与全部房源、街区单价、经纪人姓名、执业编号、合作机构均为虚构，示例文案为英文。
  T:读这本书的是用户自己的 AI。用户只说明要做什么空间或房产站，改配置、换房源、校验到部署上线均照本书执行。
  T:这类站的变现方式有五种，房产买卖与商业空间租赁预约撮合，业主卖房或招租在线估值获客（/valuation/），开发商与园区精选测绘推广套餐收款（site.payments.links，留空不显示付款按钮），按揭与测绘搬迁联盟推荐（site.partners，自动加 sponsored），以及街区指南与建筑文章展示广告（site.ads.adsenseClient，留空零广告代码）。
  T:所有站点级配置都在 src/site.config.ts；房源、街区、经纪人、建筑手记与法律政策都在 src/content 下，一条内容一个独立文件。
  T:当 src/site.config.ts 里的 url 还是 https://example.com 时，全站自动输出 noindex,nofollow 且 robots.txt 禁止抓取；换成正式域名后自动开启收录并输出 sitemap 地址。
  T:全站零外部静态资源，户型平面图（src/components/Floorplan.astro）、建筑立面图（ElevationArt.astro）、街区肌理图（DistrictMap.astro）、经纪人几何铭牌（BrokerPlate.astro）均为本地内联 SVG；字体全部来自本地 Fontsource 包。
  T:月供与租金回报率计算器及 /valuation/ 在线估值器均为纯浏览器端数学估算，上线时必须保留「仅供估算、不构成金融或正式评估建议」的免责声明。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把 parcel 模板改成用户自己的房产经纪、空间招商或街区指南网站，并部署到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页与房源页
  DONE_WHEN: 线上可访问，README「上线前必换」逐条清完，无任何虚构房源、虚构单价或虚构执业证号残留，用户确认通过

::BOUNDARY{never:让示例里虚构的房源、街区单方价、成交参考记录、开放日时间、经纪人姓名与虚构执业编号上线|scope:permanent}
::BOUNDARY{never:替用户编造未提供的房源面积、价格、层高、能耗等级、公司地址或经纪牌照号|scope:permanent}
::BOUNDARY{never:删掉月供计算器与在线估值页面的非金融建议免责声明，或删掉 about contact privacy terms refund 必备合规页面|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、地图或图片；广告脚本仅在用户填写 adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何私钥写进项目代码或配置文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，品牌或机构名、一句话定位、覆盖城市与空间类型、正式域名、联系邮箱；收款链接、联盟链接、表单接口和广告 ID 有就填，没有就留空，留空的位置不会显示|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再替换 src/content 下的街区、经纪人、房源和文章；组件与布局代码非必要不改动|source:本书}
::RULE{content_as_files then 新增房源、街区、经纪人或文章都在对应目录新建独立文件，字段严格对齐 src/content.config.ts；构建报错时按提示字段补齐|source:本书}
::RULE{real_only then 只发布用户拥有真实委托或确认过的数据；房源少就先上少量真房源，宁少勿假|source:本书}
::RULE{links then 站内链接统一以斜杠结尾；站外链接必须新窗口打开且带 noopener，联盟与付费推荐链接同时带 sponsored|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/listings/*.md
  T:src/content/districts/*.md
  T:src/content/agents/*.json
  T:src/content/journal/*.md
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/styles/global.css（顶部 @theme 改色彩与字体令牌）
  T:public/favicon.svg
  T:public/og.png（改完站名或口号后运行 npm run og，由 scripts/make-og.mjs 重新生成）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=品牌名，显示在页眉、页面标题、政策与结构化数据
  T:tagline=一句话口号，用在首页标题、页脚与 OG 分享图
  T:description=默认 meta 描述（建议 120 至 160 字符）
  T:url=正式站点网址，还是 example.com 时整站 noindex 且 robots.txt 写 Disallow
  T:lang=页面语言代码
  T:locale=金额与数字格式区域
  T:email=主联系邮箱（联系页、页脚、政策正文 {{site.email}} 与表单 mailto 回退）
  T:emails{valuations,lettings,developers}=估值台、租赁台、开发商合作台分项邮箱，留空自动隐藏
  T:company{legalName,address,officeHours,licenseNote,founded}=公司法定全称、办公地址、营业时间、经纪备案号说明、创立年份
  T:social[]=外部主页链接（label、href），自动新窗口打开
  T:nav[]=顶部主导航菜单
  T:cta{primary,secondary}=页眉与行动按钮文案和路径
  T:announcement{text,href}=页眉上方开放日公告条，text 留空即隐藏
  T:footer{blurb,columns[]}=页脚简介与四栏导航链接
  T:calculator{downPaymentPercent,interestRatePercent,termYears,closingCostPercent,annualExpensesPercent,disclaimer}=月供与租金回报率计算器默认参数及非金融建议免责声明
  T:payments{currency,symbol,packages[],links}=币种符号、开发商推广套餐定义与外部收款链接；links 里对应 id 留空时不显示付款按钮，自动回退到联系咨询页
  T:partners[]=按揭、测绘、搬迁联盟合作卡片（name、category、summary、cta、href），设为空数组即整块隐藏
  T:affiliateHosts[]=Markdown 正文里指向这些域名的链接自动附加 sponsored nofollow noopener
  T:formEndpoint=联系与估值表单提交接口地址，留空则自动调用访客邮件客户端发送
  T:ads{adsenseClient,slots{guide,journal}}=谷歌广告客户端 ID 与街区指南、文章广告位 ID，adsenseClient 留空时全站不输出任何广告代码且不生成 /ads.txt
  T:ogImage=默认分享图路径
  T:themeColor=浏览器主题色

::MODULE{CONTENT|title:内容集合}
  T:listings 在 src/content/listings/*.md，示例 9 条（6 套在售 sale、2 套招租 rent、1 套成交基准 sold），字段 lotCode、title、summary、tenure、useType、district(ref)、street、price、areaSqm、outdoorSqm、outdoorKind、rooms、bedrooms、bathrooms、ceilingHeightM、floorLabel、yearBuiltOrConverted、aspectDegrees、energyRating、serviceChargeMonthly、tenureDetail、openHouse?、soldNote?、floorplan、elevation、agent(ref)、featured、heroShowcase、order、roomSchedule[]{name,dimensions,sqm,orientation,notes}、highlights[]，正文为建筑结构与维护说明
  T:districts 在 src/content/districts/*.md，示例 4 条，字段 code、name、tagline、summary、medianSqmSale、medianSqmRent、yoyChange、era、ceilingTypical、transitMinutes、transitStation、greenSpace、dominantStock、mapVariant、landmarks[]{name,kind,walkMinutes}、order，正文为街区建筑肌理与单价驱动因素分析
  T:agents 在 src/content/agents/*.json，示例 4 条，字段 code、name、role、background、specialtyDistricts(ref[])、languages[]、email、phone、licenseCode、portraitVariant、order
  T:journal 在 src/content/journal/*.md，示例 4 条，字段 title、description、date、updated?、author(ref)、category、diagram、featured、draft
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 title、description、updated，正文支持 {{site.name}}、{{company.legalName}}、{{company.address}}、{{site.email}} 等记号

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 按 RULE{ask_first} 问清用户五项核心信息并记录。
  [STEP] 2 在项目目录运行 npm install（需 Node 22.23.4 或更新）。
  [STEP] 3 修改 src/site.config.ts，填入品牌名、口号、正式 url、邮箱、公司信息及用户提供的收款、联盟或广告配置，再运行 npm run og 更新 public/og.png。
  [STEP] 4 先替换 src/content/districts 和 src/content/agents，再把 src/content/listings 下的虚构房源替换为用户真实房源，字段照 MODULE{CONTENT} 填写。
  [STEP] 5 对照 README.md 的「上线前必换」逐条核查清理，确保无任何虚构房源、虚构单价、虚构顾问或虚构证号残留。
  [STEP] 6 运行 npm run build 与 npm run check:site，确认两项均 0 错通过。
  [STEP] 7 运行 npm run preview，请用户检查首页日照罗盘、房源筛选页、一套房源详情页和在线估值页，按反馈微调。
  [STEP] 8 上线准备，把 wrangler.jsonc 的 name 改成用户站名的英文小写加连字符；引导用户在 Cloudflare 后台用 Edit Cloudflare Workers 模板创建令牌并复制账号 ID，在终端设置环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，绝不写进文件。
  [STEP] 9 运行 npm run deploy 构建并发布到 Cloudflare Workers，打开返回的 workers.dev 地址核对。
  [STEP] 10 绑定正式域名，在 Cloudflare Worker 后台添加 Custom Domain 或在 wrangler.jsonc 配置 routes 后再次运行 npm run deploy。
  [STEP] 11 用正式域名访问首页、/listings/、/valuation/、/robots.txt 与 /sitemap-index.xml，确认 robots.txt 已放开抓取。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的内容文件与字段名，核对 src/content.config.ts 修正字段类型或补齐关联的 district 与 agent 文件|部署报认证错误 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 是否正确设置且令牌具备 Edit Cloudflare Workers 权限|用户需要完全不同的站型 then 建议改用同库更匹配的模板，例如 radar 导航站、lumen 软件产品官网、quill 博客杂志、cohort 课程训练营、manual 文档站或 shelf 实物电商站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
