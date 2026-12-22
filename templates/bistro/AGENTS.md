::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-BISTRO]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:bistro, kind:餐厅、咖啡馆、烘焙坊与小酒馆餐饮站, demo_brand:Ember & Salt, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 bistro 模板，面向餐厅、咖啡馆、手工烘焙坊、自然酒馆与私厨餐饮空间。示例品牌 Ember & Salt 及其中的主厨、酒庄、农场、街名、价格与文章全部是虚构的，示例文案为英文。
  T:读这本书的是用户自己的 AI。用户只说要开什么店、卖什么菜和酒，怎么改配置、换菜单、自检并部署上线由你照本书执行。
  T:这类站的变现方式：堂食订座导流（跳外部订座平台或发内置订座单）、预付品鉴席与主题晚宴餐券、储值礼品卡、包厢与包场定金询单、烘焙窗口与瓶装调味品预订自提，以及手记文章页可选的展示广告与器具推荐链接。
  T:所有门店级信息（店名、正式域名、邮箱、电话、地址、分时段营业时间、开瓶费与退改时限、订座链接、收款链接、广告 ID）集中在 src/site.config.ts；菜品、酒单、食橱商品、餐券、团队、合作农场、手记和政策页都在 src/content 下。
  T:网址还是 https://example.com 时，整站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录并输出完整 Restaurant 与 Menu 结构化数据。
  T:首页与 /menu/ 共用独有交互组件 src/components/MenuSheet.astro，根据 src/content/dishes.json 和 pours.json 计算忌口原生适配、主厨改菜印章（adaptations）、人数配菜建议、人均预算，并把预选菜品通过 URL 参数带入 /reserve/。
  T:过敏原声明与主厨改菜说明事关食品安全，绝不能替用户编造；用户没确认能改的忌口，就把对应菜品的 adaptations 留空。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个餐饮模板改成用户自己的真实门店网站，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能正常打开首页与菜单页
  DONE_WHEN: 线上正式域名可访问，README.md「上线前必换」逐条清零，菜价、营业时间、地址与过敏原声明均经用户确认

