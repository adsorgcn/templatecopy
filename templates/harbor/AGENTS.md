::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-HARBOR]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:harbor, kind:精品酒店与民宿木屋直订站, demo_brand:Tidehouse, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 harbor 模板，精品酒店、民宿客栈、度假木屋与空间直订站。示例品牌 Tidehouse 和里面所有房号、房价、经纬度、船班、主理人姓名、住客留言都是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要开什么民宿或酒店站，怎么改、怎么上线由你照本书做。
  T:这类站的赚钱方式是客房与木屋免佣金直订、四季连住套餐、晚间餐桌预订、礼品房券收款，以及周边手记的联盟链接和可选展示广告。
  T:所有站点级信息（店名、正式域名、邮箱、电话、经纬度、入住退房时间、四季日照海温、直订链接、礼券收款链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的内容都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:内置的海角总平面图和六套尺寸建筑平面图是演示房型的内联 SVG 线稿；用户有真实建筑图或客房实景照片时，可把图片放进 public 并在房型页替换或补充。
  T:直订链接 bookingUrl 和礼券收款链接 payments.links 留空时不显示外部付款按钮，统一走站内 /book/ 预订登记台（支持 formEndpoint 或 mailto 邮件回退）。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这套模板改成用户自己的酒店或民宿直订站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页与直订页
  DONE_WHEN: 线上能正常打开，README 上线前必换逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的房价、经纬度、交通时刻表、主理人姓名、住客留言上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，例如房间面积、距离车站多远、餐标价格、免费退改天数|scope:permanent}
