# Changelog

Every release is published to npm as `tplcopy` and tagged `v<version>` on the same commit.
每次发包都打 tag `v<版本>`，tag 和发包是同一个提交。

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
