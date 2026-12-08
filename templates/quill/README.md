# Quill — 博客 / Newsletter / 杂志型内容站模板

## 1. 这是什么站

一套写长文章、发周刊、做播客、收会员费的内容站。示例站叫 Lampblack（虚构的英文周刊），有首页、文章库、文章页、专题、作者、播客、会员、订阅、关于、联系、隐私条款退款等全部页面，外加 RSS、sitemap、llms.txt。
设计母题是"墨与页边批注"：暖白纸色、墨色正文、一支朱红编辑笔；作者的脚注会自动排进页边，读者可以在任何文章里选中一段划线、写页边笔记，笔记只存在读者自己的浏览器里，并汇总到 /commonplace/ 摘抄本页面。

## 2. 适合拿来赚什么钱

- **付费会员**：/membership/ 有三档套餐、月付年付切换，按钮直接跳到你在配置里填的收款链接。
- **广告联盟**：文章中间自动留了两处广告位，首页和文章库各一处；在配置里填上广告客户号就自动出现，并自动生成 /ads.txt。不填就什么都不输出。
- **联盟推荐**：每篇文章可以带一个"书架"（shelf），列出推荐的书、工具、文具，链接自动加 sponsored nofollow 并新窗口打开，底部自动带披露声明。
- **Newsletter 引流**：首页、订阅页都有订阅框，接上你的邮件服务就能收集订阅者。

## 3. 本地看效果

需要 Node.js 22.23.4 或更新版本（Astro 7 的要求）。在这个文件夹里打开终端：

```bash
npm install
npm run dev
```

浏览器打开终端里显示的地址（一般是 http://localhost:4321）。改了文件页面会自动刷新。

## 4. 改成你自己的站要改哪些文件

| 要改什么 | 改哪个文件 |
| --- | --- |
| 站名、口号、描述、网址、邮箱、导航、页脚、社交账号、订阅表单地址、会员价格和收款链接、广告客户号、播客名称 | `src/site.config.ts`（只改这一个就能换掉 90% 的东西） |
| 颜色、字体、字号 | `src/styles/global.css` 最上面的 `@theme` 和 `:root` 两段 |
| 关于页的文字 | `src/pages/about.astro` |
| 隐私、条款、退款政策 | `src/content/pages/` 里的 md 文件（里面写 `{{site.name}}`、`{{site.email}}` 会自动换成你的站名和邮箱） |
| 默认分享图 | 改完站名后运行 `npm run og`，会重新生成 `public/og.png` |
| 网站图标 | `public/favicon.svg` |

网址还是 `https://example.com` 的时候，全站自动 noindex、robots.txt 禁止抓取；把 `url` 换成你的真域名后自动放开收录。

## 5. 怎么加一条内容

不用碰任何组件，新建一个文件就行：

- **加一篇文章**：在 `src/content/posts/` 里复制一篇 md，改文件名（就是网址）和开头的字段：标题 `title`、导语 `dek`、日期 `published`、作者 `author`（填作者文件名）、专题 `topic`（填专题文件名）、封面 `plate.style`（六选一：rings / hatch / tide / drops / leaves / glyph，图会按文件名自动画出来）。正文用普通 Markdown，写脚注 `[^1]` 就会自动变成页边批注。
- **加一位作者**：`src/content/authors/` 新建 md。
- **加一个专题**：`src/content/topics/` 新建 json。
- **加一集播客**：`src/content/episodes/` 新建 md；音频文件放进 `public/audio/`，再在 `audio` 字段写 `/audio/文件名.mp3`，不填就只显示收听平台链接。
- **加一条政策页**：`src/content/pages/` 新建 md，文件名就是网址。

字段写错或漏了，`npm run build` 会直接报出是哪个文件哪个字段。

## 上线前必换

示例刊物 Lampblack 和下面列的东西全是编的，只为让页面看着完整。上线前逐条换成你自己的真实情况，没有的就删掉。虚构的人物、数字和承诺留在正式站上，对读者是误导，也可能违反广告和消费者保护的规定。

