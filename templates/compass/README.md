# compass：精品徒步探险、小团骑行旅行社与定制路线机构模板

## 这是什么站

一套国家测绘局等高线地图册风格（Ordnance Survey Topographic Field-Atlas）的精品户外探险、小团徒步与骑行旅行社官网。示例品牌叫 **Ridgeline**（法定名称 `Ridgeline Field Expeditions Ltd.`，虚构的高山小屋连穿、峡湾海岸徒步与高山口砾石骑行探险机构，口号 *“Small-group ridge traverses and coastal crossings, eight walkers max”*）。

整站摒弃了传统旅游网站千篇一律的无人机风景轮播图与“提交手机号等客服回电”的黑盒询盘，把路线专业度、体能筛选与团期预订做成了访客能直接上手查验的测绘级交互工具：

1. **逐日海拔剖面滑尺（Day 01–08 SVG Elevation Profile Scrubber）**：放在首页首屏下方、`/expeditions/` 路线总览页，并在 `/book/` 预订页与报名表实时联动。访客可一键切换三条代表性穿越线（`High Alpine Hut Traverse · 2,840m`、`Fjord Headland Trail · 1,120m`、`Volcanic Plateau Crossing · 1,960m`），在 SVG 山脊剖面图上直接点击或拖动 `Day 01` 至 `Day 08`，实时查看当日里程（`km`）、累计爬升与下降（如 `+940m / -620m`）、夜宿高山木屋与海拔、地表路况和领队手记。
2. **出发季节与背负克重校准器（Season & Pack-Weight Calibrator）**：切换 `June Snowline`（六月雪线）、`August Dry Ridge`（八月干脊）或 `October Larch`（十月金松），自动重算必带装备基础克重（如 `6.8 kg base weight`）、四类装备克重占比条、当季强制增补装备（如冰爪、保暖层）以及 2027 团期实时余位（如 `3 of 8 berths open`），点击预订按钮即可把选好的路线、季节与天数自动带入 `/book/` 报名问卷。

全站页面齐全：首页（`/`）、支持按地形筛选的 6 条多日探险路线目录与详情页（`/expeditions/` 与 `/expeditions/[slug]/`）、12 个 2027 排期团期与余位看板（`/calendar/`）、4 位持证高山与海岸领队名录（`/guides/`）、野外手记专栏与 RSS 源（`/field-notes/`、`/field-notes/[slug]/`、`/field-notes/rss.xml`）、定金收款与队员体能经历问卷页（`/book/`）、关于我们（`/about/`）、大本营联系页（`/contact/`）、隐私政策（`/privacy/`）、探险条款与恶劣天气改线及强制救援保险规定（`/terms/`）、定金冷静期与退改日程表（`/refund/`）以及 404 页。所有等高线图、海拔横截面图、罗盘方位角盘与背包克重条均为本地内联生成式 SVG（`TopoMapSvg.astro`），零外部 CDN 字体、脚本或图库照片。

## 适合拿来赚什么钱

- **收散客团位定金（Open Berth Deposit）与包团定制费（Private Group Charter）**：`/book/` 与每条路线详情页的收款按钮（`BuyButton.astro`）直接读取 `src/site.config.ts` 里的 `payments.links`（粘上你在收款平台生成的在线结账链接）；填上链接就能直接收团位定金、4–8 人独立包团定金或一对一行前装备评估费；留空时自动平滑退回到页面下方的队员经历问卷表单，绝不出现死链。
- **靠结构化体能与经历问卷筛出高质量客户**：`/book/` 内置完整的队员户外经历登记表（近期多日重装/骑行经历、人数、偏好路线与团期），配置 `formEndpoint` 即可 POST 到任意表单后端，留空时自动组装排版整齐的邮件草稿调用访客邮箱发送。
- **野外手记专栏获取长尾搜索流量与广告收益**：`/field-notes/` 下的高山木屋礼仪、三层穿衣法、白毛风指北针导航与无痕山林路餐文章自带结构化数据与 RSS；在 `src/site.config.ts` 填入 `ads.adsenseClient` 后，文章末尾自动启用谷歌广告位并生成 `/ads.txt`（留空则全站零广告脚本）。

## 本地看效果

