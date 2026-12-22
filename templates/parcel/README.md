# Parcel · 建筑空间、房产租售与街区招商站模板

## 这是什么站

一套面向**房产买手经纪、建筑空间租售、设计工作室/园区招商与城市街区指南**的静态网站模板。示例品牌是虚构的建筑经纪机构 **Cornerstone**（`Cornerstone Estates Ltd.`）。

全站不用一张外链图库照片，所有户型平面图、建筑立面图、街区肌理地图、经纪人几何铭牌和技术剖面图全部由内联 SVG 按比例绘制。核心独有交互是**「日照轨迹户型罗盘 + 月供/租金回报率与单方价账本」**：拖动 `07:00–19:30` 时间滑块，太阳会按该房源真实的朝向方位角（`aspectDegrees`）绕罗盘移动，把金色日照光锥实时投射进对应的窗户与房间，并同步计算首付、利率、年限月供、毛租金回报率以及与所在街区中位单价（`$/m²`）的偏差。

页面齐全：首页、房源总表（支持客户端即时筛选并与网址参数 `?type=sale|rent&district=...&rooms=...&max=...` 同步）、房源详情页、街区指南总览与 4 个街区详情页、经纪人与测量师名录、在线估值测算与开发商委托套餐页（`/valuation/`）、建筑手记与 RSS（`/journal/`、`/journal/rss.xml`）、关于、联系预约页（自动识别 `?listing=` 与 `?topic=`）、隐私政策、服务条款、退款政策和 404 页面。

## 适合拿来赚什么钱

1. **二手房买卖与商业空间租赁佣金**：展示实测面积（`m²`）、单方价（`$/m²`）、层高、朝向罗盘与开放日时间，直接把看房预约收进联系台。
2. **业主卖房/出租估值线索（`/valuation/`）**：访客按街区、面积、楼层、层高、露台和朝向算出参考估值区间后，一键提交上门实测与挂牌委托表单。
3. **开发商与园区精选展位套餐（`site.payments.links`）**：在 `/valuation/` 页内置三档户型测绘与精选推广套餐（`PKG-01` 至 `PKG-03`）；在 `src/site.config.ts` 填入收款链接即显示在线付款按钮，留空则不显示收款按钮（自动转为商务咨询入口）。
4. **按揭贷款、验房测绘与搬迁联盟推荐（`site.partners` / `site.affiliateHosts`）**：外链自动带 `rel="sponsored nofollow noopener"` 并新窗口打开。
5. **街区指南与建筑文章展示广告（`site.ads.adsenseClient`）**：留空时全站零广告脚本；填入发布商 ID 后自动在街区详情与文章页渲染广告位并生成 `/ads.txt`。

## 本地看效果

需要 Node 22.23.4 或更新。在模板目录运行：

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:4321` 即可预览。构建正式静态文件并自检：

```bash
npm run og
npm run build
npm run check:site
```

生成结果在 `dist/` 目录。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：品牌名、公司主体、一句话口号、正式域名（`url`）、联系邮箱与分部门邮箱、办公地址、营业时间、导航、页脚、顶部开放日公告、月供/回报率计算器默认参数与免责声明、开发商推广套餐与收款链接（`payments`）、联盟合作伙伴（`partners`）、表单接口（`formEndpoint`）和广告开关（`ads`）。**注意：`url` 还是 `https://example.com` 时，全站自动输出 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。**
- `src/content/listings/*.md`：房源档案，一套房源一个 Markdown 文件。
- `src/content/districts/*.md`：街区/板块指南与单方价基准（`medianSqmSale`、`medianSqmRent`）。
- `src/content/agents/*.json`：经纪人/空间顾问档案。
- `src/content/journal/*.md`：建筑与置业指南文章。
- `src/content/legal/*.md`：`privacy.md`、`terms.md`、`refund.md`，正文支持 `{{site.name}}`、`{{company.legalName}}`、`{{company.address}}`、`{{site.email}}` 自动替换。
- `src/styles/global.css`：顶部的 `@theme` 集中管理石灰岩底色、炭黑墨色、蓝图钴蓝与本地字体。
- `public/favicon.svg` 与 `public/og.png`：修改站名或口号后运行 `npm run og` 即可用内置本地字体轮廓重绘 `1200×630` 分享图。

