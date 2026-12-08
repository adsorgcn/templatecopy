# lumen：AI SaaS 产品官网模板（深色）

## 这是什么站

一套深色的 AI SaaS 产品官网，示例产品叫 Lampwright（虚构），是个“回答带出处”的 AI 问答工具。首页首屏是一个能玩的提问演示：访客打字或点示例问题，答案逐字流出，每写到一个引用编号，就有一束暖光从编号照到右边对应的原文段落上。整站的母题是“光”：每一屏的小标签是照度读数，越往下越亮，最后的行动按钮在“正午阳光”里。配套页面有价格（月付年付切换、套餐对比表）、更新日志、博客、集成、客户案例、帮助中心、登录注册、关于、联系、隐私、条款、退款政策和 404。示例文字全部是英文，面向海外用户。

## 适合拿来赚什么钱

卖订阅。价格页的每个按钮都读 `src/site.config.ts` 里的收款链接，粘上你在收款平台生成的结账链接就能收钱；链接留空时按钮会带着套餐名跳到注册页。博客和帮助中心负责吃搜索流量，客户案例和更新日志负责让人信任，`site.config.ts` 里填了广告账号后，博客文章里会自动出现广告位。

## 本地看效果

电脑上装好 Node.js 22.23.4 或更新，在这个文件夹里运行：

```
npm install
npm run dev
```

浏览器打开终端里显示的地址（一般是 http://localhost:4321）。改了文件，页面会自动刷新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、口号、描述、网址、邮箱、公司名和地址、社交账号、导航、页脚、收款链接、广告账号、表单地址，全在这一个文件里。先改这个。网址还是 `https://example.com` 时，整站不让搜索引擎收录，换成你的真域名后自动放开。
- `src/content/`：所有内容。价格在 `plans/`，套餐对比在 `compare.json`，常见问题在 `faq.json`，首页功能卡片在 `features.json`，首屏演示的问题和答案在 `demo/`，客户 logo 名字在 `logos.json`，隐私、条款、退款在 `legal/`。
- `public/favicon.svg` 换成你的图标；改完站名和口号后运行 `npm run og`，重新生成分享图 `public/og.png`。
- `src/components/Mark.astro` 是左上角的 logo 图形，想换 logo 改这里。
- 颜色和字体在 `src/styles/global.css` 最上面的 `@theme` 里，设计说明见 `DESIGN.md`。

页面文件（`src/pages/`）和组件（`src/components/`）一般不用动。

## 怎么加一条内容

复制同一个文件夹里现有的一个文件，改文件名和里面的文字就行，文件名就是网址：