电脑安装 Node.js 22.23.4 或更新版本后，在本目录执行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:4321`）即可实时预览。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：机构名称、一句话口号、简介、正式域名（`url`）、主邮箱与分部门邮箱（`emails`）、法定公司主体与大本营地址（`company`）、当季团期概览（`seasonLedger`）、顶部通告栏（`announcement`）、主导航、页脚、在线收款链接（`payments.links`）、表单接收地址（`formEndpoint`）、联盟外链域名（`affiliateHosts`）及可选广告 ID（`ads`）全部集中在此。**第一步先改这个文件。** 当 `url` 仍为 `https://example.com` 时，全站自动输出 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开搜索引擎收录。
- `src/content/`：所有路线、团期、领队、文章与条款，一条内容对应一个文件或一条 JSON 记录：
  - `src/content/expeditions/*.md`：6 条多日路线详情（里程、最高海拔、累计爬升、人数上限、难度等级、团费、定金、克重拆解、逐日行程 `stages` 与正文说明）。
  - `src/content/departures.json`：12 个计划出发团期（关联路线、起止日期、剩余席位、带队领队、价格、状态 `Open` / `2 Berths Left` / `Waitlist` 与集合站点）。
  - `src/content/scrubber-routes.json`：驱动首页、路线页与预订页交互式海拔滑尺与三季背负克重校准器的数据文件。
  - `src/content/leaders.json`：领队名录（姓名、职务、常驻山域、罗盘方位角 `azimuthDeg`、带队季数、野外急救学时、资质证书、语种与简介）。
  - `src/content/field-notes/*.md`：野外手记专栏文章。
  - `src/content/tariffs.json`：`/book/` 页面的三档定金/包团/咨询方案（`id` 对应 `site.config.ts` 中 `payments.links` 的键名）。
  - `src/content/faq.json`：首页与预订页折叠常见问题（同步输出 `FAQPage` 结构化数据）。
  - `src/content/legal/*.md`：隐私政策（`privacy.md`）、探险与恶劣天气改线及强制救援保险条款（`terms.md`）、定金退改规则（`refund.md`），正文支持 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换。
- `public/favicon.svg`、`src/components/Mark.astro` 与 `scripts/make-og.mjs`：网站罗盘徽标与社交分享图生成器。修改 `site.config.ts` 的品牌名与口号后，运行 `npm run og` 即可用本地静态字体轮廓重新生成 `public/og.png`。
- `src/styles/global.css`：顶部的 `@theme` 定义了测绘羊皮纸色、等高线米灰、高山松绿与路标陶土红等配色及三种本地字体，设计规范详见 `DESIGN.md`。

## 怎么加一条内容

复制对应目录下现有文件，修改文件名（英文小写加连字符，即网址 slug）与字段即可：

- 新增路线：在 `src/content/expeditions/` 新建 `你的路线名.md` → 自动生成 `/expeditions/你的路线名/`，`motif` 可选 `alpine-pass`、`fjord-crest`、`granite-cirque`、`coastal-headland`、`timber-valley`、`basalt-mesa` 六种等高线地形图之一。
- 新增团期：在 `src/content/departures.json` 追加一条团期对象，`expedition` 填路线文件名，`leader` 填 `leaders.json` 中的领队 `id`。
- 新增手记文章：在 `src/content/field-notes/` 新建 `文章名.md` → 自动生成 `/field-notes/文章名/` 并加入 `/field-notes/rss.xml`。

任何字段缺失或类型不符，`npm run build` 都会精确指出文件名与字段名。

## 上线前必换

**重要提醒：** 模板中的 **Ridgeline**（`Ridgeline Field Expeditions Ltd.`）以及所有山脉峡湾路线名称、坐标、海拔数据、团期余位、领队资质履历、报价金额和法律条款，100% 是为演示编造的虚构示例。正式上线前必须逐项替换为你自己的真实业务信息，严禁将虚构路线、假领队资质或未经核实的保险与退改承诺原样发布上线：

- **品牌主体、大本营地址与规模数字**：
  - `src/site.config.ts` 中的 `name`（`Ridgeline`）、`company`（`Ridgeline Field Expeditions Ltd.`、`Valserine Station` 与 `Skjold Harbour` 虚构地址、成立年份 `2018`、`groupCap: 8`）、`seasonLedger` 和顶部 `announcement` 团期公告。
  - `src/pages/index.astro` 首屏下方的四格数据条（`8 Walkers` 上限、`6 Original Lines`、`5.9 – 8.8 kg` 背负、`\$0 Surcharge` 单人免房差）以及 `src/pages/about.astro` 中的成立年份、4 位全职领队、62% 当地社区留存比例等介绍。
