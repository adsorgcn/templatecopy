# Cohort：网课、训练营建站模板

## 这是什么站

一套卖“带班课程”的静态网站模板：课程有开班日期、名额上限、每周直播和结课展示日（demo day）。示例品牌叫 Fernstep，是一所虚构的学校，教一人公司需要的写作、搜索流量、定价和自动化。页面包括首页、课程目录（按方向和难度筛选）、课程详情（大纲折叠、适合谁、装备清单、讲师、报名）、免费试看课、学习路径、讲师、价格、博客、关于、联系，以及隐私、条款、退款三份法律页。

设计母题是“登山路线图”：每门课按章节时长自动画成一条海拔剖面线，讲师头像和文章封面是按名字自动生成的等高线。独有交互是课程页的“配速规划器”：拖动“每周能投入几小时”，路线会按周切出营地，算出你哪天登顶、比同班晚几周。详细设计说明见 `DESIGN.md`。

## 适合拿来赚什么钱

- 卖课：每门课的报名按钮跳到你的收款链接，可以每门课单独设，也可以全站共用一个。
- 卖会员：价格页的 Season Pass（年费，一年内任选几期）和 Crew（团队按人头、开发票）。
- 打包卖：学习路径把三门课按顺序打包，自动显示原价和省下的钱。
- 广告和联盟：博客和试看课预留了广告位，填上 AdSense 编号才会出现；课程页的“装备清单”可以放联盟链接，自动加 `rel="sponsored nofollow"`。

## 本地看效果

需要 Node 22.23.4 或更新的版本。在这个文件夹里运行：

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:4321 就能看到。`npm run check` 做类型检查，`npm run build` 生成正式文件到 `dist/`。

## 改成你自己的站要改哪些文件

1. `src/site.config.ts`：站名、口号、描述、网址、邮箱、首页大标题、收款链接、退款天数、广告编号、导航、页脚、社交账号，全在这一个文件。网址还是 `https://example.com` 时整站不让搜索引擎收录，换成你的域名后自动放开。
2. `src/content/` 里的内容：课程、讲师、路径、文章、学员评价、常见问题、价格方案、法律页。示例全部是虚构的，换成你自己的。
3. `src/styles/global.css` 顶部的 `@theme`：五个颜色和两套字体，改这里全站跟着变。
4. `public/favicon.svg`：网站小图标。
5. 改完站名或大标题后运行 `npm run og`，重新生成分享图 `public/og.png`。

法律页和常见问题里写 `%SITE_NAME%`、`%SITE_EMAIL%`、`%REFUND_DAYS%`，生成网站时会自动换成配置里的值，不用逐个改。

## 怎么加一条内容

每条内容就是一个文件，复制一个现有的改字段即可，页面、目录、站点地图、llms.txt 会自动更新：

- 加一门课：在 `src/content/courses/` 复制一个 `.md`，改标题、价格、周数、开班日期（`cohorts`）、大纲（`chapters`，每章写几节课和分钟数）。路线图会按新大纲自动重画。
- 加一节免费试看课：在 `src/content/lessons/<课程文件名>/` 新建 `.md` 写正文，再在课程大纲里那节课加一行 `preview: <课程文件名>/<试看课文件名>`。
- 加讲师、文章、路径：分别放进 `teachers/`、`posts/`、`paths/`。文章的 `author` 填讲师的文件名。
- 加学员评价或价格方案：在 `testimonials/` 或 `plans/` 新建一个 `.json`。
- 加常见问题：在 `faqs/` 新建 `.md`，`show` 决定它出现在首页、价格页还是课程页。

字段写错或漏写时，构建会直接报出是哪个文件哪个字段。

## 上线前必换

示例学校 Fernstep 和下面列的东西全是编的，只为让页面看着完整。上线前逐条换成你自己的真实情况，没有的就删掉。虚构的数字、评价和人物留在正式站上，对访客是误导，也可能违反广告和消费者保护的规定。

