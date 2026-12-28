# Changelog

Every release is published to npm as `tplcopy` and tagged `v<version>` on the same commit.
每次发包都打 tag `v<版本>`，tag 和发包是同一个提交。

## 1.3.1 (2026-12-28)

- `engines.dsh` drops the `<0.3.0` ceiling: the range is now `>=0.2.1-rc.5`. DeepSeek Harness 0.3.0 and later, including 0.4.0-rc.1, refused to install the previous range; the host evaluates ranges with includePrerelease, so the open range admits prereleases too. Code, bundled book and skill are unchanged.
- 中文：engines.dsh 去掉上限：`>=0.2.1-rc.5 <0.3.0` 改为 `>=0.2.1-rc.5`。DeepSeek Harness 0.3.0 起的版本（含 0.4.0-rc.1）此前被兼容性检查拒装，宿主按 includePrerelease 判范围，去掉上限后预发布版也能装。代码、随带的书和技能都不变。

## 1.3.0 (2026-12-26)

Five more original Astro templates, bringing the library from thirty-six to forty-one; the block index grows from 458 to 528 standardized `@block` components across 41 Design DNAs. Every template ships as a standalone static site project with local Fontsource typography, its own inline SVG hero art and one interactive calculator or map no other template has.

- apothecary: online pharmacy, compounding dispensary and OTC health storefront (Pick up to three remedies on the dispensary counter and dial your refill interval: it flags morning-vs-evening spacing, cold-pack dispatch rules and daily cost to the cent)
- kennel: specialty pet nutrition, gear storefront and grooming shop (Pick dog or cat, life stage, trail activity and weight in kilograms: the bowl calibrator computes exact daily kcal, morning and evening gram scoops, and monthly pouch boxes)
- cockpit: operations dashboard, public metrics portal and back-office admin console (Flip between 7D, 30D, QTD and YTD windows, slide expansion-vs-churn basis points to recompute NRR and ARR live, filter severity queues, and export a reconciled CSV)
- airstrip: regional air charter, empty-leg flight booking and aviation route portal (Pick an air corridor on the range map, dial passengers and baggage kg, and flip between Full Cabin Charter and Empty-Leg Per-Seat fares to check block time and payload margin)
- cartograph: interactive knowledge graph, ADR atlas and system architecture portal (Click any node on the four-zone SVG architecture map or toggle Simulate Outage to light upstream callers, vermilion failure blast radius, failover routes and the governing ADR)

再增五套原创 Astro 模板，全库从三十六套扩至四十一套；积木索引从 458 块增至 528 块，覆盖 41 组视觉母体。每套都是独立静态站项目，本地字体、各自的内嵌 SVG 首屏插画，以及一个别家没有的交互算器或地图。

- apothecary：线上药房、配方制剂馆与保健营养品独立站（在配方柜勾选最多三种制剂并切换续订周期，当场标出早晚错峰服用提醒、冷链保温发货标记与精确到分的日均花费）。
- kennel：宠物鲜粮营养独立站、户外牵引装备与洗护门店站（选猫犬种类、年龄阶段、运动量并拖动体重滑块，食盆标尺当场算出每日所需千卡、早晚克数勺量与每月鲜粮袋数）。
- cockpit：运营数据看板、公开透明指标门户（Open Startup）与企业后台控制台站（切换 7D/30D/QTD/YTD 统计窗口并拨动增购与流失基点实时重算净留存（NRR）与年化营收，按告警等级过滤工单队列并直出对账 CSV）。
- airstrip：支线包机、空程特价机票预订与通航航线时刻门户站（在航程图点选起降航线，拨动乘员人数与行李公斤数，在整舱包机与空程单座票价间一键切换并实时核验飞行时长与载重安全余量）。
- cartograph：交互式知识图谱、架构决策记录（ADR）图鉴与系统拓扑门户站（点选四层安全域矢量架构图上的任意节点或开启故障演练开关，当场高亮上游调用方、朱红故障爆炸半径、降级逃生链路与对应架构决策记录（ADR））。

