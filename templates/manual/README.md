# Manual：产品文档 / 教程知识库模板

## 这是什么站

一套给产品写说明书的静态站：首页、按章编号的文档（1.1、2.3……）、接口参考（附录 A）、更新日志、状态页、A–Z 索引，外加关于、联系、隐私、条款和 404。示例产品叫 Halftick（虚构的定时任务 API），所有文字、数据都是编的，等着你换成自己的。

它的特点是"每一行都有地址"：章节、标题、段落都有编号，读者把鼠标移到任意段落左边就能复制指向那一句的链接；按 Ctrl+K（Mac 上 ⌘K）全站搜索，直接输入 `2.3` 或 `A.4` 就能跳过去。每篇文档同时输出一份原始 Markdown（网址后面加 `.md`），另有 `/llms.txt` 和 `/llms-full.txt`，方便 AI 读取。浅色、深色两套配色，跟随系统，也能手动切换。

## 适合拿来赚什么钱

- 给你自己的工具、插件、SaaS 写文档：文档写得清楚，付费转化和续费都会好，右上角按钮和首页的"升级"按钮直接读你配置的收款链接。
- 做教程站、知识库：在文档末尾放"推荐工具"（联盟链接，自动标注 Sponsored，带 `rel="sponsored nofollow noopener"`）。
- 接广告：填上 AdSense 发布商 ID，正文末尾和右侧栏自动出现广告位，并生成 `/ads.txt`；不填就一行广告代码都没有。

## 本地看效果

需要 Node.js 22.23.4 或更新。

```bash
npm install
npm run dev
```

浏览器打开终端里显示的地址（一般是 http://localhost:4321）。改完内容保存，页面会自动刷新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、口号、描述、网址、邮箱、导航、页脚、社交账号、文档的章节名、接口分组、收款链接、广告 ID、联系表单地址，全在这一个文件里。**网址还是 `https://example.com` 时整站不让搜索引擎收录**，换成你的真域名后自动放开。
- `src/content/`：所有内容。`docs/` 文档、`api/` 接口、`changelog/` 更新日志、`incidents/` 故障记录、`status/systems.json` 状态页上的系统列表、`pages/` 关于和法律页（里面写 `{{name}}`、`{{email}}`、`{{company}}`、`{{url}}` 会自动替换成配置里的值）。
- `public/favicon.svg`、`src/components/Logo.astro`：换成你的标志。`public/og.png` 是分享图，改 `scripts/og.svg` 后运行 `npm run og` 重新生成（里面的文字会自动用站点自己的 IBM Plex 字体转成轮廓，任何电脑上生成的都一样）。
- `src/styles/global.css` 最上面的 `@theme` 和 `[data-theme="dark"]`：配色。设计思路写在 `DESIGN.md`。

组件和页面代码（`src/components`、`src/layouts`、`src/pages`）平时不用动。

## 怎么加一条内容

- 加一篇文档：在 `src/content/docs/<章节>/` 下新建一个 `.md` 文件，开头写 `title`、`description`（至少 40 字）、`group`（必须是 `site.config.ts` 里 `docGroups` 的某个 id）、`order`（章内排序）、`updated`（日期），可选 `keywords`（进 A–Z 索引，写成 `"retries: limits"` 会变成 retries 下的二级词条）和 `sponsored`（推荐工具）。编号、目录、上一篇下一篇、搜索、`.md` 副本全部自动生成。
- 正文里写提示框：`> [!NOTE]`、`> [!TIP]`、`> [!WARNING]` 开头的引用块。代码块自动带语言标签和复制按钮。
- 加一个接口：在 `src/content/api/` 新建 `.md`，照现有文件填 `method`、`path`、`params`、`samples`（每个示例一个标签页）和 `response`。
- 加一条更新日志：在 `src/content/changelog/` 新建 `.md`，写 `version`、`date`、`title`、`summary`、`tags`。RSS 自动更新。
- 状态页：改 `src/content/status/systems.json` 里的 `state`；出了故障就在 `src/content/incidents/` 加一个 `.md`，90 天的条形图和可用率自动算。

## 上线前必换

示例里的公司、产品、数字、承诺全是编的。上线前逐条换成你自己的真实情况，做不到、没有的就删掉，别留着假数据上线：

