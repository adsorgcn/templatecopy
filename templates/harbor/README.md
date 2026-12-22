# Harbor · 精品酒店、民宿客栈、度假木屋与空间直订站模板

## 这是什么站

一套给独立精品酒店、海岛或山野民宿、设计感度假木屋、温泉桑拿营地用的**零佣金官方直订站**。示例品牌是虚构的北方海角七间房民宿 **Tidehouse**（带木栈道柴火桑拿与十六座晚间餐桌）。

整站页面齐全：首页、房型总览与四季房价表（`/rooms/`）、6 个独立房型建筑平面图详情页（`/rooms/<slug>/`）、晚餐与栈道桑拿菜单页（`/dining/`）、四季连住套餐与礼券页（`/offers/`）、免平台佣金直订与礼券预订台（`/book/`）、海岸潮汐与徒步手记（`/journal/` 含 RSS）、关于我们（`/about/`）、交通指南与联系页（`/contact/`）、退改与恶劣天气政策（`/refund/`）、隐私政策（`/privacy/`）、入住条款（`/terms/`）以及 `404`。

全站不依赖任何外部图库照片——海角总平面图、6 套房型的带尺寸建筑平面图（床位、飘窗朝向、壁炉、铜浴缸、指北针与面积）、栈道桑拿立面图和交通路线图全部是原创内联 SVG 建筑线稿。独有交互是**四季日照罗盘与海角建筑平面选房器**：访客切换春雾、盛夏、秋风、冬桑拿四个季节并调整入住晚数（1–7 晚），海角总平面图会实时切换昼长、海温、太阳方位角轨迹，点击或用键盘选中任一房间即可查看对应房型的尺寸平面图、当季直订总价、相比第三方订房平台立省 18% 的差价与赠送的私享桑拿时段，并一键带参数进入 `/book/` 直订台。

## 适合拿来赚什么钱

1. **客房与木屋零佣金直订**：避开第三方订房平台 15%–20% 的抽成，支持配置外部直订收款引擎（`site.bookingUrl`），也可直接用内置直订台收集入住需求（对接表单后端 `site.formEndpoint` 或自动唤起预填邮件）。
2. **四季连住套餐与实体/电子礼券**：`/offers/` 内置 3–5 晚季节套餐与 24 个月有效期的住宿/晚餐桑拿礼券，每张礼券可在 `site.payments.links` 单独填入收款链接（不填则自动引导至 `/book/` 礼券登记台，绝不显示死链）。
3. **住客与非住客餐桌预订**：`/dining/` 展示早间餐台、晚间主厨餐桌、酒窖与桑拿时段，带动餐饮与包场收益。
4. **周边徒步与在地手记变现**：`/journal/` 支持户外装备联盟链接（自动附加 `rel="sponsored nofollow"`）以及可选的谷歌广告位（填写 `site.ads.adsenseClient` 后才加载脚本并自动生成 `/ads.txt`）。

## 本地看效果

需要 Node 22 或更新版本。在模板目录运行：

```bash
npm install
npm run dev
```

浏览器打开本地预览地址即可查看。生成正式静态文件与执行全站自检：

```bash
npm run build
npm run check:site
```