1. 品牌和账号：`src/site.config.ts` 里的站名、口号、描述、`founded: 2021`（首页大标题上方的 “since 2021” 和页脚的 “Trail open since 2021” 都来自它）、邮箱 `hello@example.com`、三个社交账号链接；`public/favicon.svg` 是示例图标。
2. 收款链接：`src/site.config.ts` 的 `payments.checkoutUrl` 和 `src/content/plans/02-season.json` 的 `checkout` 都是假地址，点了打不开。课程、路径、价格方案如果另填了 `checkout`，也一起换。
3. 全站通用的承诺：`src/site.config.ts` 的 `hero.lead`（每班十二到十六人）、`footer.blurb`（四到六周）、`payments.note` 和 `refundDays: 14`（退款天数）、`cohort.seats`（默认名额）、`cohort.accessMonths: 12`（回放开放十二个月）。
4. 首页的数字和流程：`src/pages/index.astro` 的 `facts`（每班 12–16 人、4–6 周、三人互评小组、48 小时内书面反馈）、`stages`（每周五互评、48 小时回复、结课展示邀请往届学员），标题 “Six routes, all taught live”（写死了六门课），常见问题旁的 “A teacher replies, usually the same day”。
5. 关于页：`src/pages/about.astro` 的 `numbers` 是最要紧的一块，已开 38 期、540 名学员走到结课展示、学员来自 41 个国家、平均评分 4.8（满分 5），四个数全是编的，没有真实数据就整块删掉。同一文件里的创办故事（第一期十二人、十一人上台展示，每年约十二期）和四条原则里的人数也要改。
6. 价格：`src/content/plans/` 三个方案的价格（420、1290、990 美元）和权益；Season Pass 上的 “Most chosen”（最多人选）标签由 `02-season.json` 的 `featured: true` 打出来，不属实就删掉这一行。`src/pages/pricing.astro` 的对比表 `compare`（每年最多 4 期、每月答疑、团队每季度点评、开发票）、“Courses over $500 can be split into three monthly payments” 和页面描述里的 “any four cohorts a year”。
7. 课程：`src/content/courses/` 六门课的价格、周数、每周时长、上课时间、名额、开班日期和剩余名额（`cohorts` 里的 `seatsLeft` 会显示成 “X seats left”，编的名额就是假的紧迫感）、学习成果和适合谁。课程页报名框里的 “One payment, or three monthly instalments” 写在 `src/pages/courses/[course]/index.astro`，试看课页底部的 “a review group of three” 写在 `src/pages/courses/[course]/[lesson].astro`。
8. 联盟链接：四门课 `kit` 里的 Flowdesk、Ledgerly、Rankfield Lite、Draftline 都是虚构产品，链接是假的，“学员八折”“免费三个月”“30 天试用” 这些优惠也是编的。换成你真有合作的产品和真实优惠，没有就删掉那一条。
9. 讲师：`src/content/teachers/` 四位讲师 Jonah Whitlock、Kofi Adjei、Nadia Haddad、Priya Raman 是虚构人物，姓名、城市、履历、数字（两百多个自动化流程、十一年经验、4,800 个订阅者、服务十四家店等）和个人链接都是编的。`src/pages/teachers/index.astro` 里 “We add one or two teachers a year” 也要按实情改。课程必须指向一位讲师，所以讲师要换成真人，不能只删。
10. 学员评价：`src/content/testimonials/` 七条评价的人名、身份、期数和成果数字（每月搜索访问从 11 到 2,300、毛利从 9% 到 31%、212 位付费读者等）全是编的。只放真实学员、本人同意公开的评价；没有就删掉这些文件，课程页的评价区和首页的 Trail log 一段都会自动不显示。
11. 学习路径：`src/content/paths/` 三条路径的打包价（1390、1290、1690 美元）和 “Most students walk this path in five to six months”；`src/pages/paths/[path].astro` 的 “Your seat in every stage is guaranteed for 18 months”；`src/pages/paths/index.astro` 的 “we credit what you paid against the path price”（先买单课、后买路径可抵扣）。做不到的承诺就改掉。
12. 常见问题：`src/content/faqs/` 里的承诺，录播几小时内上传、缺课两周以上免费转下一期（`02-miss.md`），Season Pass “从第三门课起就回本”（`06-season.md`），当天给团队报价（`07-teams.md`），结课证书（`08-certificate.md`，不发证书就删掉这条），500 美元以上分三期不加钱（`09-payment.md`）。
13. 博客文章：`src/content/posts/` 四篇是用虚构讲师的口吻写的，里面的客户故事和数据都是编的，尤其 `why-our-cohorts-stop-at-fourteen.md` 声称前二十期做过班级人数对比、出勤率保持在 80% 以上。换成你自己的文章，或者删掉。
14. 免费试看课：`src/content/lessons/` 三节是示例课程的正文，换成你自己课程里真实的一节。
15. 联系页：`src/pages/contact.astro` 里 “Within one working day” 和 “replies within one working day, usually the same day”（一个工作日内回复，通常当天），按你实际能做到的改。
16. 法律页：`src/content/legal/` 的隐私、条款、退款三份是示例文本，不是法律意见。里面写死了服务器日志保留 30 天、付款记录保存七年、30 天内答复数据请求、改期提前 14 天通知、美元计价、退款五个工作日到账等具体做法，按你的真实做法和所在地法律改，最好请懂行的人看一遍。
17. 分享图：`public/og.png` 上是示例站名、大标题和 example.com，改完配置后运行 `npm run og` 重新生成。

评价结构化数据：这套模板没有输出 `aggregateRating`（综合评分）和 `review`（评价）结构化数据，学员评价和关于页的 4.8 分只是页面上的文字，所以没有要删的字段。以后也别自己往结构化数据里加评分，除非是真实、可核实的评价，否则违反搜索引擎的结构化数据规定。其他结构化数据（课程价格、开班日期、讲师、常见问题、创办年份、社交账号）都从上面这些文件读取，内容换了它就跟着变。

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

首页文案写在哪：开头的小标题、大标题和导语在 `src/site.config.ts` 的 `hero`；其余各段的标题、引言、四个数字和四步流程写死在 `src/pages/index.astro`；课程、路径、讲师、评价、价格和常见问题这几块从 `src/content/` 读取。