::BOUNDARY{never:让示例里虚构的菜价、过敏原说法、改菜承诺、酒庄、农场、团队人名或假地址上线|scope:permanent}
::BOUNDARY{never:替用户编造未确认的食品安全承诺（如无麸质认证、无坚果交叉接触、有机认证）|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台与收款通道审核都要核验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、地图瓦片或图片；广告脚本仅在填写 ads.adsenseClient 后由模板自行加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare API 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，店名、一句话定位、菜系与主打品类、正式域名、联系邮箱与门店地址营业时间；订座链接、收款链接、广告 ID 有就填，没有就留空，留空不会显示死链|source:本书}
::RULE{config_first then 先改 src/site.config.ts 并运行 npm run og 更新分享图，再换 src/content 下的菜单与内容；组件与页面结构能不改就不改|source:本书}
::RULE{content_as_files then 菜品与酒单按 src/content/dishes.json 和 pours.json 的字段结构改写，食橱、餐券、团队、手记在对应目录一物一文件；字段不符合 src/content.config.ts 时构建会直接报错，照报错修正|source:本书}
::RULE{real_only then 菜单价格、出炉时间、包厢人数、最低消费与过敏原只写用户给的真实信息；用户暂未提供包厢或烘焙零售时，可先隐藏导航入口或只放真实在售项，宁少勿假|source:本书}
::RULE{links then 站内链接一律以斜杠 / 结尾；指向外部网站的链接必须带 target=_blank 和 rel=noopener；付费与联盟推荐链接加上 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/dishes.json
  T:src/content/pours.json
  T:src/content/pantry/*.json
  T:src/content/tickets/*.json
  T:src/content/team/*.json
  T:src/content/producers.json
  T:src/content/journal/*.md
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/components/StreetMap.astro（街区示意 SVG 地图）
  T:src/components/TablePlan.astro（包厢与包场座位平面 SVG 图）
  T:src/styles/global.css（顶部 @theme 改纸张色、酒红主色与字体）
  T:public/favicon.svg 与 public/og.png（改完店名口号运行 npm run og 重绘）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=店名，用在页眉、标题、结账条、分享图与 Restaurant 结构化数据
  T:tagline=一句话口号，用在首页首屏、页脚和 OG 分享图
  T:description=默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（无末尾斜杠）；还是 example.com 时整站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言代码，默认 en
  T:locale=日期与货币格式区域
  T:email=主联系邮箱，用于页脚、政策页与订座表单默认收件回退
  T:emails{events,bakery,press}=包厢活动、烘焙预订与媒体分线邮箱，留空自动隐藏
  T:phone=门店订座与过敏咨询电话，留空自动隐藏
  T:company{legalName,address,neighborhood,founded,seats,privateRoomSeats,counterSeats}=公司法定名称、地址、街区提示、创立年份与各区域座位数
  T:hours{summary,openDays[],ledger[]}=一句话营业时间、每周营业星期数组（0 为周日到 6 为周六，驱动首页今日营业状态提示）以及五段详细时段表
  T:policy{corkage,cancelHours,privateCancelDays,allergyNote}=开瓶费、散台与餐券免费退改小时数、包厢定金免费退改天数、开放式厨房过敏原总说明
  T:reservationUrl=外部订座平台链接；留空则 /reserve/ 显示内置订座申请表单并自动带入菜单预选菜品
  T:payments{currency,symbol,links}=币种、符号及各餐券礼品卡与食橱商品的外部收款链接；某项留空时不显示外部买单按钮，自动改为前台预约链接
  T:formEndpoint=订座、包厢与联系表单的后端接收地址；留空时提交自动唤起预填好内容的邮件客户端
  T:ads{adsenseClient,slots.journal}=Google AdSense 发布商 ID 与手记文末广告位 ID；adsenseClient 留空时全站零广告脚本且不生成 /ads.txt
  T:affiliateHosts[]=Markdown 正文外链匹配这些域名时自动加 rel=sponsored nofollow
  T:social[]=外部动态主页链接（label、href），新窗口打开
  T:nav[]=顶部主导航
  T:cta{primary,secondary}=页眉右侧主副按钮
  T:announcement{text,href}=页眉上方季节公告条，text 留空即隐藏
  T:footer{blurb,columns[]}=页脚简介与四列导航链接
  T:ogImage=默认分享图路径 /og.png
  T:themeColor=浏览器状态栏主题色

::MODULE{CONTENT|title:内容集合}
  T:dishes 在 src/content/dishes.json（file loader），示例 16 道，字段 id、menu(evening/sunday)、course(small/hearth/sweet)、name、notes、price、heroFeatured、heroPreselected、nativeDiet[](vegetarian/vegan/gf/df)、adaptations{vegetarian,vegan,gf,df}、allergens、pairingId、zeroProofPairingId
  T:pours 在 src/content/pours.json（file loader），示例 12 款，字段 id、category(sparkling-white/skin-red/sweet-digestif/zero-proof)、name、grower、vintage、pourSize、glassPrice、bottlePrice、zeroProof、vegan、heroFeatured、notes
  T:pantry 在 src/content/pantry/*.json（glob loader），示例 6 件，字段 name、category(Morning Loaves/Jars & Ferments/Gift Hampers)、weight、price、schedule、summary、ingredients、allergens、storage、woodcut、paymentKey、featured、order
  T:tickets 在 src/content/tickets/*.json（glob loader），示例 3 项，字段 name、subtitle、price、unit、when、includes[]、paymentKey、woodcut、featured、order
  T:team 在 src/content/team/*.json（glob loader），示例 4 人，字段 name、role、station、bio、order
  T:producers 在 src/content/producers.json（file loader），示例 6 家，字段 id、name、steward、distance、harvest、season
  T:journal 在 src/content/journal/*.md（glob loader），示例 4 篇，字段 title、description、date、updated?、author(ref team)、category、woodcut、relatedDishes[]、featured、draft
  T:legal 在 src/content/legal/*.md（glob loader），包含 privacy.md、terms.md、refund.md，字段 title、description、updated，正文支持 {{site.name}}、{{company.legalName}}、{{policy.corkage}} 等自动替换标记

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 按 RULE{ask_first} 问清用户五件事及真实菜单、营业时间与过敏原信息并记录。
  [STEP] 2 在项目目录运行 npm install（需 Node 22.23.4 或更新版本）。
  [STEP] 3 修改 src/site.config.ts，填好店名、口号、正式域名、邮箱、电话、地址、营业时间及已有的订座或收款链接，随后运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的 dishes.json、pours.json、pantry、tickets、team、producers、journal 和 legal，确保无任何虚构演示数据残留。
  [STEP] 5 对照 README.md「上线前必换」清单逐项清查，包括 StreetMap.astro 的街名与 private-dining.astro 的包厢套餐和低消数字。
  [STEP] 6 依次运行 npm run build 和 npm run check:site，确认两个命令全部 0 错通过。
  [STEP] 7 运行 npm run preview，请用户核对首页交互菜单、/menu/、/reserve/ 预填效果以及手机端排版。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改为用户店名的英文小写加连字符；指引用户在 Cloudflare 后台用 Edit Cloudflare Workers 模板创建 API 令牌并复制 Account ID，在终端设为环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，绝不写进文件。
  [STEP] 9 运行 npm run deploy 构建并发布到 Cloudflare Workers，打开返回的 workers.dev 地址核验。
  [STEP] 10 绑定正式域名：同账号域名可在 wrangler.jsonc 增加 routes（custom_domain 设为 true）后再次运行 npm run deploy，或在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名访问首页、/menu/、/reserve/、/robots.txt 与 /sitemap-index.xml，确认 robots.txt 已放开 Allow 即完成上线。

::RUBRIC{A1: 分享图生成通过|check:cmd|run:"npm run og"|expect:0}
::RUBRIC{A2: 静态构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A3: 成品站自检全部通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件与字段名，对照 src/content.config.ts 修正 JSON 或 Markdown frontmatter 字段类型|check:site 报外链或站内链接错误 then 站内链接补齐末尾斜杠 /，外部链接补上 target=_blank 与 rel=noopener|部署报鉴权失败 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，确认令牌采用 Edit Cloudflare Workers 权限模板|用户需求并非餐饮门店站 then 提示用户选用仓库里更匹配的模板，如卖实物用 shelf、软件产品用 lumen、内容博客用 quill、课程培训用 cohort、帮助文档用 manual、工具导航用 radar}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