构建产物在 `dist/` 目录。修改过站名、口号或经纬度后，运行 `npm run og` 会用站内同款本地字体自动重新绘制 `public/og.png` 分享卡片。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：民宿/酒店名称、公司全称、口号、正式域名 `url`（还是 `https://example.com` 时全站自动 `noindex` 且 `robots.txt` 禁止抓取，换成正式域名后自动放开收录）、联系邮箱、电话、地址、经纬度、入住/退房时间、宠物政策、第三方平台对比佣金比例、四季日期与日照海温数据、顶部公告、导航栏、页脚、直订引擎链接 `bookingUrl`、礼券收款链接 `payments.links`、表单接口 `formEndpoint`、联盟域名与广告 ID。
- `src/content/rooms/*.md`：房型档案，一个房型一个 Markdown 文件（名称、房号、间数、面积 `m²`、长宽层高、床型、入住人数、朝向、是否可带宠物、四季每晚直订价、设施清单、住客留言与正文故事）。
- `src/content/offers/*.json`：四季连住优惠套餐，一个套餐一个 JSON 文件。
- `src/content/vouchers/*.json`：礼品卡/房券面额与说明，一个礼券一个 JSON 文件。
- `src/content/supper.json`：早餐、晚餐菜单、酒水发酵饮品与桑拿体验说明。
- `src/content/journal/*.md`：周边徒步路线、潮汐表、船班与时令食材手记。
- `src/content/legal/*.md`：`privacy.md`（隐私）、`terms.md`（入住条款）、`refund.md`（退改与台风/暴雪天气保障政策），支持 `{{site.name}}`、`{{stay.freeCancelDays}}` 等自动替换记号。
- `src/styles/global.css`：顶部的 `@theme` 配色与字体变量。

## 怎么加一间房型或一篇手记

在 `src/content/rooms/` 新建一个 `.md` 文件（例如 `orchard-cabin.md`，生成网址 `/rooms/orchard-cabin/`）：

```md
---
title: Orchard Cabin
roomNumber: No. 08
keys: 1
wing: South Apple Orchard
planId: garden-annex
areaSqm: 30
dimensions:
  widthM: 6.0
  depthM: 5.0
  ceilingM: 2.9
bed: Queen bed (160 cm)
occupancy: 2 adults
maxGuests: 2
aspect: 180° S · Orchard & meadow
floorLabel: Ground level · Private step-free deck
dogsWelcome: true
hasTub: false
hasStove: true
rates:
  spring: 210
  summer: 260
  autumn: 220
  winter: 185
summary: A cedar-lined cabin tucked under old orchard trees with a wood stove and sheltered south deck.
highlightPerk: Morning sun across the orchard & private garden gate
amenities:
  - Cast-iron wood stove with split birch logs
  - Step-free south timber deck and outdoor bench
  - Walk-in rain shower and heated stone floor
order: 7
---

这里写房型的空间细节、采光和入住体验，支持 Markdown 与 `{{site.name}}` 记号。
```

字段格式写错时，`npm run build` 会精确提示哪个文件哪一个字段需要补齐。

## 怎么上线

先在 `src/site.config.ts` 把 `url` 改成正式域名，再发到 Cloudflare Workers 静态资源托管（`wrangler.jsonc` 已配好）：

