# Bistro · 餐厅、咖啡馆、烘焙坊与小酒馆建站模板

## 这是什么站

一套专为独立餐厅、柴火小馆、自然酒馆、精品咖啡馆与手工烘焙坊打造的静态网站模板。示例品牌是虚构的 36 座柴火料理餐厅兼晨间酸面团面包窗口 **Ember & Salt**。

全站采用**活字印刷晚间菜单单页与酒窖配酒签（Letterpress Evening Menu Sheet & Cellar Pairing Ticket）**视觉设计，插画、户型图与街区地图全部用原创内联木刻风 SVG 绘制，零外链图片、零第三方脚本。页面完整涵盖：

- **首页 `/`**：活字招牌与当日营业状态提示、可直接操作的「忌口印章 + 主厨改菜说明 + 同桌点单结账条」、酒窖单杯与无酒精发酵饮、主厨吧台与地下包厢预览、晨间面包窗口精选、厨房手记与营业时间表。
- **完整菜单 `/menu/`**：晚间柴火菜单、单杯与酒窖酒单、周日午市烤肉、无酒精发酵饮四大分栏，完整支持键盘方向键切换、浏览器页内搜索自动展开，以及与订座页打通的同桌账单估算器。
- **订座与餐券 `/reserve/`**：支持配置第三方订座平台链接（`site.reservationUrl`），留空时自动启用内置订座申请表单，并自动带入客人在菜单页勾选的人数、忌口印章与菜品明细；同页展示周日长桌晚宴餐券、主厨吧台品鉴席与礼品卡（`#tickets`）。
- **包厢与包场 `/private-dining/`**：14 座拱顶酒窖包厢与 36 座全店包场说明、可交互切换的 SVG 座位平面图（长桌宴席 / 双圆桌 / 全场包场）、三档家庭共享套餐、定金规则与包场询价表。
- **烘焙与食橱 `/pantry/`**：晨间酸面团欧包、手作发酵黄油、油泼香葱辣酱、烟熏李子果酱与木盒伴手礼，支持分类筛选与到店自提预订。
- **厨房与酒窖手记 `/journal/`**：4 篇关于石磨小麦、果木与橡木火候、无酒精酸葡萄汁发酵饮及秋季酒单的文章，配 RSS 订阅源（`/journal/rss.xml`）与可选广告位（不填广告 ID 完全不输出任何广告代码）。
- **关于、联系与政策页**：主厨与侍酒师团队及本地农场渔港名录（`/about/`）、分时段营业表与木刻街区地图及过敏专线（`/contact/`）、隐私政策（`/privacy/`）、服务条款（`/terms/`）、餐券与定金退款政策（`/refund/`）以及 `404` 页面。

## 适合拿来赚什么钱

1. **堂食订座转化**：客人看菜单时就能算清人均消费、确认忌口怎么改，带着预选菜单直接跳去订座（外部订座系统或邮件直达前台）。
2. **预付餐券与礼品卡**：主厨吧台品鉴席、周日主题长桌晚宴、节日礼盒与实体/电子储值礼品卡，在 `src/site.config.ts` 的 `payments.links` 填入收款链接即可直接售卖；留空时自动回退为前台预约询问，不露死链。
3. **包厢与活动定金**：清晰展示包厢平面图、最低消费与三档套餐，直接收集公司聚餐、生日宴与婚礼包场线索。
4. **烘焙窗口与零售调味品**：把店里的招牌面包、咖啡豆、果酱、辣油、挂耳礼盒做成可预订自提的线上食橱。
5. **内容广告与器具推荐**：手记文章页支持按需开启 Google AdSense（改一行配置自动出广告位与 `/ads.txt`），Markdown 外链指向 `affiliateHosts` 域名时自动标记 `rel="sponsored nofollow"`。

## 本地看效果

需要 Node 22.23.4 或更新版本。在模板目录运行：

```bash
npm install
npm run dev
```

浏览器访问本地开发地址即可预览。生成正式静态文件运行 `npm run build`（产物在 `dist/`），运行 `npm run check:site` 做全站链接、SEO 与外部资源自检。

## 改成你自己的餐厅要改哪些文件