- **六条虚构多日探险路线与交互式滑尺数据**：
  - `src/content/expeditions/` 下的 6 条虚构路线（`Valserine High Traverse`、`Skjold Fjord Sea-to-Crest`、`Cairngate Granite Circuit`、`Lichen Coast Path`、`Solberg Hut-to-Hut`、`Basalt Mesa Winter Crossing`），包括虚构木屋名称、海拔里程、团费（`$2,640` – `$3,780`）与包含项。
  - `src/content/scrubber-routes.json` 里驱动交互式海拔滑尺的三条 8 日路线、每日爬升下降与三季装备克重预算。
- **2027 排期团期、余位与收费方案**：
  - `src/content/departures.json` 里的 12 条 2027 虚构团期（`DEP-2701` 至 `DEP-2712`）、集合车站码头名称与剩余席位状态。
  - `src/content/tariffs.json` 里的三档金额（`$650` 团位定金、`$1,800` 私人包团定金、`$140` 一对一评估费）与承诺（如“21 天无理由全额退定金”“提前 60 天免费改期”）。
  - `src/site.config.ts` 中的 `payments.links`、`bookingUrl` 与 `formEndpoint` 默认留空，上线收款前填入你自己的真实收款链接与表单后端地址，并核对 `payments.currency` 与 `payments.symbol`。
- **四位虚构领队资质与野外手记文章**：
  - `src/content/leaders.json` 中的四位虚构领队（`Sören Lindqvist`、`Maren Solberg`、`Alastair Kerr`、`Céline Vauclair`）及其高山/航海证书名称和急救学时（`160–240 hrs`）。户外领队资质关乎生命安全与合规经营，必须只写你团队真实持有的有效证照。
  - `src/content/field-notes/*.md` 下的四篇英文手记文章及其中指向 `*.example.org` 的示例外链。
- **联系方式、外部主页与分享图**：
  - `src/site.config.ts` 里的 `email`、`emails`、`social`（当前均为 `example.com` / `*.example.org` 占位符）替换成你的真实邮箱与社交媒体主页。
  - 检查 `scripts/make-og.mjs` 中右侧示意面板的示例海拔与路线地名字样，改完后运行 `npm run og` 重新生成 `public/og.png`。
- **常见问题与探险法律条款**：
  - `src/content/faq.json` 中的 6 条问答（会同步写入 `FAQPage` 结构化数据）。
  - `src/content/legal/` 下的 `privacy.md`（赛后 30 天销毁医疗应急表）、`terms.md`（领队恶劣天气改线最终决定权、强制 `$100,000` 直升机山地搜救险与 `$250,000` 医疗转运险要求）及 `refund.md`（21 天冷静期及阶梯退费表）均为演示范本，上线前务必根据你所在国家/地区旅游法规、保险要求与真实合同重写。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（例如 `https://yourdomain.com`，末尾不带斜杠），再部署到 Cloudflare Workers 静态资源（根目录 `wrangler.jsonc` 已配好）：

1. 登录 Cloudflare：在本机终端运行 `npx wrangler login` 完成网页授权；若在无浏览器的远程服务器环境，前往 Cloudflare 后台 **Account API tokens** 页面点击 **Create Token**，选用 **Edit Cloudflare Workers** 模板生成令牌并复制 Account ID，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿把密钥写进仓库任何文件）。
2. 把 `wrangler.jsonc` 里的 `"name": "compass-site"` 改成你的英文小写站点名（单词间用连字符）。
3. 依次运行构建、成品自检与部署：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会自动核验全部生成页面的标题、描述长度、唯一 `<h1>`、站内链接可达性、外链新窗口属性、零外部资源加载及必备政策页，确认输出 `全部通过` 后再部署。

绑定正式域名：域名已在同一 Cloudflare 账号下时，可在 `wrangler.jsonc` 中添加 `"routes": [{ "pattern": "你的正式域名", "custom_domain": true }]` 后重新执行 `npm run deploy`，或在 Cloudflare 后台对应 Worker 的 **Settings → Domains & Routes** 中直接绑定 Custom Domain。

如果使用 AI 助手帮你改站和发布，直接让它阅读本目录的 `AGENTS.md` 照做即可。
