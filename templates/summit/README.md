# summit：技术大会、设计峰会、展览节庆与活动售票站模板

## 这是什么站

一套瑞士国际主义海报风格（Swiss International Style）的大会、峰会、艺术节与线下活动官网模板。示例活动叫 **Gridweek**（虚构），是一场在瑞士巴塞尔举办、为期三天的软件架构、工业设计与字体工程研讨会。

整站围绕“打孔时刻表与 12 栏海报网格”设计：背景铺有 12 栏蓝色虚线辅助线，所有卡片、按钮、输入框与滑块严格遵守**零圆角（`border-radius: 0`）和零阴影（`box-shadow: none`）**，靠高对比色块、十字准星角标和建筑平面图建立秩序。

首页首屏与 `/schedule/` 内置了这套模板独有的交互——**多会场防撞课日程排期器、智能票种推荐与零后端 `.ics` 日历导出**：访客在 Stage A、Stage B 和 Room C（工作坊）之间加星收藏议程时，同一时段跨会场撞课会立刻亮起朱红色 `TIME CLASH · PICK ONE` 冲突警示；勾选任意工作坊会自动提示需要购买 **Full + Workshops ($640)** 票档；点一下导出就能在浏览器本地生成符合 RFC 5545 标准的 `gridweek-schedule.ics` 日历文件导入手机或电脑日历。配套页面包含完整三天议程矩阵、议程详情、8 位嘉宾与几何双色调肖像、售票页（含 1–15 人团队阶梯折扣计算器与对比表）、赞助商与下届招商手册、场馆建筑平面图与无障碍交通指南、活动快讯（支持 RSS 与可选广告位）、关于、联系、隐私政策、参会条款与行为准则（Code of Conduct）、退票与转票政策以及 404 页。示例文字全部为英文。

## 适合拿来赚什么钱

1. **卖门票与工作坊通票**：`/tickets/` 和首页票档条里的按钮全部读取 `src/site.config.ts` 的 `payments.links`（支持粘贴 Stripe Payment Links、Tito、Luma、Lemon Squeezy 等任意收款链接；留空时自动回退到带票种参数的联系表单 `/contact/?topic=tickets&pass=...`，方便走对公发票结算）。
2. **卖企业赞助席位**：`/sponsors/#prospectus` 公开展示各档赞助权益、剩余席位与价格，按钮读取 `site.payments.sponsorLinks`，留空时自动跳到联系页并预填赞助档位。
3. **活动快讯广告**：在 `src/site.config.ts` 填入 `ads.adsenseClient` 后，`/updates/` 文章底部自动开启广告位并生成 `/ads.txt`；不填则全站不输出任何第三方脚本。

## 本地看效果

电脑装好 Node.js 22.23.4 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:4321`）。修改配置或内容文件后页面会自动刷新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：大会名称、口号、简介、正式域名 `url`、联系邮箱、举办日期、城市、场馆名称与地址、时区偏移（`utcOffset`，用于 `.ics` 日历时间换算）、三个会场房间信息、主办公司主体、导航、门票结账链接、赞助链接、表单接口、广告 ID 都在这一个文件里。**先改它。** 当 `url` 还是 `https://example.com` 时，全站自动标记 `noindex` 且 `robots.txt` 禁止抓取；换成真实域名后自动放开收录。
- `src/content/`：所有结构化内容都在这里：
  - `speakers/*.md`：演讲嘉宾与工作坊导师（每人一个 Markdown 文件）。
  - `sessions/*.md`：演讲与动手工作坊议程（每场一个 Markdown 文件）。
  - `passes/*.json`：门票档位（`id` 与 `site.config.ts` 中 `payments.links` 的键对应）。
  - `compare.json`：售票页的票档权益对比表。
  - `sponsors.json` 与 `prospectus.json`：本届赞助商名单与招商方案价格表。
  - `updates/*.md`：活动筹备快讯与公告。
  - `faq.json`：首页、售票页、场馆页与赞助页共用的常见问题。
  - `legal/*.md`：隐私政策（`privacy.md`）、参会条款与行为准则（`terms.md`）、退票与转票政策（`refund.md`）。
- `public/favicon.svg`：浏览器标签图标；改完 `src/site.config.ts` 的名称、口号和日期后运行 `npm run og`，自动用本地字体轮廓重绘 `public/og.png` 社交分享海报图。
- `src/styles/global.css`：顶部的 `@theme` 定义纸白、瑞士钴蓝、深夜黑和打孔朱红配色以及本地字体，详细设计规范见 `DESIGN.md`。

## 怎么加一条内容

直接复制对应目录下的现有文件，改文件名（文件名即网址 slug）和字段即可：

