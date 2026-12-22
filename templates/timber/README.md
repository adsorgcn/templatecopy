# timber：住宅改造施工、全屋木作定制、阳光房扩建与庭院石作模板

## 这是什么站

一套温润手作画册与木工施工立面图风格（Joiner’s Millwork Sheet & Tactile Craft Monograph）的定制装修施工、建筑级木作工坊、木结构扩建与庭院景观承包商官网。示例品牌叫 **Joinery & Stone**（虚构，设在英国格洛斯特郡 Stroudwater 旧锯木厂的 11 人建筑木作、石灰抹灰与干砌石庭院工坊，口号 *“Kitchens, extensions and courtyards built to architectural drawings”*）。

整站摒弃了装修行业常见的浮夸效果图轮播与弹窗留资，把高客单价业主和合作建筑师最关心的“手艺细节、工期确定性与预算透明度”做成了两件可直接操作的交互工具：

1. **装修改造范围、面积与材质档位预算器（Interactive Renovation Estimator）**：放在首页（`/#estimator`）和独立报价页（`/estimator/`）。访客选择工程类型（定制厨房与冷储藏室、胶合橡木玻璃扩建、整层书房衣帽间木作、石灰岩与红雪松庭院），在 `8–120 m²` 之间拖动面积滑块（同步换算平方英尺），再点选三档真实木纹与石材色板（波罗的海桦木配清水混凝土、径切白橡木配鲕粒石灰岩、烟熏胡桃木配拉丝黄铜），页面会即时拆算出 **木作与主材费**、**现场施工与水电暖（MEP）费**、**车间预制周数 + 现场安装周数** 以及固定价勘测费，并一键把配置带进 `/contact/` 询盘表自动生成结构化需求单。
2. **拆旧毛坯基层 vs 完工木作立面对比滑块（Before / After Elevation Scrubber）**：放在首页首屏、报价页与全部 6 套完工案例详情页顶部。拖动 `0%–100%` 滑块（或切换 `0% Strip-Out Shell` / `50% Split` / `100% Completed Oak & Stone`），即可将完工后的榫卯橡木橱柜与木结构剖面剥开，对照改造前的潮湿石墙、地面高差与钢梁加固细节，三项实测含水率与接缝公差指标随滑块实时联动。

全站页面完整：首页（`/`）、可按工程类别筛选的 6 套完工项目集（`/projects/` 与 `/projects/[slug]/`）、8 块编号木材/石材/石灰灰泥/黄铜五金样板页（`/craft/`）、五阶段施工合同与验收节点页（`/process/`）、交互预算器与付费上门激光勘测套餐页（`/estimator/`）、工坊技术手记专栏（`/journal/`、文章页与 `/journal/rss.xml`）、关于工坊与匠人名录（`/about/`）、自动预填参数的勘测预约与图纸投递页（`/contact/`）、隐私政策（`/privacy/`）、合同与质保条款（`/terms/`）、勘测与定金退款政策（`/refund/`）以及 404 页。所有建筑平立剖面图、材质纹理色板和匠人工具纹章均为本地内联生成式矢量图（SVG），零第三方字体、脚本或图库请求。

## 适合拿来赚什么钱

- **承接高客单价定制装修、全屋实木橱柜、木结构扩建与庭院景观工程**：用按平方米与材质档位联动的透明预算区间提前筛掉预算错配的无效比价，吸引认可工艺且拿着建筑图纸或明确面积预算的高意向业主与合作建筑师。
- **在线售卖“付费上门激光实测与可行性方案包”“建筑师图纸深化审核”与“实体木材石材小样木盒”**：`/estimator/#survey-package` 的三个前置付费服务包通过 `BuyButton.astro` 直接读取 `src/site.config.ts` 里的 `payments.links`（可填入 Stripe、LemonSqueezy、Square 等收款链接）；填上链接即可在线收勘测费或样板盒费用（签约施工可 100% 抵扣工程款），留空时自动优雅退回到 `/contact/?package=...` 预约表单。
- **施工工艺专栏获取长尾搜索流量与广告收益**：`/journal/` 收录木材窑干含水率、古建石灰砂浆透气性、厨房动线尺寸、庭院排水坡度等硬核长文，自动生成 RSS 与 `TechArticle` 结构化数据；在 `src/site.config.ts` 填上 `ads.adsenseClient` 后，文末自动开启谷歌广告位并生成 `/ads.txt`（留空则全站零广告代码）。

## 本地看效果

电脑安装 Node.js 22.23.4 或更新版本后，在本目录运行：

```bash
npm install
npm run dev
```

