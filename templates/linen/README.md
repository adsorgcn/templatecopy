# Linen · 诊所、康养门店、律所顾问与本地预约门店模板

## 这是什么站

一套面向**物理治疗与康复诊所、牙科与专科门诊、心理咨询室、康养工作室、律所/财税顾问事务所及本地一对一预约门店**的静态网站模板。示例品牌是虚构的北欧自然光理疗馆 **Birchroom**（口号 *"An unhurried hour for backs, shoulders and knees"*）。

页面齐全：首页（日光分栏首屏、交互式身体部位分诊与自付费用估算器、6 项诊疗卡片拼贴、4 步首诊流程、团队预览、交互式「首诊携带清单」、常见问题）、诊疗项目列表与详情页（`/treatments/`）、执业团队列表与个人主页（`/team/`）、收费表与套票预约页（`/book/`）、可按部位筛选的居家康复指南与 RSS 订阅（`/guides/`、`/guides/rss.xml`）、关于与四间诊室插画导览（`/about/`）、营业时间与街区手绘地图联系页（`/contact/`）、隐私政策（`/privacy/`）、服务条款与免责声明（`/terms/`）、退改与套票退款政策（`/refund/`）以及 `404` 页面。

全站零外部字体、零图库照片，所有解剖运动示意、人物植物纹章、诊室透视图和街区导览地图均为本地细线矢量 SVG。

## 适合拿来赚什么钱

- **单次预约转化**：通过首屏与预约页的「部位分诊 + 医保/商保报销后自付金额估算」，打消访客对费用和首诊流程的顾虑，直接引导至你的在线预约系统（`site.bookingUrl`）或内置预约申请表单（`site.formEndpoint` / 邮件回退）。
- **多次疗程卡与礼品卡直售**：`/book/` 内置 5 次卡、10 次卡与单次礼遇卡（`src/content/packages/*.json`），在 `src/site.config.ts` 的 `payments.links` 填入 Stripe Payment Link 或收款链接即可显示在线购买按钮；未填时自动隐藏直接收款按钮并引导至前台预约登记。
- **本地搜索（Local SEO）与可选内容变现**：`/guides/` 居家指南自带结构化数据与部位筛选，适合承接长尾健康/专业科普搜索流量；在 `src/site.config.ts` 填入 `ads.adsenseClient` 后自动开启文末广告位并生成 `/ads.txt`（不填则全站不输出任何广告代码）。

## 本地看效果

需要 Node `22.23.4` 或更新版本。在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:4321` 查看效果。生成正式静态文件与成品自检：

```bash
npm run og
npm run build
npm run check:site
```

构建结果输出在 `dist/` 目录。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：门店名称、公司全称、口号、正式域名（`url`）、邮箱、电话、地址、每周营业时间、免费改期时限（`cancellationHours`）、外部预约系统链接（`bookingUrl`）、表单接口（`formEndpoint`）、次卡收款链接（`payments.links`）与可选 AdSense ID。**注意：`url` 还是 `https://example.com` 时全站自动 `noindex` 且 `robots.txt` 禁止抓取，改成正式域名后自动放开收录。**
- `src/content/triage.json`：首页与预约页「身体部位/需求分诊 + 报销档位自付估算器」的部位热点、3 条首诊流程清单及报销比例档位（如律所或咨询室可改成「合同审查 / 劳动争议 / 知识产权」与对应顾问档位）。
- `src/content/treatments/*.md`：服务/诊疗项目，一个项目一个 `.md` 文件（含时长、首诊费、复诊费、负责专家、3 步首诊安排与详细介绍）。
- `src/content/team/*.md`：执业医师/顾问简介，一人一个 `.md` 文件（含职称、执业编号、擅长领域、语言、诊室与教育背景）。
- `src/content/packages/*.json`：多次疗程套票与礼品卡。
- `src/content/guides/*.md`：科普与居家护理指南文章。
- `src/content/faq.json`：患者/客户常见问题（通过 `on: ["home", "book"]` 控制显示在首页或预约页）。
- `src/content/legal/*.md`：`privacy.md`、`terms.md`、`refund.md` 三份政策页，正文支持 `{{site.name}}`、`{{company.legalName}}`、`{{company.address}}`、`{{site.email}}`、`{{site.cancellationHours}}` 自动替换。
- `src/styles/global.css`：顶部的 `@theme` 定义亚麻白、燕麦色、桦木色、深李子紫与赤陶玫瑰红品牌配色及字体。
- `public/favicon.svg` 与 `public/og.png`：改完店名和口号后运行 `npm run og`，会自动用本地 Lora 与 Figtree 字体轮廓重绘 `public/og.png`。

## 怎么加一条内容

例如新增一项诊疗服务，在 `src/content/treatments/` 下新建 `tmj-and-jaw-care.md`（文件名即网址 `/treatments/tmj-and-jaw-care/`）：

```md
---
title: Jaw & TMJ Decompression Hour
summary: Calm manual therapy and habit pacing for jaw clenching, temple headaches and morning TMJ stiffness.
duration: 60
fee: 145
followUpFee: 120
bodyArea: Neck & Desk
study: cervical-arc
lead: astrid-lindholm
focusAreas:
  - Night-time clenching & masseter tension
  - Clicking or guarded jaw opening
  - Upper cervical posture coordination
firstHourSteps:
  - Unhurried jaw, neck and breathing history plus comfortable opening measurement.
  - Gentle external and intra-oral manual release (always with explicit consent).
  - Three quiet daytime tongue-rest and neck decompression habits.
idealFor: Anyone waking with tired jaw muscles, dental splint wearers or afternoon temple tension.
order: 7
---

这里写该项目的详细介绍，支持标准 Markdown。
```

