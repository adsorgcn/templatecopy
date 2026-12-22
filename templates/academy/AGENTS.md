::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-ACADEMY]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:academy, kind:大学院系、独立理工设计学院、博士研究实验室与开放学术出版社官网, demo_brand:Helvetia Institute, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 academy 模板，面向大学院系、独立工程与建筑设计学院、博士研究实验室与开放学术专著出版社。示例品牌 Helvetia Institute 以及所有学位项目、教授姓名与毕业院校、开放技术专著、DOI 编号（10.5555/hi.*）、公开报告会与校区地址均为虚构，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要做什么院系、实验室或学术机构网站，怎么改配置、怎么换课程与论文专著、怎么自检上线由你照本书执行。
  T:这类站的变现与转化方式：收取学位申请评审费、暑期高管短课或研修班报名费、纸质专著合订本订阅费，接收招生与科研合作咨询；同时开放专著正文页支持可选的谷歌广告（AdSense）。
  T:所有机构级配置（院系名、网址、邮箱、校区地址、开放时间、学年周期、公告、导航、页脚、收款链接、表单地址、广告 ID）都在 src/site.config.ts；可重复的课程、专著、师资、活动、问答与法律政策都在 src/content 下。
  T:网址还是 https://example.com 时，全站自动输出 noindex 且 robots.txt 禁止抓取；换成正式域名后自动放开收录。
  T:首页与招生页的核心交互组件 CurriculumAndAidPlanner.astro 支持切换学位项目、勾选选修专业实验室以实时核算 ECTS 毕业学分进度，并按生源身份与奖学金档位计算年度净自付学费，一键跳往 /contact/ 自动预填申请咨询单；专著详情页的 CitationBox.astro 支持一键切换复制 BibTeX 与 APA 引文并下载 .bib 文件。
  T:所有图形（AcademicPlateSvg.astro 的校区四合院总图、有限元空间网格图、学期先修课程有向无环图、几何校徽印章，以及 scripts/make-og.mjs 生成的分享图）均为本地生成式矢量图形，零外部图库或 CDN 依赖。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的大学院系、独立学院、研究实验室或开放学术出版社官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页
  DONE_WHEN: 线上正式域名能正常访问，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的学院名称、教授人名与博士头衔、演示 DOI 编号、校区地址或学费奖学金标准原样上线|scope:permanent}
