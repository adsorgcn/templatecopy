# Radar — AI 工具导航目录站模板

## 这是什么站

一个面向海外读者的 AI 工具导航目录站（示例品牌叫 Sweepline，全部内容虚构）。首页是一块“雷达屏”：每个工具是屏上一个光点，方位代表分类，离圆心远近代表价格（免费在中心，付费在外圈），光点大小代表评分。目录页可以即时搜索、按分类/价格/标签筛选，按 `/` 键直接跳到搜索框，点雷达上的扇区也能筛选。另有工具详情、分类页、Best X for Y 榜单、博客、提交工具、广告售卖、Newsletter 和全套法律页。

## 适合拿来赚什么钱

四条收入线都已经做好位置：工具详情和榜单里的“访问”按钮可以走联盟链接（佣金）；“提交工具”页卖快速评测（付费收录）；“广告”页卖置顶推荐、Newsletter 广告位和榜单合作位（置顶的工具在目录里自动排第一并标 Sponsored）；填上广告联盟的发布商 ID 后全站广告位自动出现。收款按钮都读配置里的收款链接，用哪家收款平台你自己定。

## 本地看效果

需要 Node 22.23.4 或更新。在本目录运行 `npm install`，再运行 `npm run dev`，浏览器打开终端里显示的地址（一般是 http://localhost:4321）。改完内容保存，页面会自动刷新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、口号、网址、邮箱、导航、页脚、社交账号、表单地址、广告 ID、收款链接、广告报价，全在这一个文件里。
- `src/content/`：工具、分类、榜单、文章、编辑、法律页的正文，全是 Markdown，把示例换成你的。
- `src/styles/global.css` 顶部：三种颜色（纸色、墨色、荧光绿），改这里全站跟着变。
- `public/favicon.svg` 换图标；`scripts/make-og.mjs` 里改站名和口号后运行 `npm run og` 重新生成分享图 `public/og.png`。
- 网址还是 `https://example.com` 时全站自动不让搜索引擎收录，换成你的真域名后自动放开。

## 怎么加一条内容

加一个工具：在 `src/content/tools/` 里复制一个现有的 `.md` 文件，改文件名（就是网址）和里面的字段，保存即可；字段说明写在 `src/content.config.ts`，填错了构建时会直接提示哪一项不对。评分不用自己算，填四个 1–10 的分数，总分按公式自动算。有联盟链接就填 `affiliate`，付费置顶就把 `sponsored` 改成 `true`。加榜单、文章、分类也是同样做法，分别放在 `lists/`、`posts/`、`categories/`（分类的 `order` 0–7 决定它在雷达上的方位）。

## 上线前必换

示例品牌 Sweepline 和下面列的东西全是编的，只为让页面看着完整。上线前逐条换成你自己的真实情况，没有的就删掉。虚构的评测、评分和读者数字留在正式站上，对访客是误导，也可能违反广告、联盟推广披露和消费者保护的规定。