- **加一位嘉宾**：新建 `src/content/speakers/姓名缩写.md` → 生成 `/speakers/姓名缩写/`。`portrait` 可选 `grid-arc`、`rotor`、`signal`、`matrix`、`crosshair`、`wave-step`、`prism`、`punch` 八种几何肖像母题之一。
- **加一场演讲或工作坊**：新建 `src/content/sessions/议程名.md` → 生成 `/sessions/议程名/` 并自动进入首页与 `/schedule/` 排期表。`day` 对应 `site.event.days` 的 `id`（`day-1` / `day-2` / `day-3`），`room` 对应 `stage-a` / `stage-b` / `room-c`，需要工作坊通票才能参加的场次设 `requiresWorkshop: true`。
- **加一篇活动快讯**：新建 `src/content/updates/标题.md` → 生成 `/updates/标题/` 并自动写入 `/updates/rss.xml`。
- Markdown 正文里可直接写 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`、`{{event.datesLabel}}`、`{{event.venueName}}`、`{{event.refundCutoffDays}}`，构建时会自动替换成 `src/site.config.ts` 中的真实配置。

如果字段漏填或格式不对，`npm run build` 会直接指出具体文件名和字段名。

## 上线前必换

示例站 **Gridweek** 及其中所有公司、人物、场馆、酒店、价格与承诺均为演示虚构。正式上线前请逐条核对并替换成你的真实活动信息，没有的项直接删掉，切勿把演示数据带上线：

- [ ] **大会日期、城市、规模与场馆地址**：`src/site.config.ts` 中的 `event`（`edition: '09'`、`14–16 OCT 2027`、`BASEL, CH`、`Messehalle Nord`、`Werkstrasse 48, 4057 Basel`、`capacity: 640`、`utcOffset: '+02:00'` 以及三天的具体 ISO 日期和三个厅的名称/座位数）；`src/components/HallPlan.astro` 的场馆平面图 SVG 与标注；`src/pages/index.astro` 首屏数据格。
- [ ] **8 位虚构演讲嘉宾**：`src/content/speakers/*.md` 全部 8 个文件（Nadia Bensalem、Maren Kettler、Clara Voss、Henrik Solberg、Tomasz Zielinski、Kenji Morita、Elena Rostova、David Albrecht 及其虚构所属机构如 Kettler Foundry、Nordwerk Instruments、Monolith Rail、Vektor Lab 等，还有 `*.example.org` 占位外链）。全部替换成已确认出席的真实嘉宾。
- [ ] **12 场虚构议程与随堂硬件套件承诺**：`src/content/sessions/*.md` 全部 12 场演讲与工作坊（时间、会场、摘要、要点，以及工作坊里提到的赠送 CAN-bus 诊断板、旋钮阻尼样块和 U 盘字库包）；`src/components/TimetableBuilder.astro` 里 `LOAD SAMPLE + CLASH` 示例按钮引用的 4 个示例议程 slug。
- [ ] **4 档门票价格、包含权益与团队折扣算法**：`src/content/passes/*.json`（Early Bird $340、General $460、Full + Workshops $640、Team 5-Pack $1,950，以及内含的巴塞尔 3 日公交卡、午餐咖啡、48 页线装手册、1080p 录像等承诺）和 `src/content/compare.json` 对比表；`src/pages/tickets.astro` 团队折扣计算器里的单座基准价（`$460`）、工作坊加购价（`+$160`）与 10%/15%/20% 阶梯折扣；`src/site.config.ts` 的 `payments.links` 填入真实收款链接。
- [ ] **9 家虚构赞助商与招商手册价格**：`src/content/sponsors.json` 里的 9 家虚构合作伙伴及 `*.example.org` 链接；`src/content/prospectus.json` 招商档位价格（$18,000 / $9,500 / $3,800）、剩余名额与展位供电承诺，以及 `src/pages/sponsors.astro` 底部的权益汇总表；`src/site.config.ts` 的 `payments.sponsorLinks`。
- [ ] **场馆交通、无障碍设施与 3 家虚构协议酒店**：`src/pages/venue.astro` 中的电车路线（Tram Line 8 等）、无障碍承诺（同传字幕屏、感应线圈、无障碍电梯、静音室）以及 3 家虚构酒店（Hotel Rheinwerk、Gasthaus Klybeck、Motel Dreirosen 及优惠码 `GRID27`）。
- [ ] **4 篇筹备快讯与助学金承诺**：`src/content/updates/*.md`（含 45 张 $140 社区学生票与 10 份 €300 铁路差旅补助说明）及 `src/content/faq.json`（会同步输出 `FAQPage` 结构化数据）。
- [ ] **组委会成员、主办公司主体与工商税号占位**：`src/pages/about.astro` 里的 4 位虚构组委会成员（Lukas Meier 等）和 4 条办会原则；`src/site.config.ts` 的 `company`（`Gridweek Forum GmbH`、地址、成立年份、`CHE-000.000.000` 占位注册号）、`emails`、`social` 外链与 `announcement` 顶部公告条。
- [ ] **退票截止期、行为准则与法律条款**：`src/content/legal/privacy.md`、`terms.md`（含行为准则 Code of Conduct 与瑞士法律管辖说明）、`refund.md`（开场前 30 天全额退票、开场前 72 小时免费改名转票、申根拒签特例退款）。请按你的真实主办地法律和票务规则修改。
- [ ] **重新生成分享海报图**：改完 `src/site.config.ts` 后运行 `npm run og` 更新 `public/og.png`。

## 怎么上线

先在 `src/site.config.ts` 把 `url` 改成你的正式域名（不带末尾斜杠），再按以下三步发布到 Cloudflare Workers 静态资源托管（`wrangler.jsonc` 已配好）：

1. **认证 Cloudflare**：在本地电脑运行 `npx wrangler login` 在浏览器授权；如果在无浏览器的服务器或云端环境，去 Cloudflare 后台 **Account API tokens** 点 **Create Token**，用 **Edit Cloudflare Workers** 模板创建令牌并复制账号 ID，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（严禁写进代码文件）。
2. **改项目名**：把 `wrangler.jsonc` 里的 `"name": "summit-site"` 改成你的活动英文小写连字符名称。
3. **构建、自检并部署**：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

`check:site` 会逐页检查语言属性、标题、meta 描述、唯一 `h1`、站内死链、外链新窗口属性、零外部资源加载和必备法律页，显示 `全部通过` 后再部署。

绑定正式域名：如果域名已在同一 Cloudflare 账号下，可在 `wrangler.jsonc` 中添加 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后再跑一次 `npm run deploy`，或在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中添加 Custom Domain。

如果你把改站和上线交给自己的 AI 助手，直接让它阅读本目录的 `AGENTS.md` 即可。