## 怎么加一套房源

在 `src/content/listings/` 下新建一个 `.md` 文件（例如 `harbour-timber-studio.md`，文件名即网址 `/listings/harbour-timber-studio/`）：

```md
---
lotCode: LOT-10
title: Harbour Timber Studio
summary: Dual-aspect second-floor live-work studio with 3.40 m clear soffits and morning east daylight.
tenure: sale                  # sale（在售）| rent（招租）| sold（成交参考）
useType: Live-Work            # Residential | Commercial Studio | Live-Work
district: canal-quarter       # 对应 src/content/districts/ 下的文件名
street: 8 Quay Lane, Second Floor
price: 890000                 # 售价总额，或招租房源的月租金
areaSqm: 106
outdoorSqm: 9.5
outdoorKind: East Balcony
rooms: 3
bedrooms: 1
bathrooms: 1
ceilingHeightM: 3.4
floorLabel: 2nd Floor · Lift
yearBuiltOrConverted: 1912 Built / 2024 Retrofit
aspectDegrees: 105            # 主采光立面真实罗盘方位角（0=正北, 90=正东, 180=正南, 270=正西）
energyRating: A               # A | B | C | D
serviceChargeMonthly: 180
tenureDetail: Share of Freehold
openHouse: Sat 11:00–13:00    # 可选：开放看房时间
floorplan: sawtooth-loft      # 内置 7 种户型模板之一（见 src/lib/floorplans.ts）
elevation: warehouse          # warehouse | townhouse | courtyard-frame | modernist-villa
agent: maren-lindqvist        # 对应 src/content/agents/ 下的文件名
featured: true
order: 10
roomSchedule:
  - name: Main Studio Hall
    dimensions: "7.20 × 5.40 m"
    sqm: 38.9
    orientation: "105° ESE"
    notes: Full-height steel glazing and oiled oak floor.
  - name: Kitchen & Dining
    dimensions: "4.40 × 4.20 m"
    sqm: 18.5
    orientation: "105° ESE"
    notes: Stainless bench and balcony door.
  - name: Quiet Bedroom & Wetroom
    dimensions: "6.80 × 4.20 m"
    sqm: 48.6
    orientation: "285° WNW Courtyard"
    notes: Acoustic courtyard bedroom, storage hall and bath.
highlights:
  - Clear 3.40 m timber ceiling height
  - Step-free lift access from courtyard
  - Triple-glazed acoustic windows
---

这里用 Markdown 写建筑结构、采光与维护账本说明。
```

字段如果漏填或类型不对，`npm run build` 会直接指出具体文件和字段名。

## 怎么上线（Cloudflare Workers 静态站）

1. 在 `src/site.config.ts` 把 `url` 改成你的正式域名（如 `https://homes.yourdomain.com`）。
2. 把 `wrangler.jsonc` 里的 `"name"` 改成你的项目名（英文小写加连字符）。
3. 登录或配置环境变量：本机有浏览器可运行 `npx wrangler login`；服务器或无头环境请在 Cloudflare 后台 **Account API tokens** 页面使用 **Edit Cloudflare Workers** 模板创建令牌，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（**切勿把令牌或账号 ID 写进仓库文件**）。
4. 依次运行：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

绑定正式域名可在 Cloudflare Worker 后台 **Settings → Domains & Routes** 添加 Custom Domain，或在 `wrangler.jsonc` 配置 `routes` 后重新执行 `npm run deploy`。想交给 AI 自动改站和发布，直接让它阅读根目录下的 `AGENTS.md`。

## 上线前必换

示例站 **Cornerstone** 及其全部房源、街区单价、经纪人姓名与执业编号均为**虚构演示数据**。正式上线前请逐条替换或删除：