## 1.2.1 (2026-12-22)

Review fixes after the 1.2.0 release. Four templates passed a literal `&amp;` into a component prop, so nine headings and labels showed the entity instead of an ampersand.

- cipher: the contact page second line and the research index title.
- compass: the calendar and expeditions index accents, the field notes accent and the booking page code line.
- launchpad: the blog index accent and the contact page accent.
- roster: the contact page title.

1.2.0 发版后的复审修正。四套模板把字面量 `&amp;` 当属性传进组件，九处标题和标签显示成了实体而不是 & 号。

- cipher：联系页第二行、研究索引标题。
- compass：日历页与路线索引页的强调句、随笔索引强调句、预订页代码行。
- launchpad：博客索引强调句、联系页强调句。
- roster：联系页标题。

## 1.2.0 (2026-12-22)

Eighteen more original Astro templates, bringing the library from eighteen to thirty-six, plus full modular building-block extraction (`458` standardized `@block` components across `chrome`, `hero`, `interactive`, `section`, `art`, `monetization` and `ui`) shipped directly in the CLI (`npx tplcopy blocks`, `npx tplcopy dna <name>`, `npx tplcopy block <id> [dest]`) and a zero-dependency offline Stdio MCP server (`npx tplcopy mcp`):

- forge: B2B industrial manufacturer, CNC machining and OEM/ODM export site (orthographic assembly callout pins and live MOQ / alloy BOM quoter).
- counsel: law firm, tax advisory and partner chambers site (matter-area and jurisdiction triage folio drafting a preliminary stage-capped fee memorandum).
- nexus: AI agent skills, MCP servers and workflow registry (5-host universal config morph, dry-run JSON trace replay and zero-trust capability matrix).
- foundry: digital goods, type foundry, icon sets and UI templates shop (live editable 1000-UPM proof sheet with metric guidelines and seat-multiplier license desk).
- beacon: uptime monitoring, public status page and security Trust Center SaaS (90-day multi-region heartbeat scrubber, timestamped postmortems and carrier-quorum incident drill).
- cipher: zero-knowledge cryptography, verifiable compute and protocol site (1-bit Bayer dither plates, real WebCrypto SHA-256 Merkle prover with single-byte tamper detection and batch cost curve).
- tempo: strength gym, reformer Pilates studio and coached athletic club (7-day modality/time floor filter and weekly training cadence break-even calculator).
- fleet: grand-tourer car rental, coastal yacht charter and campervan hire (orthographic side-elevation blueprints and multi-day / mileage / handover charter tariff calculator).
- timber: renovation contractor, custom joinery workshop and courtyard builder (strip-out vs finished oak elevation scrubber and m² × timber/stone swatch build estimator).
- garage: independent EV and mechanical workshop and local trade shop (drivetrain-aware flat-rate workshop job card builder with zero-hidden-markup parts & labour breakdown).
- compass: boutique expedition outfitter, trekking tours and travel agency (Day 01–08 topographic SVG elevation ridgeline scrubber and gram-counted seasonal pack-weight calibrator).
- gallery: contemporary art museum, exhibition gallery and edition print room (5500K / 3000K / darkroom viewing wall switch, 1.75m human scale silhouette and float-frame selector).
- gazette: high-density industry news wire, financial broadsheet and morning briefing (2-Minute Telegraph Wire, 10-Minute Executive Briefing and Full Broadsheet reading-budget morph).
- academy: university department, research institute, independent school and open press (semester ECTS credit & fellowship net-tuition planner plus 1-click BibTeX / APA monograph citations).
- canon: living brand guidelines manual, design system portal and press asset hub (live 8×8 WCAG luminance contrast matrix, 1.5× logo clear-space calipers and Tailwind v4 / W3C token exporter).
- arcade: indie game showcase, interactive world field guide, collector store and Press Kit (Low-Tide Day vs Spring-Tide Lantern Night SVG lock-station diorama switcher and 1-click journalist Press Kit).
- commons: nonprofit foundation, conservation trust, open-source grant fund and civic org (penny-for-penny 84% / 11% / 5% donation impact splitter converting gifts into metres of riverbank restored).
- monogram: personal website, principal consultant, fractional advisor and living CV (zero-flash Light / Warm Rag / Dark reading paper switch, UTC working-hour overlap strip and print-ready CV).