::BOUNDARY{never:替用户编造他没有的学位授予资质、实验室设备、教授履历、论文发表记录或奖学金承诺|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个页面，广告平台与在线收款审核都要查验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；谷歌广告脚本只在用户填了 ads.adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进仓库文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，院系或实验室名称、一句话定位、主设课程或研究方向与办公地址时间、正式域名、联系邮箱；在线收款链接、表单后端地址、广告 ID 有就填，没有就留空，留空会自动退回到站内联系单或隐藏|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完运行 npm run og 更新分享图，再动内容文件；页面和组件代码除计算器档位外能不碰就不碰|source:本书}
::RULE{content_as_files then 增删学位课程、学术专著、师资名录、公开报告会、FAQ 或政策都在 src/content 对应文件操作，字段严格照同目录已有文件和 src/content.config.ts 写；字段不合规范构建会直接报错|source:本书}
::RULE{real_only then 师资学历、学分体制、学费与退费规则、科研成果与 DOI 只写用户真实确认过的内容，没有的实验室与学位头衔如实删改，宁少勿假|source:本书}
::RULE{links then 站内页面链接一律带末尾斜杠；指向外部网站的链接一律新窗口打开并带 rel=noopener，联盟或合作书商链接在 affiliateHosts 中登记以自动附带 sponsored nofollow|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/components/CurriculumAndAidPlanner.astro（学位学分规划与奖学金净学费计算器的档位与金额）
  T:src/content/programs/*.md
  T:src/content/research/*.md
  T:src/content/faculty.json
  T:src/content/events.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/components/HomeHero.astro（首页首屏主标题、四格办学指标与右侧校区平面图）
  T:src/pages/admissions.astro（招生页申请截止日期表与收费卡片）
  T:src/pages/about.astro（关于页创院章程、四条办学准则与实验楼介绍）
  T:src/components/Mark.astro 和 public/favicon.svg（学院几何徽标）
  T:src/styles/global.css（顶部 @theme 颜色与字体变量）
  T:scripts/make-og.mjs（运行 npm run og 重新生成 public/og.png）

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=院系或研究所简称，用在页眉、标题、法律页与结构化数据
  T:tagline=一句话办学定位，用在首页标题、页脚和 OG 分享图
  T:description=全站默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾不带斜杠）；还是 https://example.com 时全站 noindex 且 robots.txt 写 Disallow，换成真域名后自动放开
  T:lang=页面语言标签（如 en 或 zh-CN）
  T:email=主教务处邮箱，用在联系页、页脚、政策正文替换和联系单 mailto 回退
  T:emails.admissions/press/legal=联系页右侧分栏邮箱，留空即隐藏对应栏位
  T:company.legalName/address/founded/hours/quadrangles/facultyCount/doctoralFellows/studioRatio=法定机构全称、校区地址、创立年份、开放时间、院落分区、师资人数、博士研究员人数与师生比
  T:academicTerm.cycle/note=页眉显示的当前招生学年与学分奖学金提示
  T:announcement.text/href=页眉上方招生截止公告条，text 留空即隐藏
  T:nav[]=顶部主导航链接
  T:cta.primary/secondary/contact=页眉和行动区主副按钮文案与链接
  T:social[]=外部代码库、预印本库或学术主页链接（label、href），自动新窗口打开
  T:footer.blurb/columns[]=页脚简介与四列导航链接
  T:admissionsPortalUrl=可选外部网申系统链接
  T:payments.currency/symbol=结算币种与货币符号
  T:payments.links.(application-dossier,executive-summer-studio,monograph-print-folio)=申请评审费、暑期短课席位费与纸质专著订阅在线收款链接；留空时 BuyButton 自动跳到 /contact/?item=对应键名
  T:formEndpoint=联系表单 POST 接收地址；留空时自动组装结构化邮件调用访客邮箱客户端发送
  T:affiliateHosts[]=Markdown 正文中指向这些域名的外链自动加 rel=sponsored nofollow noopener
  T:ads.adsenseClient=谷歌广告发布商 ID；留空则全站零广告代码、不生成 /ads.txt；填了才在专著页渲染广告位并生成 /ads.txt
  T:ads.slots.monograph=专著详情页广告位 slot ID

::MODULE{CONTENT|title:内容集合}
  T:programs 在 src/content/programs/*.md，示例 5 条，字段 code、title、degree、tagline、summary、ects、duration、language、annualTuitionEur、tuitionNote、intake、chair、plate(quadrangle/mesh/dag/seal)、facilities[]、outcomes[]、modules[](semester,code,title,ects,type)、featured、order，正文为教学方法论
  T:research 在 src/content/research/*.md，示例 5 条，驱动 /research/ 与 /research/rss.xml，字段 monographNo、title、subtitle、authors[]、lab、journal、volume、year、date、doi、pages、license、plate、keywords[]、abstract、bibtex、apa、artifactUrl?、featured、draft，正文为专著章节
  T:faculty 在 src/content/faculty.json（file loader），示例 6 条，驱动首页与 /faculty/，字段 id、name、title、chair、doctorate、office、officeHours、researchAreas[]、monographCount、supervisingDoctoral、bio、order
  T:events 在 src/content/events.json（file loader），示例 5 条，驱动首页与 /events/，字段 id、code、kind(Public Colloquium/Doctoral Defense & Jury/Open Studio & Admissions Day/Symposium)、title、speaker、affiliation、dateIso、displayDate、time、venue、seatsNote、summary、order
  T:faq 在 src/content/faq.json（file loader），示例 6 条，驱动折叠问答与 FAQPage 结构化数据，字段 id、category、question、answer、on[home/admissions]
  T:legal 在 src/content/legal/*.md，示例 3 条（privacy、terms、refund），字段 code、title、description、updated，正文支持站点名、邮箱、网址、法定名称与地址占位符自动替换

::MODULE{FLOW|title:改站到上线}
  [STEP] 1 问用户五件事（见 RULE{ask_first}），把回答记下来。
  [STEP] 2 在项目目录运行 npm install（需要 Node 22.12 或更新版本）。
  [STEP] 3 改 src/site.config.ts，填好机构名、口号、描述、正式域名、邮箱、地址开放时间与收款链接；再检查 scripts/make-og.mjs 文案并运行 npm run og 重新生成 public/og.png。
  [STEP] 4 按用户真实标准修改 src/components/CurriculumAndAidPlanner.astro 里的学分与学费档位，并替换 src/content 下的学位课程、学术专著、师资档案、学术活动、FAQ 与法律条款，结构照 MODULE{CONTENT}。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，确保没有任何虚构教授、演示 DOI 或示例地址残留。
  [STEP] 6 运行 npm run check、npm run build，再运行 npm run check:site，三个命令都必须 0 错通过。
  [STEP] 7 运行 npm run preview，把本地预览地址发给用户核对首页、学分与净学费计算器、专著 BibTeX/APA 引文复制器和联系单，按用户意见微调。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成站名的英文小写加连字符。让用户在 Cloudflare 后台 Account API tokens 页面点 Create Token，选用 Edit Cloudflare Workers 模板创建令牌，并复制 Account ID；在终端环境变量里设置 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，不写进任何文件。
  [STEP] 9 运行 npm run deploy（自动先构建再上传 dist）。成功后打开返回的 workers.dev 地址核对。
  [STEP] 10 绑正式域名：域名已在同一个 Cloudflare 账号里时，在 wrangler.jsonc 里加 routes，再运行一次 npm run deploy；或让用户在 Cloudflare 后台该 Worker 的 Settings 里添加 Custom Domain。
  [STEP] 11 用正式域名打开首页、/programs/、/research/、/admissions/、/robots.txt、/sitemap-index.xml 核对；确认 robots.txt 已放开 Allow 才算上线完成。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看报错指向的文件和字段名，对照 src/content.config.ts 修正内容文件 frontmatter 或 JSON 字段|部署报认证错误 then 核对 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 两个环境变量，确认令牌基于 Edit Cloudflare Workers 模板且选对了账号|用户要做的站型并非大学院系、研究实验室或学术出版机构 then 建议用户改选仓库里更契合的模板，如 cohort 在线训练营与课程站、manual 技术文档站、quill 独立博客杂志、atelier 顾问工作室官网、lumen 软件产品官网}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