- `src/site.config.ts`：店名、公司主体名、一句话口号、正式域名 `url`、主邮箱与分线邮箱、电话、门店地址、每周各时段营业时间（`hours`）、开瓶费与取消时限（`policy`）、外部订座链接（`reservationUrl`）、各餐券与伴手礼收款链接（`payments.links`）、表单接收地址（`formEndpoint`）、广告 ID（`ads.adsenseClient`）。**注意：`url` 还是 `https://example.com` 时全站自动 `noindex` 且 `robots.txt` 禁止抓取，换成正式域名后自动放开收录。**
- `src/content/dishes.json`：晚间与午市菜品，包含菜名、原料说明、价格、原生符合的饮食标签（`nativeDiet`）、主厨可调整做法说明（`adaptations`）、过敏原（`allergens`）及配酒 ID。
- `src/content/pours.json`：单杯/整瓶酒单与店内无酒精饮品（产地庄园、年份、杯量如 `125ml`、单杯价、整瓶价、风味描述）。
- `src/content/pantry/*.json`：烘焙坊与食橱零售商品，一件商品一个 `.json` 文件。
- `src/content/tickets/*.json`：品鉴席餐券、主题晚宴与礼品卡，一项一个 `.json` 文件。
- `src/content/team/*.json` 与 `src/content/producers.json`：主厨/烘焙师/侍酒师简介，以及合作农场与渔船名录。
- `src/content/journal/*.md`：厨房与酒窖手记文章。
- `src/content/legal/*.md`：`privacy.md`、`terms.md`、`refund.md` 三份政策文档，正文里的 `{{site.name}}`、`{{company.legalName}}`、`{{policy.corkage}}` 等标记会在构建时自动替换成 `src/site.config.ts` 里的真实配置。
- `src/styles/global.css` 顶部的 `@theme`：纸张底色、酒红主色、香草绿印章色和三套本地字体。
- `public/favicon.svg` 与 `public/og.png`：改完店名和口号后运行 `npm run og`，自动用店内同款字体重绘 `1200×630` 社交分享卡片 `public/og.png`。

## 怎么加一道菜或一款面包

加菜只需在 `src/content/dishes.json` 数组里新增一条对象：

```json
{
  "id": "grilled-octopus-fennel",
  "menu": "evening",
  "course": "small",
  "name": "Charred octopus, white beans & Meyer lemon",
  "notes": "Coal-seared tentacle, heirloom marrowfat beans, celery heart, pressed olive oil",
  "price": 22,
  "heroFeatured": true,
  "heroPreselected": false,
  "nativeDiet": ["gf", "df"],
  "adaptations": {},
  "allergens": "Molluscs",
  "pairingId": "saltmarsh-albariño",
  "zeroProofPairingId": "charred-rosemary-tonic"
}
```

加食橱零售商品只需在 `src/content/pantry/` 下复制任意 `.json` 文件改名并编辑，字段漏写或类型不对时 `npm run build` 会直接指出文件名和字段名。

## 怎么上线

先在 `src/site.config.ts` 把 `url` 改成你的正式域名，再发到 Cloudflare Workers 静态资源（配置文件 `wrangler.jsonc` 已备好）：

1. 登录或配置环境变量：本机有浏览器可运行 `npx wrangler login`；服务器或无头环境请在 Cloudflare 后台 **Account API tokens** 用 **Edit Cloudflare Workers** 模板创建令牌，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进代码文件）。
2. 把 `wrangler.jsonc` 里的 `"name": "bistro-site"` 改成你的店名英文小写连字符。
3. 依次运行：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

绑定自定义域名可在 Cloudflare Worker 后台 **Settings -> Domains & Routes** 添加 Custom Domain，或在 `wrangler.jsonc` 中加入 `routes` 后再次执行 `npm run deploy`。

如果交给 AI 助手帮你改站和上线，直接让它阅读本目录下的 `AGENTS.md`。

## 上线前必换

示例餐厅 **Ember & Salt** 及其全部菜品、酒庄、人名、街名、价格与政策均为虚构演示数据。正式营业上线前，请逐条核对并替换以下内容：

