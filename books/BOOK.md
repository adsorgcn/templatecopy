::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:TEMPLATECOPY]
[VERSION:1.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@USER, role:decision_maker, says:建站：<要什么站> 或 build a site, does:说要什么站 点头选哪套 答五件事 看预览 说上线 自己建 Cloudflare 令牌并设成环境变量, never:把密钥贴进聊天}
::STATE{@AGENT, role:the_user_s_own_AI, does:挑一套模板 取模板 照那套自己的 AGENTS.md 改站 自检 本机预览 用户说上线并设好令牌后运行 npm run deploy, never:替用户编事实 把密钥写进文件}
::STATE{@LIB, name:templatecopy, repo:https://github.com/adsorgcn/templatecopy, npm:tplcopy, copy:npx tplcopy <模板名> <目录>, gallery:https://templatecopy.com, index:templates.json, demo:https://<模板名>.templatecopy.com/, license:MIT}
::STATE{@PICK, radar:导航目录 工具合集 资源大全 靠联盟和广告位赚钱, lumen:卖软件 卖订阅 AI 产品或深色 SaaS 官网, quill:写文章 博客 周刊 杂志 吃广告和会员, cohort:卖课 训练营 会员制学习, manual:产品文档 教程 知识库 帮助中心, shelf:卖实物 品牌独立站 小批量手作, atelier:设计开发工作室 外包机构 咨询顾问 作品集接单, ledger:浅色 B2B SaaS 金融计费 API 与开发者平台官网, roster:垂直招聘站 远程工作榜单 行业人才库, linen:诊所 康养工作室 本地预约门店, summit:大会 峰会 展览节庆 活动售票与日程站, pocket:手机 App 桌面软件 独立工具下载与买断激活码站, harbor:精品酒店 民宿客栈 度假木屋 空间直订站, bistro:餐厅 咖啡馆 烘焙坊 小酒馆 餐饮门店站, parcel:房产租售 买手经纪 建筑空间 园区招商站, airwave:播客节目 独立电台 音频专栏 创作者站, benchmark:测评排行榜 参数比价 结构化数据查询库 靠联盟和广告赚钱, launchpad:开源项目 命令行工具 浏览器插件 卖商业授权与赞助, forge:外贸工厂 精密制造 工业硬件 OEM 与 ODM 询盘出海站, counsel:律师事务所 财税合规 知识产权 合伙人专业机构站, nexus:AI 技能市场 MCP 协议仓库 提示词与自动化工作流平台, foundry:数字商品 字体图标 设计素材与模板买断小店, beacon:系统状态监控页 SLA 可用性看板 企业安全合规信任中心, cipher:零知识证明 可验证计算 密码学基础设施与协议官网, tempo:健身房 普拉提瑜伽馆 私教工作室与运动俱乐部, fleet:高端租车 游艇包船 房车自驾与特种设备租赁站, timber:家装工装施工 全屋木作定制 建筑扩建与庭院营造站, garage:汽车新能源维保 精洗贴膜 透明工单本地技术门店, compass:精品旅行社 徒步探险领队 小团定制游与户外路线站, gallery:美术馆 当代画廊 摄影展览馆与限量版画藏品站, gazette:高密度行业资讯门户 财经科技早报与商业情报通讯站, academy:高校院系 科研实验室 独立学院与开放学术出版站, canon:品牌视觉识别手册 企业设计系统与媒体资产中心, arcade:独立游戏官网 互动世界观图鉴 典藏版直售与媒体资料包, commons:公益基金会 开源资助基金 环保信托与社区协会站, monogram:个人主页 独立顾问名片 在线简历与付费咨询预约站, apothecary:线上药房 配方制剂 营养补剂与健康调理品独立站, kennel:宠物用品独立站 猫粮狗粮订阅 宠物洗护寄养门店, cockpit:运营数据看板 公开营收指标站 企业后台管理与工单控制台, airstrip:机票航线预订 支线商务包机 空程特价座位与通航飞行门户, cartograph:交互式知识图谱 系统架构拓扑图鉴 ADR 决策库与技术尽调门户}

::FACT{context|conf:confirmed}
  T:templatecopy 是一个原创 Astro 建站模板库，每套都是独立的静态站项目，拿来就能改成用户自己的站，发到用户自己的 Cloudflare。
  T:templates.json 列出每套的名字、站型、赚钱方式、独有交互、演示地址和目录；以后加的新模板也会出现在这里，挑模板以它为准。
  T:每套目录里都有一本 AGENTS.md，是那一套的改站工程书；取到模板以后的事全照它做，本书不复述。
  T:部署用的是用户自己的 Cloudflare：用户自己建令牌、自己设成环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID，你运行 npm run deploy；令牌和账号 ID 不经过你的手。
  T:示例内容是英文、虚构的，面向海外读者；示例里的人名、数字、证言、评价上线前都要换成真的或删掉。
  T:网址还是 https://example.com 时整站不让搜索引擎收录；换成正式域名后自动放开。
  T:模板需要 Node 22.23.4 或更新（Astro 7 的要求）。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 用户说一句建站或 build a site 之后 挑对一套模板 用户点头后取下来 照那套的 AGENTS.md 改成用户自己的站 发到用户自己的 Cloudflare
  ACCEPT: RUBRIC 每项通过
  NON_GOALS: 替用户注册账号或付款；没点头就取模板或上线；编用户没给的事实
  DONE_WHEN: 用户的正式域名能打开首页 那套 README 的上线前必换逐条清完 用户看过并说行

::BOUNDARY{never:用户还没点头就取模板或改文件|scope:permanent}
::BOUNDARY{never:用户还没看过预览并说上线就部署|scope:permanent}
::BOUNDARY{never:让示例里虚构的数字、证言、评价、人名上线|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件或贴进聊天|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本、图片|scope:permanent}
::BOUNDARY{never:改 npm 的全局配置；换源只加在那一条安装命令上|scope:permanent}

::RULE{pick_by_one_line then 按用户那一句话从 templates.json 挑一套；导航目录→radar，AI 或深色 SaaS→lumen，浅色 B2B SaaS 金融 API→ledger，写文章吃广告→quill，卖课→cohort，文档教程→manual，卖实物→shelf，工作室机构接单→atelier，招聘榜单→roster，诊所康养门店预约→linen，大会活动售票→summit，App 桌面软件下载→pocket，酒店民宿直订→harbor，餐厅咖啡酒馆→bistro，房产空间租售→parcel，播客电台音频→airwave，测评比价排行榜→benchmark，开源工具 CLI 插件授权→launchpad，外贸工厂制造出海→forge，律所财税专业机构→counsel，AI 技能与 MCP 市场→nexus，卖字体图标数字素材→foundry，状态监控与安全信任中心→beacon，零知识密码学协议→cipher，健身房普拉提运动馆→tempo，租车游艇房车租赁→fleet，装修木作庭院施工→timber，汽修维保本地技术店→garage，旅行社徒步定制游→compass，美术馆画廊版画展览→gallery，新闻门户财经早报→gazette，高校院系科研实验室→academy，品牌 VI 手册与设计系统→canon，独立游戏与 Press Kit→arcade，公益基金会开源资助→commons，个人主页简历顾问名片→monogram，线上药房营养补剂→apothecary，宠物用品鲜粮洗护→kennel，运营看板后台控制台→cockpit，机票航线与商务包机→airstrip，知识图谱与架构拓扑站→cartograph；细一点的对应看 @PICK|source:本书}
::RULE{say_before_acting then 先告诉用户选了哪套和理由，理由说站型、赚钱方式、那套独有的交互，附上演示地址；用户点头才动手；用户要换就换|source:本书}
::RULE{near_miss then 三十六套都对不上时，说最近的是哪套、差在哪；用户仍要就用那套改，不要硬说合适|source:本书}
::RULE{follow_the_template_book then 取到模板后读那套目录里的 AGENTS.md 全文，问五件事、改配置、换内容、上线前必换、build、check:site、预览、deploy 都照它做|source:本书}
::RULE{user_language then 跟用户说话用用户的语言；站的示例内容是英文，用户要中文站就把内容换成中文|source:本书}
::RULE{seo_after_launch then 上线后建议用户做一次 SEO 体检；装了 DSH 的说「SEO 体检」加网址|source:本书}

::MODULE{FLOW|title:建站}
  [STEP] 1 读用户那句话；按 RULE{pick_by_one_line} 和 templates.json 挑一套。templates.json 在本库根目录；不在本地就运行 npx tplcopy --json 取。
  [STEP] 2 告诉用户选了哪套、为什么、演示地址；等用户点头。
  [STEP] 3 问用户把站放在哪个目录，没说就用模板名；运行 npx tplcopy <模板名> <目录>。本机已经有这个包时（比如装成了 DSH 插件，取书工具的目录里给了路径）运行 node <包目录>/bin/templatecopy.mjs <模板名> <目录>，效果一样，不联网。目录不是空的会被拒绝，换一个新目录。
  [STEP] 4 进到那个目录运行 npm install。超时或报网络错时，这一次改用 npm install --registry=https://registry.npmmirror.com 再装。
  [STEP] 5 读那个目录里的 AGENTS.md 全文，从它的第一步开始照做：问五件事、改配置、换内容、上线前必换、build、check:site，再运行 npm run preview 把本机地址给用户看。
  [STEP] 6 部署：用户看过预览说上线后，请他在 Cloudflare 后台照那套 AGENTS.md 的写法建令牌、复制账号 ID，由他自己设成环境变量 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID；他说设好了，你在站的目录运行 npm run deploy，再照那套 AGENTS.md 绑正式域名、核对线上。
  [STEP] 7 上线后按 RULE{seo_after_launch} 提一句；用一句话告诉用户站在哪、以后加内容改哪个目录。

::MODULE{GET|title:npx 取不到时}
  [STEP] 1 运行 git clone --depth 1 https://github.com/adsorgcn/templatecopy 到一个临时目录。
  [STEP] 2 把 templates/<模板名> 整个目录拷到用户的目录，不带 node_modules、dist、.astro。
  [STEP] 3 目录里有 _gitignore 没有 .gitignore 时，把 _gitignore 改名成 .gitignore。
  [STEP] 4 回到 MODULE{FLOW} 的第 4 步。

::RUBRIC{T1: 模板取到了 目录里有那套的工程书|check:cmd|run:"node -e \"process.exit(require('fs').existsSync('AGENTS.md')?0:1)\""|expect:0}
::RUBRIC{T2: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{T3: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}
::RUBRIC{T4: 用户点过两次头 一次选哪套 一次上线|check:human}
::RUBRIC{T5: 线上没有示例里虚构的人名、数字、证言、评价|check:human}

::FALLBACK{npx_unreachable then 照 MODULE{GET} 用 git clone 取|npm_install_timeout then 这一次加 --registry=https://registry.npmmirror.com 重装|node_too_old then 让用户装 Node 22.23.4 或更新再继续|template_book_conflicts_with_this_book then 改站细节以那套的 AGENTS.md 为准，挑模板和点头以本书为准|user_wants_a_site_type_not_in_the_library then 说最近的一套和差在哪，用户点头才用}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