再增十八套原创 Astro 模板，全库从十八套扩至三十六套；同时将全库 36 组视觉母体与 458 个组件全部打上标准化的 `@block` 七分类积木注解，内置进命令行（`npx tplcopy blocks`、`npx tplcopy dna <模板名>`、`npx tplcopy block <积木ID> [目录]`）与零依赖离线 Stdio MCP 服务（`npx tplcopy mcp`）：

- forge：外贸工厂、精密制造、工业硬件与 OEM/ODM 出海站（正交爆炸图公差打点检视 + 起订量阶梯单价与交期实时测算台）。
- counsel：律师事务所、财税合规与合伙人专业机构站（业务领域与跨法域分诊案卷台，当场拟出主办合伙人、冲突核查清单与封顶阶段报价）。
- nexus：AI 技能市场、MCP 协议仓库与工作流平台（五种 Agent 宿主配置全页同步重编译 + 沙盒调用链回放与零信任权限审计盘）。
- foundry：数字商品、字体图标、设计素材与模板独立小店（千分字格在线打字试排样张 + 工位席位永久买断与全库通行证比价台）。
- beacon：系统状态监控、SLA 可用性看板与安全合规信任中心（90 天多地域心跳延迟滑块、分钟级事故复盘与跨运营商仲裁演练器）。
- cipher：零知识证明、可验证计算与密码学协议官网（1-bit 有序抖动矢量插画 + 浏览器原生 SHA-256 默克尔承诺证明器与单字节篡改检测）。
- tempo：健身房、普拉提瑜伽馆与运动俱乐部站（七日器械与时段排课筛选 + 每周训练频次回本临界点计算器）。
- fleet：高端租车、游艇包船与房车自驾租赁站（正交工程侧视图联动 + 租期阶梯折扣、里程包与机场码头交接总价计算器）。
- timber：家装工装施工、全屋木作定制与庭院营造站（毛坯拆改与完工木作立面剖切尺 + 面积与木石样板档位分项工期预算器）。
- garage：汽车新能源维保、精洗贴膜与透明工单本地技术门店（按动力电压勾选项目即刻打印标准工时、原厂配件与零隐形加价施工单）。
- compass：精品旅行社、徒步探险领队与小团定制路线站（八日等高线海拔剖面行程拖动尺 + 按出发季节重算到克的装备背负清单）。
- gallery：美术馆、当代画廊、摄影展览与限量版画藏品站（天光/卤素灯/暗房三色温展墙切换 + 1.75 米观众比例尺剪影与装裱框型预览）。
- gazette：高密度行业资讯门户、财经科技早报与商业通讯站（2 分钟电报摘要、10 分钟高管简报与完整大报版面三档阅读预算变形）。
- academy：高校院系、科研实验室、独立学院与开放学术专著站（跨专攻实验室 ECTS 学分与奖学金净学费测算 + 论文一键复制 BibTeX / APA 引文）。
- canon：品牌视觉识别手册（VI）、企业设计系统与媒体资产中心（8×8 品牌色 WCAG 对比度实测矩阵、1.5 倍安全距卡尺与 Tailwind v4 / W3C 令牌导出）。
- arcade：独立游戏官网、互动世界观图鉴、典藏版直售与 Press Kit（高低潮昼夜两态水闸站矢量剖面切换 + 媒体记者一键复制资料包）。
- commons：公益基金会、开源资助基金、环保信托与社区协会站（精确到分的 84% / 11% / 5% 善款去向拆解器，折算可感知的河岸修复米数）。
- monogram：个人主页、独立顾问名片、在线简历与付费咨询预约站（浅白/暖棉纸/夜间三态零闪烁阅读纸张 + 跨时区同步工作时段条与直印 PDF 履历）。