1. **品牌和公司**：站名 Halftick、口号、描述、公司名 Halftick Labs Ltd.、邮箱、版本号 `edition`，在 `src/site.config.ts`；标志在 `src/components/Logo.astro` 和 `public/favicon.svg`；分享图上的站名和大标题在 `scripts/og.svg`，改完运行 `npm run og`。
2. **价格和收款链接**：`src/site.config.ts` 的 `checkout`（收款链接 `https://pay.example.net/halftick/pro` 和"Pro 每月 12 美元、200 个任务、10 万次运行"那句说明）和右上角按钮 `cta` 的注册链接。
3. **套餐额度和限流数字**：Free / Pro / Scale 三档的任务数、每月运行次数、最短间隔、监控数、历史保留天数在 `src/content/docs/operations/limits.md`；每 10 秒读写次数、手动触发和心跳上报的频率上限，以及"Scale 可申请提额"，在 `src/content/docs/operations/rate-limits.md`。
4. **首页的产品数字**：规格表里的"p99 派发延迟 380 ms""最短间隔 30 s"在 `src/site.config.ts` 的 `home.facts`；导语里"一秒内派发"的说法和第三步里的测试密钥前缀 `ht_test_` 写在 `src/pages/index.astro`。
5. **安全和合规说法**：`src/content/docs/operations/security.md` 里的出站 IP 段（192.0.2.x、198.51.100.x 是文档专用的假地址）、"AES-256 静态加密、密钥 90 天轮换"、TLS 要求、数据保留期和漏洞报告流程。没真做到的加密、认证、审计一律删掉，不能照抄。
6. **公司介绍**：`src/content/pages/about.md` 里的"9 人团队""十年经验""每个示例都在测试里跑过""注册在英格兰和威尔士""4 个时区"。
7. **客服承诺**：`src/content/pages/contact.md` 的回复时效表（付费用户 4 个工作小时、免费用户 2 个工作日等）。
8. **隐私和条款**：`src/content/pages/privacy.md`（日志保存 14 天、注销后 35 天删除、30 天内答复）和 `src/content/pages/terms.md`（按月或按年预付、调价提前 30 天通知、赔偿上限 12 个月费用、适用英格兰和威尔士法律）。这两页最好按你所在地和实际做法重写。
9. **接口参考**：`src/site.config.ts` 的 `api.baseUrl`（`api.example.com/v1`）和 `api.version`；`src/content/api/` 下 10 个接口的路径、参数、示例请求和返回里的 ID、时间、密钥变量 `$HALFTICK_KEY`。
10. **文档正文**：`src/content/docs/` 下 16 篇文档描述的都是虚构产品的行为、错误码和日期（`updated`），要换成你自己产品的说明。
11. **更新日志**：`src/content/changelog/` 下 5 条版本号（2.11.0 到 2.14.0）、日期和改动内容。
12. **状态页**：`src/content/status/systems.json` 的系统列表和状态，`src/content/incidents/` 下 3 条故障和维护记录。状态页的 90 天条形图和可用率百分比是按这些记录算出来的，不换就等于挂着假的可用率。
13. **推荐工具（联盟链接）**：`src/content/docs/guides/migrate-from-crontab.md` 开头的 `sponsored`，里面 Northbeam Hosting、Ledgerlog 两个工具、"每月 4 美元起""每月 5 GB 免费"和 `partners.example.net` 链接都是编的，换成你真加入的联盟项目，没有就删掉整段。
14. **社交链接**：`src/site.config.ts` 的 `social`（Source、Community、Newsletter 三个 example 网址）。

这套模板没有用户数、客户证言、评价和评分、讲师、作者署名、播客和案例数据。结构化数据里也没有 `aggregateRating`、`review` 字段，不用处理。以后自己加评价，只能放真实评价；没有真实评价，就别加这两个字段，免得违反搜索引擎的规定。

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

首页文案写死在 `src/pages/index.astro` 里（大标题、导语、三步说明、各区块标题和结尾那句 "Ready when your schedule is."），直接改这个文件；首页的规格数字、快速开始卡片和示例接口在 `src/site.config.ts` 的 `home` 里，结尾的价格说明在 `checkout.note`。
