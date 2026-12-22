# launchpad：开源项目、命令行工具、插件与软件激活码官网模板

## 这是什么站

一套阳极氧化深色工业风的开发者工具与商业授权官网模板。示例项目叫 **Anvil**（虚构），定位是“零依赖单文件静态站点打包器、链接校验器与 WASI 插件运行时”。首页首屏不是静态截图，而是一台真正能玩的交互式终端 + 实时联动 SVG 毫秒火焰图：访客既可以在顶部一键切换安装渠道（`sh script`、`npx runner`、`pkg manager`、`container`、`tarball`），让全页所有快速上手命令同步更新；也可以点预设命令芯片，或直接在 `$` 提示符里输入 `help`、`build`、`check`、`plugins`、`sign`、`bench`、`version`、`clear` 回车运行，右侧 SVG 线程与阶段火焰图会同步刷新，鼠标悬停或键盘 Tab 聚焦任意阶段条就能查看该阶段的峰值内存（RSS）、线程数和具体工作明细。

配套页面齐全：5 分钟快速上手与 CLI 参数表（`/quickstart/`）、可按 Core / Community / Pro 筛选的插件目录与详情页（`/plugins/`）、开源 MIT 版与商业激活码定价对比页（`/pricing/`，支持买断含永久回退版本 vs 年付订阅切换）、二进制发行版与 SHA-256 校验矩阵（`/releases/` 及 RSS）、深度工程手记（`/blog/` 及 RSS）、关于我们（`/about/`）、商务与安全联系表单（`/contact/`）、隐私政策（`/privacy/`）、使用条款与商业授权 EULA 摘要（`/terms/`）、退款政策（`/refund/`）以及终端诊断风格的 `404`。示例内容全英文、全虚构，方便直接改成面向全球开发者的产品站。

## 适合拿来赚什么钱

1. **卖 Pro / Team 商业软件激活码（License Key）**：开源核心走 MIT 攒口碑和搜索流量，高级插件、远程构建缓存、团队浮动 CI 授权走单次买断或年付订阅。价格页每个按钮直接读取 `src/site.config.ts` 的 `payments.links`，粘上你的收款平台结账链接即可收款；留空时自动跳转到带套餐预选参数的联系页。
2. **接企业级 SLA 支持合同与采购单（Enterprise SLA）**：大公司需要响应时效承诺、LTS 安全补丁回传和对公发票，直接走 Enterprise 档位和联系页转化。
3. **收开源赞助（Sponsors）**：首页和定价页都留好了赞助入口（读 `src/site.config.ts` 的 `sponsorUrl`，留空跳联系页赞助主题）。
4. **技术文章挂广告**：在 `src/site.config.ts` 填入 `ads.adsenseClient` 后，`/blog/*` 技术文章正文下方会自动渲染广告位并生成 `/ads.txt`；不填则全站零广告脚本。

## 本地看效果

安装 Node.js 22.23.4 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

打开终端显示的本地地址即可预览。修改任意配置或内容文件，浏览器自动热更新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：工具名称、二进制命令名（`binary`）、一句话口号、默认描述、当前版本号、二进制体积、正式域名 `url`、联系邮箱、公司名和地址、5 条安装渠道命令（`installChannels`）、代码仓库地址、赞助链接、导航、页脚、各套餐收款链接（`payments.links`）、表单接口和广告账号，全集中在这一个文件里。**先改它**。`url` 还是 `https://example.com` 时整站自动 `noindex` 且 `robots.txt` 禁止抓取；改成真实域名后自动放开收录。
- `src/content/`：所有结构化内容：
  - `commands.json`：首页交互式终端的可运行命令、终端输出行与右侧 SVG 火焰图的阶段耗时数据。
  - `benchmarks.json`：首页冷启动速度与内存对比条数据。
  - `flags.json`：`/quickstart/` 页的命令行参数参考表。
  - `plugins/*.md`：插件目录与详情页（安装命令、`anvil.toml` 配置片段、体积、WASI 权限声明和正文说明）。
  - `releases/*.md`：各版本二进制下载矩阵、SHA-256 校验值、性能变化标签与更新日志。
  - `plans/*.json`、`compare.json`、`faq.json`：定价档位、功能对比表与常见问题（同步生成 `SoftwareApplication` 与 `FAQPage` 结构化数据）。
  - `sponsors.json`：首页赞助商墙。
  - `team/*.json` 与 `blog/*.md`：维护者资料与工程手记。
  - `legal/*.md`：隐私政策、条款与商业授权 EULA、退款政策（正文支持 `{{site.name}}`、`{{site.binary}}`、`{{site.email}}`、`{{company.legalName}}` 等自动占位符）。
- `public/favicon.svg` 与 `src/components/Mark.astro`：网站图标与左上角品牌图形；改完 `src/site.config.ts` 的名称或口号后运行 `npm run og`，会用本地字体轮廓重新生成 `public/og.png` 分享卡片。
- `src/styles/global.css`：顶部的 `@theme` 定义了整套阳极氧化暗色面板配色与本地字体，设计规范详见 `DESIGN.md`。