浏览器访问终端提示的本地地址（默认 `http://localhost:4321`），修改配置或内容文件即可实时预览。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：工坊/公司名称、一句话口号、默认简介、正式域名、联系邮箱、电话、法定主体与厂房地址、服务覆盖区域（`company.regions`）、当季剩余施工档期（`availability`）、顶部档期公告条、导航、页脚、在线收款链接（`payments.links`）、日历预约链接（`bookingUrl`）、表单提交接口（`formEndpoint`）、广告 ID（`ads`）全集中在此处。**第一步先改这个文件。** 当 `url` 仍为 `https://example.com` 时，整站自动输出 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。
- `src/content/`：所有业务数据与文章，一条内容一个文件：
  - `src/content/projects/*.md`：6 套完工住宅与庭院案例（含面积 `m²`、车间与现场周数、木材树种、石材产地、分项工程量清单、拆旧前后三项对比指标、业主评价与正文）。首页首屏默认展示排序第 1 的项目。
  - `src/content/materials.json`：`/craft/` 与首页展示的 8 块编号样板（`SW-01` 至 `SW-08`），包含产地、含水率/密度、表面涂装与日常养护说明。
  - `src/content/scopes.json` 与 `src/content/tiers.json`：驱动首页与 `/estimator/` 预算器的 4 类工程单价公式、工期系数与 3 档材质倍率。
  - `src/content/packages/*.json`：`/estimator/#survey-package` 的三项前置付费勘测/审图/样板盒套餐（`id` 对应 `site.config.ts` 里 `payments.links` 的键名）。
  - `src/content/stages.json`：`/process/` 与首页展示的五阶段施工合同里程碑与付款比例；`src/content/faq.json`：各页面的折叠问答（自动生成 `FAQPage` 结构化数据）。
  - `src/content/journal/*.md`：4 篇工坊工艺手记；`src/content/team/*.json`：匠人与工程主管名录。
  - `src/content/legal/*.md`：隐私、合同条款与退款政策（支持 `{{site.name}}`、`{{site.email}}`、`{{site.phone}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换）。
- `public/favicon.svg`、`src/components/Mark.astro` 与 `scripts/make-og.mjs`：榫卯徽标与社交分享图。修改 `site.config.ts` 的名称或口号后运行 `npm run og`，会自动使用本地字体轮廓重新生成 `public/og.png`。
- `src/styles/global.css`：顶部 `@theme` 集中管理石灰岩纸底色（`#F6F3EE`）、原橡木色（`#EAE3D6`）、森林苔藓绿（`#244A36`）、赤陶灰泥色（`#9E4224`）及三套本地可变字体，详见 `DESIGN.md`。

## 怎么加一条内容

复制对应目录下的现有文件，修改文件名（即网址 slug）与字段即可：

- 新增完工案例：`src/content/projects/你的项目名.md` → `/projects/你的项目名/`，`drawingVariant` 可选 `kitchen-elevation`、`timber-extension`、`joinery-detail`、`courtyard-plan`、`wardrobe-wall`、`utility-bootroom` 六种建筑施工矢量图之一。
- 新增工艺手记：`src/content/journal/新文章.md` → `/journal/新文章/`，`author` 填写 `src/content/team/` 下对应的成员文件名。
- 新增或调整材质色板：编辑 `src/content/materials.json`，`pattern` 支持 `quartersawn-oak`、`smoked-walnut`、`english-ash`、`charred-larch`、`oolitic-limestone`、`pennant-stone`、`lime-plaster`、`cast-brass` 八种矢量肌理。

若字段缺失或类型不符，`npm run build` 会直接指出具体文件和字段名。

## 上线前必换

**重要提醒：** 模板中的 **Joinery & Stone** 工坊以及全部 6 处住宅案例、合作建筑事务所名称、业主姓名与评价、匠人履历、单价公式、电话与厂房地址，100% 是用于演示的纯虚构英文示例。正式上线前必须逐项替换为你自己的真实业务资料，尚未具备的数据请删减或如实改写，严禁将虚构工程案例与虚构客户证言直接发布上线：

- **工坊主体、厂房规模与覆盖区域**：
  - `src/site.config.ts` 里的 `name`、`company`（虚构法定名 `Joinery & Stone Workshop Ltd.`、虚构厂房地址 `Unit 4, Millrace Timber Yard, Ashcombe Lane, Stroudwater GL5 9QX`、成立年份 `2017`、`benchJoiners: 11`、`warrantyYears: 10`、服务区域 `regions`）、英国影视保留虚构电话 `+44 1632 960418`、`availability`（`Autumn 2027` 剩余 2 个档期）及顶部 `announcement`。
  - `src/pages/index.astro` 首屏与下方四格工艺参数（`8.5% ±0.5` 窑干含水率、`±0.5 mm` 榫卯公差、`Sd < 0.08 m` 石灰透气性、`10 Years` 质保）。
  - `src/pages/about.astro` 正文中的 `620 m²` 厂房面积、`18 m³` 养生木料库存、每季最多并行 4 个工地等描述。