- 博客：`src/content/blog/新文章.md` → `/blog/新文章/`，`author` 填 `src/content/team/` 里的文件名，`cover` 选 aperture、slit、sweep、horizon、lattice、lens 之一（自动画封面）。
- 更新日志：`src/content/changelog/`；集成：`src/content/integrations/`；客户案例：`src/content/customers/`；帮助文章：`src/content/help/`。
- 首屏演示加一个问题：在 `src/content/demo/` 加一个 json，答案里写 `[1]` `[2]` 表示引用第几个来源。
- 正文里可以写 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`，构建时自动换成配置里的值。

字段写错了，`npm run build` 会直接报出是哪个文件哪个字段。

## 上线前必换

下面这些全是为了演示编出来的，Lampwright 这家公司、它的客户、员工和数字都不存在。上线前逐条换成你自己的真实情况，没有对应的就删掉，别让访客把假数字当真：

- 用户数和规模：`src/pages/index.astro` 信任条标题 “900+ teams”；`src/pages/about.astro` 时间线里的 “900 teams asking every day”、“38 people across Portland, Lisbon and Toronto”，时间线年份由 `src/site.config.ts` 的 `company.founded` 推出。
- 认证和安全说法：`src/pages/index.astro` 首屏亮点条的 “SOC 2 Type II” 和 “Never trains on your data”；`src/content/help/permissions-and-access.md` 里的加密和数据存放说法；`src/content/plans/lighthouse.json` 和 `src/content/compare.json` 里的数据驻留、审计日志等功能项。没拿到的认证、没有的能力一律删。
- 客户 logo：`src/content/logos.json` 的八家公司全是虚构的，换成同意你展示的真实客户，或者把整条信任条删掉。
- 客户证言和案例数据：`src/content/customers/` 三篇（公司、行业、人数、地区、引言人姓名和职位、引言、三个成绩数字、正文）。首页“客户”段、`/customers/` 和集成详情页的 “Used by” 都从这里读；`src/pages/customers/index.astro` 顶部那句 “Three organisations…” 按你的案例数改。
- 评价和评分：这套模板没有星级评分，`src/lib/schema.ts` 也没有输出 `aggregateRating` 或 `review` 结构化数据。以后自己加评分，只能用真实评价；拿不出真实评价就别加这两个字段，否则违反搜索引擎的结构化数据规定。
- 价格和收款链接：`src/content/plans/`（Candle 免费、Lamp 每人每月 $20 年付 $16、Lighthouse 面议，还有套餐名、功能和按钮文字 “Start 14-day trial”）、`src/content/compare.json` 对比表。价格会自动进首页、价格页、注册页和 `SoftwareApplication` 结构化数据。`src/site.config.ts` 里 `payments.links` 现在全是空的，按钮只会跳到注册页，填上你收款平台生成的真实结账链接才收得到钱；币种在同一处的 `currency` 和 `symbol`。
- 免费额度和试用承诺：“Free for up to 5 people / five people” 写在 `src/pages/index.astro`、`src/components/CtaBand.astro`、`src/pages/signup.astro`、`src/pages/pricing.astro` 和 `src/content/plans/candle.json`；`src/pages/pricing.astro` 还有 “cancel whenever you like”。
- 常见问题里的承诺：`src/content/faq.json`（14 天试用、非营利和学校五折、30 天全额退款、设置要多久等），这些会同时输出成 FAQPage 结构化数据。
- 团队和作者：`src/content/team/` 五个人（姓名、职位、简介）全是虚构的，关于页和博客署名都读这里；`src/content/blog/` 四篇文章的署名（`author`）和文中数据，比如 `teaching-it-to-say-i-dont-know.md` 里的准确率表格。
- 播客和讲师：这套模板没有，不用管。
- 产品示例：首屏演示 `src/content/demo/*.json`（问题、回答和来源文档）、功能卡片 `src/content/features.json` 和工作流程示例读数（写在 `src/pages/index.astro`，如 “412,906 passages”）、十个集成 `src/content/integrations/`（工具名都是编的，`webhooks-api.md` 里还有 “10,000 API calls a month” 额度）、更新日志 `src/content/changelog/`（版本号、日期、内部测试数据如 97.8%）、帮助中心 `src/content/help/`（同步频率、席位规则）。分享图底行小字 “EVERY ANSWER, TRACED TO ITS SOURCE” 写在 `scripts/make-og.mjs`，改完运行 `npm run og`。
- 公司信息和服务承诺：`src/site.config.ts` 的 `company`（公司全称、地址、成立年份）、`emails`、`social`（现在是 example.org 占位）、`announcement` 顶部通告、页脚 Status 链接；`src/pages/contact.astro` 的 “We usually reply within one business day”，`src/content/plans/lamp.json` 的 “Support within one business day”。
- 法律条款：`src/content/legal/` 隐私、条款、退款里的保留天数、退款期限、通知期限和适用法律（美国俄勒冈州）都是示例，按你公司所在地和实际做法改，最好请懂行的人看一遍。

## 怎么上线

先在 `src/site.config.ts` 里把 `url` 改成你的正式域名，再按下面三步发到 Cloudflare。Cloudflare 官方现在推荐用 Workers 发静态站，配置文件 `wrangler.jsonc` 已经放好。

1. 登录 Cloudflare：在自己电脑上直接运行 `npx wrangler login`，浏览器里点允许即可。在服务器上没有浏览器，就在 Cloudflare 后台 **Account API tokens** 页面点 **Create Token**，在 **Custom** 下拉里选 **Edit Cloudflare Workers** 建一个令牌，再复制账号 ID，把两样设成环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（只设在终端里，不要写进任何文件）。
2. 把 `wrangler.jsonc` 里的 `name` 改成你的站名，英文小写，单词之间用连字符。
3. 依次运行：

```bash
npm run build
npm run check:site
npm run deploy
```

`check:site` 会逐页检查标题、描述、链接、外部资源和必备页面，全部通过再发布。发布成功会给一个 `workers.dev` 网址。

绑自己的域名：域名已经在同一个 Cloudflare 账号里时，在 `wrangler.jsonc` 里加上 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]`，再运行一次 `npm run deploy`；也可以在后台这个 Worker 的 Settings 里添加 Custom Domain。

想让自己的 AI 来改站和上线，把 `AGENTS.md` 交给它，里面写了完整步骤和不能碰的地方。

首页文案：大标题、副标题、亮点条、信任条标题、各段标题和说明、工作流程四步都直接写在 `src/pages/index.astro` 里（没有单独的内容文件，改这些就改这个页面文件）；功能卡片在 `src/content/features.json`，演示问答在 `src/content/demo/`，常见问题在 `src/content/faq.json`，客户证言取自 `src/content/customers/`，底部行动区在 `src/components/CtaBand.astro`，顶部通告在 `src/site.config.ts`。