## 1.1.0 (2026-12-22)

Twelve new original Astro templates, bringing the library from six to eighteen. Every template ships as a standalone static site project with local Fontsource variable typography, generative SVG illustrations, one playable signature interaction, an I-Lang v5.0 `AGENTS.md` engineering book, `npm run check:site` and `npm run deploy` to Cloudflare Workers, verified at desktop and 320px phone widths:

- atelier: design studio, agency and consultancy portfolio (redline before/after loupe and live scope caliper).
- ledger: light editorial B2B SaaS, fintech and API product site (live double-entry API sandbox and fee reconciler).
- roster: job board and remote hiring directory (salary-floor and UTC timezone overlap horizon ruler, plus live listing preview).
- linen: clinic, wellness studio and local practice (body-and-goal triage map with coverage out-of-pocket fee estimator).
- summit: conference, summit, festival and event site (multi-hall clash detector, smart pass recommender and client-side `.ics` calendar export).
- pocket: mobile and desktop app download site (playable coded device inside the hero bezel with handset, slate and desktop chassis morph).
- harbor: boutique hotel, guesthouse and cabin stay (four-season daylight dial, architectural headland floorplan picker and direct-vs-portal tariff comparison).
- bistro: restaurant, cafe, bakery and wine bar (dietary adaptation stamp engine and shared table check builder with per-guest split).
- parcel: real estate listings, architecture and space brokerage (07:00–19:30 sun-path floorplan compass and live m² / monthly payment ledger).
- airwave: podcast, online radio and audio creator site (built-in Web Audio studio synth deck, 48-bar waveform scrubber and timestamped transcript jump).
- benchmark: comparison leaderboard, review matrix and data hub (four-weight composite score re-ranker, Cost-vs-Latency Pareto frontier and 3-way contender diff).
- launchpad: open-source CLI, developer tool and software license site (site-wide install channel switcher and interactive terminal with synchronized millisecond SVG flamegraph).

新增十二套原创 Astro 模板，全库从六套扩至十八套。每套均为独立静态站项目，配本地 Fontsource 可变字体、生成式 SVG 插画、一项独家可玩交互、I-Lang v5.0 `AGENTS.md` 工程书、`npm run check:site` 自检与发到 Cloudflare Workers 的 `npm run deploy`，全部通过桌面与 320px 窄屏实测：

- atelier：设计开发工作室、外包机构与顾问接单站（红线前后对比审图尺 + 工期报价卡尺）。
- ledger：浅色棉纸 B2B SaaS、金融计费与 API 产品官网（首屏复式记账接口沙盒与实时平账器）。
- roster：垂直招聘站与远程工作榜单（期望底薪与 UTC 时区重合度天际尺 + 发职位实时预览）。
- linen：诊所、康养工作室、律所顾问与本地预约门店（人体诉求分诊图 + 医保档位实付测算）。
- summit：大会、峰会、展览节庆与活动售票站（多会场时间撞车检测、票种推荐与纯前端导出 `.ics` 日历）。
- pocket：手机 App、桌面软件与工具下载买断站（首屏纯代码可玩真机 + 掌机/平板/桌面外壳全页联动）。
- harbor：精品酒店、民宿客栈、度假木屋与空间直订站（四季光线盘 + 海角户型平面图选房与直订省佣金对比）。
- bistro：餐厅、咖啡馆、烘焙坊与小酒馆餐饮站（后厨忌口改法印章引擎 + 整桌拼单小票与人均账单）。
- parcel：房产租售、买手经纪、建筑空间与园区招商站（户型图日照朝向时间滑块 + 单价与月供租售比账本）。
- airwave：播客节目、独立电台与音频创作者站（内置 Web Audio 合成真发声调音台 + 48 轨波形与逐字稿时间戳跳播）。
- benchmark：测评比价排行榜与结构化数据站（四维权重实时重排榜单 + 成本延迟帕累托前沿与三家逐格对比）。
- launchpad：开源项目、命令行工具、插件与软件激活码官网（多渠道安装命令全页同步变形 + 首屏可交互终端与毫秒级构建火焰图）。