1. 在本地电脑运行 `npx wrangler login` 登录；若在无浏览器环境，在 Cloudflare 后台 **Account API tokens** 用 **Edit Cloudflare Workers** 模板创建令牌，并在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`（切勿写进仓库文件）。
2. 把 `wrangler.jsonc` 里的 `"name"` 改成你的站点英文名（小写加连字符）。
3. 依次运行：

```bash
npm run build
npm run check:site
npm run deploy
```

绑定正式域名时，可在 Cloudflare 后台该 Worker 的 **Settings -> Domains & Routes** 添加 Custom Domain，或在 `wrangler.jsonc` 配置 `routes` 后重新 `npm run deploy`。上线后访问 `/robots.txt` 与 `/sitemap-index.xml` 确认已放开收录。

## 上线前必换

示例品牌 **Tidehouse** 及其房号、房价、经纬度、船班时刻、菜单和住客留言全部是虚构演示内容。正式上线前请逐项核对并替换为你自己的真实信息，没有的项目直接删掉：

- **民宿/酒店名称、公司主体与联系方式**：`Tidehouse`、`Tidehouse Hospitality Ltd.`、口号、邮箱 `hello@example.com`、电话 `+1 (207) 555-0148`、地址 `14 North Ness Track, Skerry Sound, ME 04609`、创立年份 `2021` 以及三个 `*.example.org` 外部链接，都在 `src/site.config.ts`。改完站名与口号后运行 `npm run og` 更新 `public/og.png`，并按需替换 `public/favicon.svg`。
- **经纬度、海拔与海角代号**：`57°28′14″N · 02°11′08″W`、`18 m above mean high water`、`NNS-07` 在 `src/site.config.ts` 的 `coordinates`，页眉公告条、首页左栏、页脚和 `llms.txt` 均读取此处；联系页路线图 SVG 里的文字标注在 `src/pages/contact.astro`，海角选房地图里的地形标注在 `src/components/HeadlandPlan.astro`。
- **房间总数、房价与四季月份**：`totalKeys: 7`、四个季节的起止月份（`Apr – May`、`Jun – Aug`、`Sep – Nov`、`Dec – Mar`）、昼长、海温、高潮时间以及平台佣金对比比例（`portalMarkupPct: 18`）与直订赠礼说明，都在 `src/site.config.ts` 的 `stay` 与 `seasons`。6 个房型的名称、房号（`No. 01` 至 `No. 07`）、面积 `m²`、床型、入住人数和四季每晚价格在 `src/content/rooms/*.md`。
- **建筑平面图**：`src/components/RoomPlan.astro` 和 `src/components/HeadlandPlan.astro` 内置的是演示海角与 6 套房型的 SVG 平面线稿；如果你的实际房型布局不同，可按实际平面调整 SVG 或替换为你自己的实景照片/平面图。
- **入住退房时间、宠物政策与退改期限**：入住 `15:00 – 20:00`、退房 `11:00`、早餐与桑拿开放时段、两间可带狗房型（`$25` 清洁费）、提前 `14` 天免费退改、恶劣天气停航 `365` 天保留额度，配置在 `src/site.config.ts` 的 `stay`；详细退改表格与暴风雨条款正文在 `src/content/legal/refund.md` 与 `terms.md`（非法律意见，上线前请按你所在地法规与实际经营规则修改）。
- **直订收款链接、礼券与表单接口**：`site.bookingUrl`、`site.payments.links` 和 `site.formEndpoint` 默认留空（留空时走邮件预订回退且不渲染外部收款按钮）；上线前填入你真实的直订系统链接、礼券收款链接和表单接收地址，并修改 `src/content/offers/*.json` 与 `src/content/vouchers/*.json` 里的套餐和礼券金额。
- **餐厅菜单与桑拿说明**：早餐餐台、周四至周一 `19:30` 晚餐（`$68`/位，留 4 个非住客席位）、酒水单与柴火桑拿说明在 `src/content/supper.json`，导语与忌口说明在 `src/pages/dining.astro`。
- **交通指南、火车与渡轮船班**：Skerry Harbor 火车站（`14:20`、`18:45` 班次，3 英里堤道）、充电桩说明写死在 `src/pages/contact.astro`；周二邮船 *North Star* 往返时刻表在 `src/content/journal/mail-boat-and-outer-skerry-timetable.md`。务必换成你真实的到达路线、车站/码头与停车信息。
- **关于页团队与历史数字**：1894 年建成的守望屋、16 座餐桌、三位主理人（Soren Halvorsen、Freja Dalgaard、Astrid Lindholm）介绍写死在 `src/pages/about.astro`，务必换成你的真实故事与团队（或不展示个人姓名）。
- **住客留言（Guest Notes）**：5 条住客评语（Clara & Henrik Lindqvist、Thomas Mercer 等人名、城市与季节）在 `src/content/rooms/*.md` 的 `guestNote` 字段。**没有真实住客授权留言前，请把各房型文件里的 `guestNote` 整段删掉**——删掉后房型页留言卡和首页「House Logbook」区块会自动隐藏，绝不留虚假评价上线。
- **手记与联盟链接**：4 篇海岸手记在 `src/content/journal/*.md`，其中 `winter-sauna-tide-guide.md` 含有演示联盟域名 `gear.example.org`（配置于 `site.affiliateHosts`），上线前请替换为你自己的周边指南与真实合作链接。
