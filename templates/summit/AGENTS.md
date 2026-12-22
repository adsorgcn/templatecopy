::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-SUMMIT]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:summit, kind:大会、峰会、展览节庆与活动售票站, demo_brand:Gridweek, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 summit 模板，适合技术大会、设计峰会、展览节庆与线下活动售票站。示例活动 Gridweek 以及里面的嘉宾、公司、场馆、酒店、价格、日程全部是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说办什么活动，怎么改配置、换内容、上线由你照本书完成。
  T:这类站的赚钱方式有三项：一是卖门票与工作坊通票（读 src/site.config.ts 的 payments.links）；二是卖企业赞助席位（读 payments.sponsorLinks 或走联系表单）；三是活动快讯页可选挂载谷歌广告（填 ads.adsenseClient 后开启）。
  T:所有站点级与活动级信息（活动名、日期、城市、场馆、时区偏移、房间列表、网址、邮箱、导航、收款链接、广告 ID）都在 src/site.config.ts；可重复的内容都在 src/content 下。
  T:网址还是 https://example.com 时，全站自动标记 noindex 且 robots.txt 写 Disallow；换成正式域名后自动放开收录。
  T:首页与 /schedule/ 的防撞课排期器在浏览器本地 localStorage 保存加星议程，并在前端直接生成 RFC 5545 .ics 日历文件，不依赖任何后端接口。
  T:整站遵循瑞士国际主义网格设计，全局零圆角、零阴影，嘉宾肖像与场馆平面图均为本地内联 SVG，不发任何第三方字体或图片请求。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的活动官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上能打开，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的嘉宾、赞助商、场馆地址、酒店优惠码、硬件赠品或退票承诺上线|scope:permanent}