- **六套虚构完工住宅案例、合作建筑师与业主证言**：
  - `src/content/projects/` 下的 6 篇案例（`Stroudwater Mill House`、`Ashcombe Coach House`、`Lansdown Crescent Townhouse`、`Windrush Old Rectory`、`Severn Ferry Cottage`、`Kemble Threshing Barn`），包括虚构合作建筑师（`Alder & Vance Architects`、`Cairn & Rooke Studio`、`Bramley Conservation Practice`）、实测前后指标（含水率 `22.4% → 9.1%`、`U = 0.14 W/m²K`、混响 `2.4s → 0.7s` 等）以及六组虚构业主姓名与评价（`Harriet & Julian Fenwick`、`Marcus & Elena Thorne`、`Eleanor & Dr. Simon Albrecht`、`Philippa & Arthur Vance-Morley`、`Tamsin & Rory Halstead`、`Nathaniel & Claire Oakhurst`）。必须全部替换为你获得业主授权的真实完工项目与真实评价。
- **材质色板产地、预算器单价与付费勘测套餐**：
  - `src/content/materials.json` 中的 8 块样板产地（含演示采石场 `Wychwood Pale Oolitic Limestone` 等）、含水率承诺与养护说明，请按你实际采购的木材、石材、涂料与五金规格改写。
  - `src/content/scopes.json` 与 `src/content/tiers.json` 中的每平方米木作费、现场水电施工费、起步费与工期周数公式，以及 `src/content/packages/*.json` 三项前置服务价格（`£950` 上门实测、`£480` 图纸审核、`£95` 样板木盒，这些金额会同步写入 `Service` 结构化数据）。
  - `src/site.config.ts` 中的 `payments.currency`、`payments.symbol`（当前为 `GBP` / `£`）与 `payments.links`（上线收款前填入你的真实收款链接）。
- **五阶段施工合同比例与常见问题承诺**：
  - `src/content/stages.json` 与 `src/pages/process.astro` 中的付款节点（`£950` 勘测费 90 天内 100% 抵扣、`25%` 图纸备料定金、`30%` 车间预装款、`40%` 现场进度款、`5%` 尾款及第 12 个月免费上门调校）和 `src/content/faq.json` 中的 8 条合同/工期承诺，务必与你的真实施工合同一致。
- **五位虚构匠人与四篇技术手记**：
  - `src/content/team/*.json` 中的五位虚构成员（`Gideon Hartley`、`Clara Pendleton`、`Rowan Aldred`、`Maeve Stanhope`、`Ellis Thornhill`）换成你的真实团队或主理人介绍。
  - `src/content/journal/*.md` 四篇英文工艺手记与署名，替换为你自己的工坊文章。
- **外部链接、分享图与法律退款条款**：
  - `src/site.config.ts` 里的 `email`、`emails` 和 `social`（当前为 `*.example.org` 演示链接）换成你的真实邮箱与社交主页。
  - `scripts/make-og.mjs` 底部的 `STROUDWATER TIMBER YARD`、`6 – 14 Weeks` 等字样改完后运行 `npm run og` 更新 `public/og.png`。
  - `src/content/legal/` 下的 `privacy.md`、`terms.md`（10 年结构质保、英格兰与威尔士适用法律）与 `refund.md`（48 小时前全额退勘测费、样板盒 14 天退换等）均为演示文本，上线前请按你所在国家/地区法规与真实合同修订。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（如 `https://yourdomain.com`，末尾不带斜杠），然后发布到 Cloudflare Workers 静态资源（`wrangler.jsonc` 已配好）：

1. 登录或配置凭证：在本机终端运行 `npx wrangler login`；若在远程无浏览器环境，前往 Cloudflare 后台 **Account API tokens** 页面点击 **Create Token**，选用 **Edit Cloudflare Workers** 模板创建令牌并复制 Account ID，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（严禁把密钥写进代码文件）。
2. 打开 `wrangler.jsonc`，把 `"name": "timber-site"` 改成你的英文小写站点名（单词用连字符连接）。
3. 依次执行构建、成品自检与部署：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会逐页校验标题、meta 描述长度、唯一 `<h1>`、站内链接有效性、外链新窗口属性、零第三方资源加载以及必备政策页面，输出 `全部通过` 后即可放心发布。

绑定正式域名：域名在同一 Cloudflare 账号下时，可在 `wrangler.jsonc` 中添加 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后再执行 `npm run deploy`，或在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中绑定 Custom Domain。

若使用 AI 助手协助改站和上线，让它直接阅读本目录的 `AGENTS.md` 即可。