新增团队成员、科普指南或次卡同理：复制同目录下任意现有文件修改字段即可；若字段缺失或拼写不符，`npm run build` 会精确指出文件名与字段名。

## 怎么上线

先在 `src/site.config.ts` 把 `url` 改为你的正式 `https://` 域名，再按以下三步发布到 Cloudflare Workers 静态站点（`wrangler.jsonc` 已配好）：

1. 登录或配置环境变量：本机有浏览器可运行 `npx wrangler login`；服务器或无头环境请在 Cloudflare 后台 **Account API tokens** 使用 **Edit Cloudflare Workers** 模板创建令牌，并在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`（切勿写入代码仓库）。
2. 打开 `wrangler.jsonc`，将 `"name": "linen-site"` 改为你的站点英文短名（小写字母与连字符）。
3. 依次运行：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

绑定正式域名：域名已在同一 Cloudflare 账号下时，在 `wrangler.jsonc` 中添加 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 并重新 `npm run deploy`，或在 Cloudflare Worker 后台 **Settings -> Domains & Routes** 添加 Custom Domain。

如果想让你的 AI 助手代为改站并上线，直接把同目录的 `AGENTS.md` 交给它照做即可。

## 上线前必换

**重要提醒（尤其针对医疗诊所、康复理疗、牙科、心理与法律顾问行业）**：模板中的示例品牌 **Birchroom** 及所有执业人员、注册编号、学位院校、收费标准、报销比例和健康科普均为**纯虚构演示数据**。在医疗与专业服务领域，展示不实的执业资质或未经核准的医疗承诺可能违反当地卫生/行业监管规定。上线前请逐项核对并替换或删除：

- **门店名称、法人主体与备案/资质说明**：`src/site.config.ts` 中的 `Birchroom`、`Birchroom Practice Ltd.`、成立年份 `2021` 以及 `registrationNote`（执业与票据说明），必须替换为你真实注册的机构全称与合规资质表述。
- **地址、街区地图与联系方式**：`src/site.config.ts` 中的 `28 Linden Mews, Ground Floor, Northbridge, NB 04102`、`hello@example.com`、`bookings@example.com`、`billing@example.com`、电话 `+1 (555) 014-8290`、每周营业时间 `hours` 及三个示例社区外链 `*.example.org`；同时替换 `src/pages/contact.astro` 里虚构的 Linden Mews / Canal Walk / Tram 4 手绘街区地图与停车乘车说明。
- **四位虚构执业人员的姓名、资质缩写、注册号与院校**：`src/content/team/*.md` 中的 Astrid Lindholm、Soren Halvorsen、Marta Solberg、Niklas Vestergaard，以及他们的虚构执业注册号（`Reg. No. NB-PT-4108` 等）、虚构毕业院校（Northbridge College、Fjordland University 等）、从业年限与个人履历，**必须全部换成你机构真实在职人员的合法执业信息**。
- **诊疗项目、时长与收费表**：`src/content/treatments/*.md` 中的 6 项服务名称、首诊价（`$115–$150`）、复诊价（`$105–$120`）、时长与诊疗承诺（如“60 分钟全程一对一”“使用手持测力计”等），必须与你门店实际提供的服务及物价公示一致。
- **分诊卡片与医保/商保自付估算器**：`src/content/triage.json` 中的 6 个部位推荐逻辑与 3 档虚构报销比例（`Standard Employer Plan 70%`、`Extended Health Tier 85%`），请按你所在国家/地区真实的收费与报销规则改写；若不涉及保险报销，可改为会员档位或直接简化为标准价目说明。
- **疗程次卡、礼品卡与收款链接**：`src/content/packages/*.json` 中的 5 次卡（`$535`）、10 次卡（`$1,020`）、礼品卡（`$140`）及有效期、家庭共享、按比例退费承诺；以及 `src/site.config.ts` 中的 `payments.links` 和 `bookingUrl`。
- **关于页与无障碍承诺**：`src/pages/about.astro` 中写死的“2021 年由亚麻布坊改建”“4 间无台阶一楼诊室”“92 cm 门宽”“12 米木地板步态道”“无香洗护与无荧光灯”等具体场地描述，务必改成你真实门店的环境条件，切勿保留门店实际上不具备的无障碍设施说明。
- **居家康复指南与联盟链接**：`src/content/guides/*.md` 中的 5 篇运动康复文章、`src/site.config.ts` 的 `affiliateHosts`（`gear.example.org`）及肩部指南中的示例弹力带外链，必须换成经你团队专业审核的真实原创内容。
- **医疗/专业免责声明与三份法律政策**：`src/content/legal/privacy.md`、`terms.md`、`refund.md` 以及指南页底部的教育免责声明仅为模板示例文本，不构成法律或医疗合规意见。上线前请结合你所在司法管辖区的医疗卫生法规、患者隐私法规（如个人信息保护法 / HIPAA / GDPR 等）及真实退改规则修订。
- **图标与社交分享图**：替换 `public/favicon.svg` 与 `src/components/Mark.astro` 中的品牌图形，并重新运行 `npm run og` 生成你自己的 `public/og.png`。