- **品牌、公司主体与牌照声明**：`Cornerstone`、`Cornerstone Estates Ltd.`、口号、邮箱 `hello@example.com`（及 `valuations@`、`lettings@`、`developers@`）、地址 `14 Surveying Court, Canal Quarter, Northhaven NH2 4BW`、营业时间、虚构经纪备案号 `Brokerage Registry No. CS-20489 (Fictional Demo Placeholder)` 以及 3 个 `*.example.org` 社交链接，全部在 `src/site.config.ts` 中替换为你真实的机构信息与合规备案号。
- **顶部开放日公告条**：`src/site.config.ts` 中的 `announcement`（"Open-house weekend across Canal Quarter & Linden Hill · Saturday 11:00–15:00"），不用时把 `text` 设为空字符串 `''` 即可隐藏。
- **全部虚构房源（8 套在售/招租活跃房源 + 1 套成交参考基准，共 9 个文件）**：位于 `src/content/listings/`，上线前必须全部删除并替换为你获得真实委托授权的房源：
  1. `sawtooth-canal-loft.md`（`LOT-01` · 在售 · `$1,150,000` · `128 m²`）
  2. `linden-terrace-maisonette.md`（`LOT-02` · 在售 · `$1,640,000` · `168 m²`）
  3. `foundry-courtyard-duplex.md`（`LOT-03` · 在售 · `$920,000` · `116 m²`）
  4. `observatory-clerestory-flat.md`（`LOT-04` · 在售 · `$1,045,000` · `98 m²`）
  5. `grain-house-penthouse.md`（`LOT-05` · 在售 · `$785,000` · `94 m²`）
  6. `foundry-mews-house.md`（`LOT-06` · 在售 · `$1,125,000` · `144 m²`）
  7. `canal-arch-workshop.md`（`LOT-07` · 商业工作室招租 · `$5,400 / mo` · `150 m²`）
  8. `linden-coach-house-let.md`（`LOT-08` · 住宅招租 · `$3,520 / mo` · `82 m²`）
  9. `observatory-ridge-pavilion.md`（`LOT-09` · 成交参考基准 · `$1,510,000` · `140 m²`）
  同时核对每套房源里的 `openHouse` 开放日时间、物业费 `serviceChargeMonthly`、能耗等级 `energyRating` 和各房间实测尺寸 `roomSchedule`。
- **4 个虚构街区与 `$/m²` 市场基准单价**：`src/content/districts/` 下的 `canal-quarter.md`（`$8,450/m²`）、`linden-hill.md`（`$9,800/m²`）、`foundry-wharf.md`（`$7,900/m²`）、`old-observatory.md`（`$10,650/m²`），含同比涨幅、地铁站点、步行学校/公园地标。这些单价会直接参与房源详情对比与 `/valuation/` 在线估值测算，必须换成你所在城市的真实板块数据。
- **按揭月供、租金回报率与在线估值免责声明**：`src/site.config.ts` 的 `calculator` 默认首付比例（`25%`）、利率（`4.2%`）、年限（`25 年`）、交易税费估算比例（`2.8%`），以及 `/valuation/` 页的估值系数。**务必保留并按当地监管要求核对「仅供数学估算、不构成金融/信贷/税务或正式评估建议（Indicative estimate only — does not constitute financial or lending advice）」的免责声明。**
- **4 位虚构经纪人与执业编号**：`src/content/agents/` 下的 `maren-lindqvist.json`、`julian-mercer.json`、`nadia-osei.json`、`tomas-keller.json`（含虚构编号 `CS-BRK-104..119`、演示邮箱与 `+1 (555) 014-820x` 占位电话），全部换成你团队的真实顾问与真实执业资格证号。
- **开发商推广套餐与收款链接**：`src/site.config.ts` 的 `payments.packages`（`PKG-01` `$850`、`PKG-02` `$2,400`、`PKG-03` `$4,200`）与 `payments.links`；如果不卖推广套餐，修改 `/valuation/` 页或改成你的真实服务报价。
- **联盟合作方与文中推广链接**：`src/site.config.ts` 的 `partners` 与 `affiliateHosts`（3 个虚构 `*.example.org` 按揭、测绘、搬迁合作方），以及 `src/content/journal/` 文章中引用这三家的链接；没有合作计划就把 `partners` 设为空数组 `[]` 并删掉文内对应外链。
- **关于页、联系页与 4 篇建筑手记**：`src/pages/about.astro` 里的创立年份与测量标准说明、`src/pages/contact.astro` 里的周六驻场说明，以及 `src/content/journal/*.md` 下的 4 篇示例文章。
- **三份法律与政策文件**：`src/content/legal/privacy.md`、`terms.md`、`refund.md` 仅为结构示例，不构成法律意见；上线前须按你所在司法辖区的房地产经纪法规、广告法与数据隐私法改写。