1. 刊名和账号：`src/site.config.ts` 里的站名、口号、描述、出版方 `publisher`（Lampblack Editions）、创刊年 `founded: 2021`（页脚版权年份和关于页都用它）、邮箱 `editors@example.com`、`edition` 里的卷号 Vol. VI 和 “Published on Sundays”、三个社交账号链接（都是 example 假地址）。首页报头上的期号 No. 10 是按文章篇数自动算的。
2. 会员价格和收款链接：`src/site.config.ts` 的 `membership`，Member 7 美元／月、70 美元／年，Patron 18 美元／月、180 美元／年；`monthlyUrl`、`yearlyUrl`、`giftUrl` 都是 pay.example.org 的假链接，点了打不开。套餐权益（无广告版、会员周四信、播客提前听和逐字稿、投票决定约稿、刊头署名、印刷年刊、两份赠送会员）做不到的删掉。会员页的 Product 价格结构化数据（`offers`）从这里读，改了自动同步。
3. 会员页的账本和问答：`src/pages/membership.astro` 的 `ledger` 是编的 “去年支出比例”（稿费 58%、编辑 17%、播客 11%、平台 6%、储备 8%），没有真实账目就整块删掉；`faq` 里的承诺和数字也要按实情改：14 天无理由退款、月付年付随时切换并抵扣、付不起可以免费拿一年、“约二十分之一的会员是这样来的”、会员登录看无广告版。套餐卡上的 “Most readers choose this”（多数读者选这档）由 `featured: true` 打出来，不属实就删掉这一行。
4. 关于页：`src/pages/about.astro` 的创刊故事（2021 年从写给四十个朋友的信开始）、四条编辑守则（逐行编辑、事实核查、标注谁付了钱、接受即付稿费）、“每周一有人读邮件”。
5. 联系页：`src/pages/contact.astro` 的约稿稿费 “每篇 450 美元、1,500–4,000 词、接受后 14 天内付款、作者保留版权”，“每期刊登一封读者来信”，“每期只接一个赞助、提前一个月预订、可索取报价单”。
6. 页脚和书架声明：`src/components/Footer.astro` 的 “由一个小团队写、编、画，读者付费，没有跟踪像素、没有弹窗”，加了统计或弹窗就要改；`src/site.config.ts` 的 `affiliateDisclosure` 里 “只推荐我们用过至少一个月的东西”。
7. 作者：`src/content/authors/` 三位作者 Felix Arundel、Odile Marchetti、Sana Whitlock 是虚构人物，姓名、头衔、城市、加入年份、履历（编了九年词典、当了十一年报社审校主管之类）和个人链接都是编的。文章和播客都要指向一位作者，所以要换成真人，不能只删。
8. 文章：`src/content/posts/` 十篇全是示例，作者口吻、经历和日期都是编的。数据最多的两篇要特别注意：`what-412-paying-readers-taught-us-about-price.md`（412 位付费会员、5→6→7 美元两次调价、各阶段加入和取消的转化表）、`how-a-small-press-survives-a-bad-year.md`（三家匿名小出版社的经营情况）。换成你自己的文章，或者删掉。
9. 书架推荐（联盟链接）：`the-case-for-writing-in-the-margins.md`、`the-index-card-desk.md`、`what-412-paying-readers-taught-us-about-price.md` 三篇文章开头 `shelf` 里的铅笔、摘抄本、索引卡、橡木卡片盒、订阅账本模板都是虚构商品，链接是 shop.example.org 之类的假地址，有的还标了 `affiliate`、`sponsored`。换成你真用过、带你自己联盟链接的东西，没有就删掉 `shelf`。
10. 播客：`src/site.config.ts` 的 `podcast`（节目名 Wet Ink、简介、两个收听平台假链接）；`src/content/episodes/` 四集全是虚构的，嘉宾 Ines Calloway、Aurelio Banks、Hester Lindgren、Dalia Moreno-Prieto 是编的人，时长、章节时间点和简介也是编的；`src/pages/podcast/index.astro` 的 “每隔一周的周四更新，会员提前一周听、有逐字稿”。没有播客就把导航和页脚里的 Podcast 链接一起去掉。
11. 订阅信：`src/site.config.ts` 的 `newsletter.schedule`（每周日早上 7 点）；首页 `src/pages/index.astro` 和订阅页 `src/pages/newsletter.astro` 里对信件内容的描述（一篇全文、三条链接、一封读者来信、偶尔的书架推荐、会员周四短信），按你真实发的内容改。
12. 首页写死的说法：`src/pages/index.astro` 里 “One essay every Sunday”（每周日一篇）、“a guest writer each season”（每季一位客座作者）、会员那一行的 “removes the ads”（会员去广告）。
13. 专题：`src/content/topics/` 五个专题的名称和简介是示例，按你的栏目改。
14. 法律页：`src/content/pages/` 的隐私、条款、退款三份是示例文本，不是法律意见。里面写死了服务器日志保留 30 天、不用第三方统计、30 天内答复数据请求、调价提前 30 天通知、14 天退款、年刊 60 天内补寄、退款 5–10 个工作日到账等具体做法，要和你的收款平台和所在地法律对得上，最好请懂行的人看一遍。
15. 分享图：`public/og.png` 上是示例刊名、卷号和口号，改完配置后运行 `npm run og` 重新生成。

评价结构化数据：这套模板没有输出 `aggregateRating`（综合评分）和 `review`（评价）结构化数据，所以没有要删的字段。以后也别自己往结构化数据里加评分，除非是真实、可核实的评价，否则违反搜索引擎的结构化数据规定。其他结构化数据（文章作者、会员价格、播客单集、出版方）都从上面这些文件读取，内容换了它就跟着变。

## 6. 怎么上线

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

首页文案写在哪：报头的刊名、口号、卷号和出刊节奏在 `src/site.config.ts`；各段的小标题、引言、订阅信介绍和会员那一行写死在 `src/pages/index.astro`；头条文章、近期文章、专题、播客、作者和会员起价从 `src/content/` 和 `src/site.config.ts` 读取。