## 上线前必换

Anvil 这款工具、公司实体、二进制下载地址、跑分倍数、维护者和赞助商全部是为演示虚构的。正式上线前请逐项替换为你自己的真实数据，没有的功能或承诺直接删掉：

- **安装脚本域名与二进制下载地址**：`src/site.config.ts` 里 `installChannels` 的 `https://get.example.org/anvil`、`registry.example.org`、`dl.example.org`；`src/pages/quickstart.astro` 里 CI 示例的下载链接；`src/content/releases/*.md` 六个版本里的所有 `https://dl.example.org/...` 下载链接。全部换成你真实的发行地址（如你自己的下载站或包仓库）。
- **SHA-256 校验哈希值**：`src/content/releases/*.md` 每个平台二进制的 64 位 `sha256` 值，以及 `src/pages/quickstart.astro`、`src/content/blog/single-binary-vs-900-packages-in-ci.md` 示例命令里的哈希值，必须换成你真实构建产物的 `sha256sum` 结果，绝不能带假哈希上线。
- **45 倍跑分、40.8 毫秒耗时与体积数据**：`src/site.config.ts` 的 `tagline`、`latestVersion`、`binarySize`（`3.4 MB`）；`src/content/commands.json` 里的阶段毫秒数、峰值内存 `11.4 MB RSS` 和 `45×`、`52×` 对比倍数；`src/content/benchmarks.json` 的三条对比跑分；`src/pages/index.astro` 首屏与跑分段的数字；`scripts/make-og.mjs` 分享图底部的火焰图读数（改完运行 `npm run og`）。全部按你实测的真实基准数据填写。
- **8 个虚构插件与 CLI 参数**：`src/content/plugins/*.md` 里的 8 个插件（`image-avif`、`sitemap-seal`、`rss-atom`、`markdown-citations`、`search-index`、`i18n-routes`、`edge-headers`、`og-outlines`）以及 `src/content/flags.json` 的 10 个命令行参数、`src/pages/quickstart.astro` 的 `anvil.toml` 示例配置，换成你自己的真实插件、扩展或 SDK 模块。
- **商业授权价格、永久回退承诺与收款链接**：`src/content/plans/*.json`（MIT Core `$0`、Pro Solo 买断 `$79` / 年付 `$67`、Team Commercial 买断 `$340` / 年付 `$290`、Enterprise SLA 面议）、`src/content/compare.json` 对比项、`src/content/faq.json`（含离线 `.anvilkey`、12 个月更新加永久回退版本、30 天无理由退款等承诺）、`src/pages/contact.astro` 下拉选项里的价格文字。再到 `src/site.config.ts` 的 `payments.links` 填入收款平台生成的真实结账链接。
- **赞助商墙**：`src/content/sponsors.json` 里的 8 家赞助公司（Kestrel Cloud、Vane Robotics 等）全是虚构的，换成真实赞助商或把首页赞助段落精简为招募入口。
- **维护者团队与技术博客**：`src/content/team/*.json` 四位工程师姓名与简介、`src/content/blog/*.md` 四篇技术文章及文内测试表格、`src/pages/about.astro` 里的里程碑时间线和设计原则，全部改成你团队的真实经历与文章。
- **公司信息、外部链接与法律条款**：`src/site.config.ts` 里的 `company`（当前为虚构的英国布里斯托尔公司 `Anvil Tooling Ltd.`）、`email` / `emails`、`repoUrl`、`social`（当前均为 `*.example.org` 占位）；`src/pages/contact.astro` 里的响应时效承诺（1 个工作日 / SLA 4 小时）；`src/content/legal/` 下隐私、条款（含英国法律管辖说明与 EULA 席位条款）、退款政策，务必按你公司实际注册地与业务规则修改。
- **评分与评价说明**：本模板默认不展示星级评价，也未输出 `aggregateRating` 或 `review` 结构化数据；若日后自行添加客户评价，必须使用真实可核验的用户评价。

## 怎么上线

1. 在 `src/site.config.ts` 把 `url` 改成你的正式域名（如 `https://yourtool.dev`，末尾不带斜杠），运行 `npm run og` 更新分享图。
2. 把 `wrangler.jsonc` 里的 `"name"` 改成你的项目名（英文小写加连字符）。
3. 登录 Cloudflare：本地电脑运行 `npx wrangler login`；无浏览器服务器环境请在 Cloudflare 后台 **Account API tokens** 用 **Edit Cloudflare Workers** 模板创建令牌，在终端环境变量里设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（严禁写进代码仓库文件）。
4. 依次执行构建、自检与发布：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会检查全部生成页面的标题、描述长度、唯一 `<h1>`、站内链接、外链新窗口属性与必备法律页，输出 `全部通过` 后再部署。若域名已在同一 Cloudflare 账号下，可在 `wrangler.jsonc` 增加 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后再次 `npm run deploy`，或在 Worker 后台 Settings 绑定 Custom Domain。

想交给你的 AI 自动改站和部署，直接让它阅读本目录下的 `AGENTS.md`。