- [ ] **店名、公司主体与正式域名**：`src/site.config.ts` 中的 `name`（Ember & Salt）、`company.legalName`（Ember & Salt Kitchen LLC）、`tagline`、`description`、`url`（务必从 `https://example.com` 换成你的真实域名，否则搜索引擎不会收录）。
- [ ] **门店地址、电话、各分线邮箱与社交链接**：`src/site.config.ts` 中的 `company.address`（218 Kilnstone Alley...）、`company.neighborhood`、`phone`（`+1 (555) 014-3680`）、`email`、`emails`（`events`、`bakery`、`press`）以及 `social` 里的三个 `*.example.org` 占位链接；同时替换 `src/components/StreetMap.astro` 里的虚构街名（Kilnstone Alley、Mercer Row、Old Kiln Tram Stop）。
- [ ] **营业时间与休息日**：`src/site.config.ts` 的 `hours.summary`、`hours.openDays`（控制首页首屏「今晚是否营业」动态提示，周日为 `0`、周六为 `6`）与 `hours.ledger` 五段分时说明，以及 `announcement` 顶部季节公告条。
- [ ] **菜品、价格与主厨改菜承诺**：`src/content/dishes.json` 中的 16 道示例菜名、配料、价格、`nativeDiet` 与 `adaptations` 改菜说明。**凡是后厨无法稳定做到的去麸质/纯素改动，务必从 `adaptations` 中删掉**，不要对客人做出后厨无法兑现的饮食承诺。
- [ ] **过敏原与开放式厨房交叉接触声明（重要食品安全项）**：每道菜与每件烘焙商品的 `allergens` 字段，以及 `src/site.config.ts` 的 `policy.allergyNote` 和 `src/content/legal/terms.md` 中的开放式厨房面粉/坚果交叉接触免责声明，必须按你后厨的真实原料和当地食品安全法规如实填写。
- [ ] **酒单、杯量与开瓶费**：`src/content/pours.json` 中 12 款虚构酒庄酒款与无酒精发酵饮的名称、年份、`pourSize`（如 `125ml`）、单杯价与整瓶价；`src/site.config.ts` 中 `policy.corkage` 开瓶费标准，以及 `terms.md` 中的法定饮酒年龄条款。
- [ ] **订座入口、餐券收款链接与表单接收地址**：`src/site.config.ts` 中的 `reservationUrl`、`payments.currency`、`payments.symbol`、`payments.links`（餐券、礼品卡、面包礼盒收款链接）及 `formEndpoint`。
- [ ] **包厢座位数、最低消费与平面图**：`src/site.config.ts` 中的 `company.seats`（36）、`privateRoomSeats`（14）、`counterSeats`（6）；`src/pages/private-dining.astro` 中的三档包厢套餐价格、免场租与最低消费金额（`$950` / `$1,350`）、`25%` 定金比例；`src/components/TablePlan.astro` 中的座位平面图尺寸与桌型。
- [ ] **烘焙窗口商品与出炉时间**：`src/content/pantry/*.json` 中的 6 款面包、黄油、辣酱、果酱与礼盒的克重、配料表、保存方式、价格及自提规则（`src/pages/pantry.astro`）。
- [ ] **团队成员、合作农场名录与手记文章**：`src/content/team/*.json` 中 4 位虚构主厨/烘焙师/侍酒师/店长信息、`src/content/producers.json` 中 6 家虚构农场与渔船、`src/pages/about.astro` 中的创立年份与炉温故事，以及 `src/content/journal/*.md` 中的 4 篇示例手记（含 `milling-red-fife-at-dawn.md` 中指向 `wares.example.org` 的示例赞助链接与 `src/site.config.ts` 的 `affiliateHosts`）。
- [ ] **退改签、定金与礼品卡条款**：`src/site.config.ts` 的 `policy.cancelHours`（24 小时）、`policy.privateCancelDays`（7 天），以及 `src/content/legal/{privacy,terms,refund}.md` 三份政策全文。示例文本并非法律意见，上线前请按门店真实规则与当地消费者保护法规修订。
- [ ] **品牌图标与社交分享图**：替换 `public/favicon.svg` 后运行 `npm run og` 重新生成 `public/og.png`。