## 1.0.1 (2026-12-08)

Cross-browser fixes found by testing in WebKit (Safari engine), Firefox and Chromium at desktop and phone widths.

- lumen: Bodoni display type keeps its hairlines in every browser (optical size held at 22 instead of following the font size, which made thin strokes vanish in Firefox and WebKit); the pricing comparison table no longer widens the page on phones; plan cards fit a 320px screen.
- cohort: on phones the swipe hint under the pace map no longer sits on top of the chapter labels.
- manual: one Escape closes the search dialog in every browser.

跨浏览器修复，来自在 WebKit（Safari 内核）、Firefox、Chromium 的电脑和手机宽度下实测。

- lumen：Bodoni 大字在各浏览器都保住细笔画（光学尺寸固定为 22，不再跟字号走，原来 Firefox 和 WebKit 里细线会消失）；手机上价格对比表不再把页面撑宽；套餐卡在 320 宽的屏幕上放得下。
- cohort：手机上课程页路线图下面的滑动提示不再压在章节标签上。
- manual：搜索框按一次 Esc 就关，各浏览器一致。

## 1.0.0 (2026-12-08)

- Six original Astro templates, each its own static site project with an `AGENTS.md` engineering book, a README, `npm run check:site` and `npm run deploy` to Cloudflare Workers: radar (AI tools directory), lumen (AI SaaS product site), quill (blog, newsletter, magazine), cohort (online courses), manual (product docs), shelf (storefront for physical goods). Node 22.23.4 or newer.
- One command to copy a template: `npx tplcopy <name> <folder>`. `--json` lists the templates, `book` prints the build book. No dependencies.
- The build book TEMPLATECOPY 1.0 (`books/BOOK.md`, I-Lang): pick a template from one line, copy it only after the user agrees, follow that template's book, preview locally, and deploy with the user's own Cloudflare token only after they say go.
- A skill `templatecopy` for Claude Code, CodeBuddy, WorkBuddy and any agent that reads skills, with plugin manifests for Claude Code and CodeBuddy.
- A DeepSeek Harness plugin: the skill `templatecopy` (say 建站 or build a site) and the tool `templatecopy_book`, which hands the bundled book to the model one part at a time, each under 8000 characters, `part=toc` first. The book and the templates ship inside the package; the plugin makes no network request and reads no key.

- 六套原创 Astro 模板，每套是独立的静态站项目，带 `AGENTS.md` 工程书、README、`npm run check:site` 和发到 Cloudflare Workers 的 `npm run deploy`：radar 导航目录站、lumen AI SaaS 官网、quill 博客杂志、cohort 网课、manual 产品文档、shelf 卖货独立站。需要 Node 22.23.4 或更新。
- 一条命令取模板：`npx tplcopy <模板名> <目录>`；`--json` 列出模板，`book` 打印建站工程书。零依赖。
- 建站工程书 TEMPLATECOPY 1.0（`books/BOOK.md`，I-Lang）：按一句话挑模板，用户点头才取，照那套的工程书改，本机预览，用户说上线并用自己的 Cloudflare 令牌后才部署。
- 技能 `templatecopy`，给 Claude Code、CodeBuddy、WorkBuddy 和任何读技能的 Agent；带 Claude Code 和 CodeBuddy 的插件清单。
- DeepSeek Harness 插件：技能 `templatecopy`（说「建站」或 build a site）和取书工具 `templatecopy_book`，把随包带的工程书一段一段交给模型，每段不超过 8000 字符，先取 `part=toc`。书和模板随包带着，插件不联网、不读钥匙。