::BOUNDARY{never:替用户编造他没给的事实，例如出席嘉宾、赞助商名单、场馆无障碍设施、门票库存或税号|scope:permanent}
::BOUNDARY{never:删掉这几页 about contact privacy terms refund，收款平台审核、企业报销与广告审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片；广告脚本只在用户填了 ads.adsenseClient 后由模板自己加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，活动名称、一句话定位、举办日期与城市场馆、正式域名、联系邮箱；收款链接、赞助链接、广告 ID 有就填，没有就留空，留空的收款按钮会自动跳联系页询单，留空的广告位不会显示|source:本书}
::RULE{config_first then 先改 src/site.config.ts，再换 src/content 下的内容文件；组件和页面代码尽量不碰|source:本书}
::RULE{content_as_files then 加嘉宾、议程、票档或快讯就在对应目录新建文件，字段照同目录已有文件写；字段不合规范构建会直接报错，照报错补齐|source:本书}
::RULE{real_only then 只写用户给的真实嘉宾、真实日程和真实票价；嘉宾还没齐时先上已确认的真名单，宁少勿假|source:本书}
::RULE{links then 指向外部网站的链接必须带 target=_blank 和 rel=noopener；付费或赞助外链可配 affiliateHosts 自动加 sponsored；站内链接统一以斜杠结尾|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/speakers/*.md
  T:src/content/sessions/*.md
  T:src/content/passes/*.json
  T:src/content/compare.json
  T:src/content/sponsors.json
  T:src/content/prospectus.json
  T:src/content/updates/*.md
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/components/HallPlan.astro（场馆平面图 SVG）
  T:src/styles/global.css（顶部 @theme 改配色与字体）
  T:public/favicon.svg
  T:public/og.png（改完站名口号和日期后运行 npm run og 重新生成，脚本在 scripts/make-og.mjs）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=大会或节庆名称，用在页眉、标题、日历导出和结构化数据
  T:tagline=一句话定位，用在首页标题和 OG 分享海报
  T:description=默认 meta 描述（建议 120 到 160 字符）
  T:url=站点正式网址（不带末尾斜杠），还是 example.com 时全站 noindex 且 robots.txt 禁止抓取
  T:lang=页面语言代码
  T:locale=金额与数字格式区域
  T:email=主联系邮箱（页脚、法律页 {{site.email}} 和表单回退都读它）
  T:emails{tickets,sponsors,speakers}=票务、赞助、议程三个分项邮箱，留空则隐藏对应条目
  T:event{edition,year,datesLabel,startDate,endDate,city,venueName,venueAddress,timezone,utcOffset,capacity,refundCutoffDays,transferCutoffDays,days[],rooms[]}=活动届次、起止日期、场馆、UTC 时区偏移（用于生成 .ics 日历时间）、人数上限、退转票截止天数、日程天列表与会场房间定义
  T:company{legalName,address,founded,registrationNote}=主办公司全称、注册地址、创办年份与工商说明
  T:social[]=社交与录像归档外链，自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta{primary,secondary,sponsor}=主行动按钮文字与路径
  T:announcement{text,href}=页眉上方公告条，text 留空即隐藏
  T:footer{blurb,columns[]}=页脚简介与四栏链接
  T:payments{currency,symbol,links,sponsorLinks}=币种符号、各门票档位结账链接（键对应 passes 的 id）与各赞助档位链接（键对应 prospectus 的 id），留空自动回退到 /contact/ 并预填参数
  T:formEndpoint=联系表单后端地址，留空则用 mailto 打开访客邮件客户端
  T:ads{adsenseClient,slots}=谷歌广告发布商 ID 与快讯广告位 ID，adsenseClient 留空则全站零广告代码且不生成 /ads.txt
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener

::MODULE{CONTENT|title:内容集合}
  T:speakers 在 src/content/speakers/*.md，示例 8 位，字段 name、role、org、city、topic、serial、portrait(8 种几何肖像母题之一)、featured、order、links[]{label,href}，正文为嘉宾简介
  T:sessions 在 src/content/sessions/*.md，示例 12 场，字段 code、title、summary(40 到 220 字符)、day(day-1/day-2/day-3)、start(HH:MM)、end(HH:MM)、room(stage-a/stage-b/room-c)、track(Keynote/Systems/Typography/Hardware/Workshop)、level、speaker(关联 speakers 文件名)、requiresWorkshop(布尔值，true 表示需工作坊通票)、seatCap?、takeaways[]、featured，正文为详细摘要
  T:passes 在 src/content/passes/*.json，示例 4 档，字段 id、code、name、badge、price、regularPrice?、unit、perSeatNote?、blurb、features[]、includesWorkshops、seatsPerPurchase、featured、cta、order
  T:compare 在 src/content/compare.json，示例 10 行，字段 id、group、feature、values(按 pass id 填 true/false 或短文字)
  T:sponsors 在 src/content/sponsors.json，示例 9 家，字段 id、name、tier(Keystone/Stage/Supporter)、sector、blurb、mark(9 种几何徽标之一)、href
  T:prospectus 在 src/content/prospectus.json，示例 3 档招商方案，字段 id、tier、code、price、slotsTotal、slotsLeft、summary、deliverables[]
  T:updates 在 src/content/updates/*.md，示例 4 篇快讯，字段 code、title、description(45 到 200 字符)、date、updated?、category(Program/Tickets/Venue/Workshops)、author、draft
  T:faq 在 src/content/faq.json，示例 8 条，字段 id、question、answer、on[](决定出现在 home/tickets/venue/sponsors 哪些页面)
  T:legal 在 src/content/legal/*.md，含 privacy.md、terms.md（内置行为准则 Code of Conduct）、refund.md，字段 code、title、description、updated，正文支持 {{site.name}} 等配置占位符

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），记录回答。
  [STEP] 2 在项目目录运行 npm install。需要 Node 22.23.4 或更新版本。
  [STEP] 3 修改 src/site.config.ts，填好活动名、口号、描述、正式域名 url、邮箱、活动日期与场馆、主办主体及收款链接。
  [STEP] 4 替换 src/content 下的嘉宾、议程、票档、赞助商与快讯内容，结构照 MODULE{CONTENT}；如修改了议程文件名，同步更新 src/components/TimetableBuilder.astro 中示例按钮的默认议程 ID 或按需调整场馆平面图。
  [STEP] 5 对照 README.md 的「上线前必换」清单逐项清理所有虚构数据，并运行 npm run og 重新生成分享海报 public/og.png。
  [STEP] 6 依次运行 npm run build 和 npm run check:site，确认两项均 0 错通过。
  [STEP] 7 运行 npm run preview，把首页、议程页和售票页给用户确认，按意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成用户站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面用 Edit Cloudflare Workers 模板创建令牌并复制账号 ID，在终端设置环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（构建并上传 dist），打开返回的 workers.dev 地址核对。
  [STEP] 10 绑定正式域名：域名在同一 Cloudflare 账号下时，在 wrangler.jsonc 加 routes 为 [{ "pattern": "用户的域名", "custom_domain": true }] 后再运行 npm run deploy，或在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/schedule/、/tickets/、/robots.txt 和 /sitemap-index.xml 核验，确认 robots.txt 已放开收录。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的内容文件和字段，对照 src/content.config.ts 修正字段类型或必填项|部署报认证错误 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，确认令牌采用 Edit Cloudflare Workers 模板且账号匹配|用户要做的站不是活动或大会 then 建议更换更匹配的模板，例如 lumen 产品官网、shelf 实物电商、cohort 在线课程、quill 博客杂志、manual 文档站或 radar 导航站}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