::BOUNDARY{never:删掉这几页 about contact privacy terms refund，收款平台与广告审核都要看|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本只在用户填了广告 ID 后由模板自己加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，民宿或酒店名、一句话定位、房型与所在地概况、正式域名、联系邮箱；直订收款链接、礼券收款链接、表单接口、广告 ID 有就填，没有就留空，留空的位置不会显示|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再改 src/content 下的房型、套餐、菜单和政策；组件和页面代码能不碰就不碰|source:本书}
::RULE{content_as_files then 加一间房型、一个套餐、一张礼券或一篇周边手记就在对应目录新建一个文件，字段照同目录已有文件写；字段不对构建会报错，照报错补齐|source:本书}
::RULE{real_only then 内容只写用户给的或用户确认过的；没有真实住客留言就删掉房型里的 guestNote 字段，首页留言区会自动隐藏|source:本书}
::RULE{links then 指向外部网站的链接一律新窗口打开并带 noopener；联盟推荐域名放进 site.affiliateHosts 自动加 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/rooms/*.md
  T:src/content/offers/*.json
  T:src/content/vouchers/*.json
  T:src/content/supper.json
  T:src/content/journal/*.md
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/about.astro 和 src/pages/contact.astro（品牌故事、交通路线与到达示意图）
  T:src/styles/global.css（顶部 @theme 改配色与字体）
  T:public/favicon.svg
  T:public/og.png（改完站名或口号后用 npm run og 重新生成，脚本在 scripts/make-og.mjs）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=民宿或酒店名，用在页眉、标题、分享图、政策和结构化数据
  T:tagline=一句话口号，用在首页标题和 OG 分享卡片
  T:description=默认 meta 描述
  T:url=站点正式网址，还是 example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang 和 locale=页面语言与金额日期区域格式
  T:email 和 phone=前台联系邮箱和电话（页脚、联系页、政策正文里的 {{site.email}}、表单 mailto 回退都读这里）
  T:company{legalName,address,founded}=营业主体全称、详细地址、开业年份
  T:coordinates{display,lat,lng,elevation,harborCode}=经纬度与海拔读数，用在建筑左栏与 LodgingBusiness 结构化数据
  T:stay{totalKeys,checkIn,checkOut,breakfast,sauna,supper,dogs,portalMarkupPct,directPerk,freeCancelDays,weatherPolicyDays}=总房数、入住退房时间、餐饮桑拿时段、宠物规则、对比第三方平台佣金比例、直订礼遇、免费退改天数与天气保留天数
  T:seasons[]=四个季节的 id、名称、月份、昼长、海温、高潮时间和季节说明，驱动四季日照选房器与房价表
  T:defaultSeason 和 defaultNights=选房器与直订台默认季节和默认入住晚数
  T:announcement{text,href}=顶部公告条，text 留空即隐藏
  T:nav[] 和 cta{label,href}=顶部主导航与右侧直订按钮
  T:social[] 和 footer{blurb,columns[]}=外部主页链接（新窗口打开）与页脚四栏导航
  T:bookingUrl=可选的外部直订引擎结账地址，填了才在 /book/ 显示即时结账外链按钮
  T:payments{currency,symbol,links}=币种与每张礼券对应的收款链接，留空的礼券自动跳到 /book/ 登记台
  T:formEndpoint=预订台与联系页表单后端地址，留空自动回退为发邮件
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 sponsored nofollow
  T:ads{adsenseClient,slots}=谷歌广告发布商 ID 与手记广告位，留空全站不输出任何广告脚本且不生成 /ads.txt
  T:ogImage 和 themeColor=默认分享图路径与浏览器主题色

::MODULE{CONTENT|title:内容集合}
  T:rooms 在 src/content/rooms/*.md，示例 6 条（共 7 间房），字段 title、roomNumber、keys、wing、planId、areaSqm、dimensions{widthM,depthM,ceilingM}、bed、occupancy、maxGuests、aspect、floorLabel、dogsWelcome、hasTub、hasStove、rates{spring,summer,autumn,winter}、summary、highlightPerk、amenities[]、guestNote?{quote,guest,origin,season}、order，正文为空间介绍
  T:offers 在 src/content/offers/*.json，示例 4 条，字段 title、season、nights、room(ref)、packagePrice、regularPrice、validWindow、tag、summary、includes[]、order
  T:vouchers 在 src/content/vouchers/*.json，示例 4 条，字段 title、code、amount、validMonths、forGuests、summary、deliveryNote、order
  T:supper 在 src/content/supper.json（file loader），示例 4 组，字段 id、title、hours、residentNote、summary、order、items[]{name,detail,provenance}
  T:journal 在 src/content/journal/*.md，示例 4 篇，字段 title、description、date、author、season、readingMinutes、fieldDatum、coordinates、motif(sauna/footpath/foraging/boat)、relatedRoom?(ref)、draft
  T:legal 在 src/content/legal/*.md，示例 3 篇（privacy、terms、refund），字段 title、description、eyebrow、updated，正文支持 satteri 的 {{site.name}} 等记号

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install。需要 Node 22 或更新版本。
  [STEP] 3 改 src/site.config.ts，把店名、口号、描述、url、邮箱、电话、地址、经纬度、入住时间、四季月份与收款配置按用户真实情况填好，再运行 npm run og 重绘分享图。
  [STEP] 4 换内容，把 src/content 下示例房型、套餐、礼券、菜单、手记和政策改写成用户的真实内容，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条清理虚构的交通路线、关于页人物和住客留言。
  [STEP] 6 运行 npm run build，再运行 npm run check:site，两个都要 0 错全部通过。
  [STEP] 7 运行 npm run preview，把预览地址给用户看首页、房型页和直订页，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面用 Edit Cloudflare Workers 模板建令牌并复制账号 ID，设成终端环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，绝不写进文件。
  [STEP] 9 运行 npm run deploy（先构建再部署 dist），打开返回的 workers.dev 地址核对。
  [STEP] 10 绑定正式域名：域名在同一 Cloudflare 账号下时，可在 wrangler.jsonc 加 routes（custom_domain 设为 true）再运行 npm run deploy，或在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、房型页、/book/、/robots.txt、/sitemap-index.xml 核对；robots.txt 不再是 Disallow 才算正式放开收录。

::RUBRIC{A1: 类型与模板检查通过|check:cmd|run:"npm run check"|expect:0}
::RUBRIC{A2: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的内容文件与字段名，对照 src/content.config.ts 补齐或修正类型|部署报认证错误 then 检查 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID 环境变量，确认令牌使用 Edit Cloudflare Workers 模板创建|用户要的站型不是住宿或空间直订站 then 建议换成更匹配的模板，例如卖实物用 shelf、餐饮门店或工作室作品集用对应模板、软件产品用 lumen、内容杂志用 quill}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