1. 品牌和账号：`src/site.config.ts` 里的站名、口号、描述（里面写了“每个工具由编辑用满三十天”）、Newsletter 名 `The Sunday Sweep`、邮箱 `desk@example.com`、`since: 2024`（关于页的 “Since 2024”、页脚版权年份和关于页结构化数据里的创办年份都来自它）、三个社交账号（`social.example.net` 等假地址）；`public/favicon.svg` 是示例图标。
2. 读者数字：`src/site.config.ts` 的 `advertise.stats`，月读者 48,000、Newsletter 订阅 11,400、61% 的读者给团队买软件、工具页平均停留 4 分 20 秒，四个数全是编的，没有真实数据就删掉。Newsletter 页标题旁的 “11,400 readers” 也是从这里读的，删掉带 newsletter 字样的那一条它就不显示。
3. 价格和收款链接：`src/site.config.ts` 的 `submitTiers`（快速评测 149 美元、免费排队 6–8 周、快速通道 10 个工作日内开测、每年免费复测一次）和 `advertise.placements`（置顶 390 美元/周、Newsletter 广告 520 美元/期、榜单合作 860 美元/月）。四个 `payUrl` 都是 `pay.example.net` 的假地址，点了打不开，换成你在收款平台建的真实链接。
4. 编辑（作者）：`src/content/editors/` 三位编辑 Ines Valdmaa、Mara Lindqvist-Oyelaran、Theo Okafor-Reyes 是虚构人物，姓名、职位、入职年份和简介里的履历都是编的。他们的名字出现在关于页、每篇工具评测、榜单和文章署名，以及结构化数据的作者里。工具、榜单、文章都必须指向一位编辑，所以要换成真人，不能只删。`src/pages/about.astro` 页面描述里的 “run by three editors” 和 `src/pages/contact.astro` 的 “Three editors read every message” 写死了三个人，按实情改。
5. 工具和评分：`src/content/tools/` 32 个工具全是虚构产品，名称、官网（`*.example.org`）、价格方案、功能、优缺点、四项打分 `scores`（总分 signal 由它算出）、加入日期和测试日期，以及每篇正文 “Field report” 里的实测数字（比如 Captionfly 的 98.6% 识别准确率）都是编的。换成你真正用过的工具和你自己打的分，没测过的工具不要给分。
6. 联盟链接、置顶和精选：13 个工具填了 `affiliate`（`?via=sweepline` 这类假推广链接），换成你自己的联盟链接，没有就删掉这一行，访问按钮会改指官网；`mockforge.md` 和 `relaybird.md` 的 `sponsored: true` 是虚构的付费置顶，没人付钱就改成 `false`，否则页面会把它标成 Sponsored 并排在第一；4 个 `featured: true` 是示例的编辑精选。
7. 测评方法的说法：全站多处写死了“每个工具由一位编辑实测三十天、第二位编辑复核、每个分类一套固定测试台、分数从不出售”。在首页 `src/pages/index.astro`（大标题下的导语、三格数字 “30 天”和 “Scores sold 0”、Method 四步）、`src/pages/about.astro`、`src/pages/submit.astro`（流程时间线、四条问答、重大更新一个月内复测）、`src/pages/advertise.astro`、`src/pages/tools/index.astro`、`src/pages/lists/index.astro`、`src/pages/categories/index.astro`、`src/pages/newsletter.astro`、`src/pages/llms.txt.ts`，以及文章 `src/content/posts/how-we-score-signal.md`（40,000 行代码库埋 11 个 bug、30 道已知答案的研究题、48 分钟访谈这些测试台细节）。你的流程不是这样就全部改成实话，这是导航站的信任基础。
8. 榜单：`src/content/lists/` 4 个 Best X for Y 榜单的入选工具、奖项名 `award`、理由、评选标准和更新日期都是编的，换成你真实的推荐。
9. 文章：`src/content/posts/` 3 篇是用虚构编辑的口吻写的，`how-sweepline-makes-money.md` 里的说法（联盟链接评测完才加、佣金从没影响过分数）和 `ai-pricing-traps.md` 里的价格例子都是示例，换成你自己的文章，或者删掉。
10. Newsletter：`src/pages/newsletter.astro` 的示例期刊（“A recent issue”）和小字承诺（每周日 UTC 早上发、每期最多一段赞助、退订后 30 天内删除地址）；首页 `src/pages/index.astro` 订阅区的 “every Sunday morning. Five minutes to read” 和 `src/components/NewsletterForm.astro` 的 “One e-mail on Sundays”。发送频率按实情改。
11. 回复时效：`src/pages/contact.astro`（每封信三个工作日内回复）、`src/pages/submit.astro`（三个工作日内回复）、`src/pages/advertise.astro`（两个工作日内答复），按你能做到的改。
12. 法律页：`src/content/legal/` 的隐私、条款、退款三份是示例文本，不是法律意见。里面写死了服务器日志保留 30 天、30 天内答复数据请求、置顶提前 3 天取消全额退款、Newsletter 广告提前 7 天取消全额退款、退款 10 个工作日到账等做法，按你的真实做法和所在地法律改，最好请懂行的人看一遍。
13. 分享图：`public/og.png` 上是示例站名、口号和 “32 TOOLS · 8 SECTORS · 30 DAYS EACH”，都写在 `scripts/make-og.mjs` 里，改完运行 `npm run og` 重新生成。

评价结构化数据：每个工具详情页（`src/pages/tools/[slug].astro` 顶部的 `schema`）除了软件信息和最低价，还输出一段 `review`（评测，作者是编辑，`reviewRating` 取 signal 分）。上线时工具和分数还没换成你真实测过的，或者你不打算自己做评测，就把 `review: { ... }` 这一整段删掉，不换就删字段，免得向搜索引擎报虚构评价、违反结构化数据规定。模板没有输出 `aggregateRating`（综合评分），也别自己加，除非是真实、可核实的用户评分。其他结构化数据（价格、作者、日期、创办年份、社交账号）都从上面这些文件读取，内容换了它跟着变。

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

首页文案写在哪：大标题、导语、搜索框提示文字、三格数字、各段的小标题和标题、Method 四步和订阅区文案写死在 `src/pages/index.astro`；站名和页面描述从 `src/site.config.ts` 读；新上架、分类、精选、赞助、榜单、文章这几块从 `src/content/` 读取。
