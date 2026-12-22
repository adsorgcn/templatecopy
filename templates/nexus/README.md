# nexus：AI Agent 技能、MCP 服务与工作流市场站模板

## 这是什么站

一套面向开发者和 AI 工程团队的 **Agent 技能包、本地 MCP 协议服务与确定性提示词工作流市场站**。示例品牌叫 **Skillloom**（虚构），主打“每个包不超过 500 tokens、权限边界透明、SHA-256 可复现校验”。视觉上采用暖石墨色的模块化跳线台（Modular Patchbay Console）风格，无任何紫色渐变。

首屏和目录、详情页贯穿着同一个核心交互：**全站 5 种宿主配置实时变形（5-Host Config Morph）+ 技能空跑追踪与零信任权限审计台（Live Dry-Run Trace & Capability Matrix）**。访客在 `Terminal CLI`、`JSON MCP Host`、`TOML Harness`、`Skill Markdown` 和 `cURL / HTTP` 五种通用宿主格式之间点一下，整页所有安装命令和配置文件会同步改写成对应格式并支持一键复制；点“Run trace”即可逐步回放 `trigger → tool_call → structured_verdict` 三步 JSON 报文，并点亮文件系统、网络白名单、环境变量密钥与上下文 Token 预算四项安全指标。配套页面包含技能检索目录（支持 `/` 快捷键搜索和 URL 同步筛选）、10 个详情页、3 套商业 Pro 技能包页、发布者提交与置顶席位页、开放规范页（Spec v2.4）、技术博客（含 RSS）、关于、联系、隐私、条款、退款政策和 404。示例文案全部为英文，且不出现任何真实 AI 厂商或编辑器商标。

## 适合拿来赚什么钱

四种变现方式都已经接好配置开关：

1. **卖 Pro 技能与工作流合集授权（`/bundles/`）**：三套商业团队包（Ship Pack、Security & QA Pack、Studio All-Access）的购买按钮直接读取 `src/site.config.ts` 里的 `payments.links`；填入收款平台生成的结账链接就能直接收款，留空时自动引导到联系页并预选对应套餐。
2. **卖验证发布者置顶席位（`/submit/`）**：提供免费社区收录与付费置顶席位（Featured Pinned Slot）双档对比，付费按钮读取 `payments.links['featured-slot']`。
3. **沙箱算力与网关联盟佣金（Affiliate）**：首页和关联技能详情页展示隔离运行环境推荐位，读取 `site.config.ts` 的 `affiliates`，外链自动带 `rel="sponsored noopener"`；清空数组或链接即可隐藏。
4. **内容搜索流量 + AdSense 广告**：技术博客和检索目录内嵌了 `AdSlot.astro`，只有在 `site.config.ts` 填了 `ads.adsenseClient` 后才会加载广告脚本并生成 `/ads.txt`，留空时零广告代码输出。

## 本地看效果

电脑安装 Node.js 22.23.4 或更新版本，在当前目录运行：

```bash
npm install
npm run dev
```

用浏览器打开终端提示的本地地址（默认 `http://localhost:4321`）即可实时预览。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、版本号标签、一句话口号、描述、正式网址 `url`、联系邮箱、公司主体与地址、导航、页脚、商业包与置顶席位收款链接（`payments`）、联盟伙伴（`affiliates`）、表单接口（`formEndpoint`）、广告账号（`ads`）全部集中在这里。网址还是 `https://example.com` 时整站自动 `noindex` 且 `robots.txt` 禁止抓取，换成正式域名后自动放开收录。
- `src/content/skills/*.md`：所有技能、MCP 服务和工作流条目，一个 Markdown 文件对应一个详情页和首屏跳线台数据。
- `src/content/bundles/*.json`：三套商业 Pro 组合包的价格、席位范围、包含技能和交付清单。
- `src/content/blog/*.md` 与 `src/content/authors/*.json`：技术博客文章和作者/维护者资料。
- `src/content/legal/*.md`：隐私政策（`privacy.md`）、使用条款（`terms.md`）和退款政策（`refund.md`）。
- `public/favicon.svg` 与 `src/components/Mark.astro`：站点图标与左上角跳线孔标志；改完 `site.config.ts` 的站名或口号后运行 `npm run og`，自动用本地字体轮廓重绘 `public/og.png` 分享图。
- `src/styles/global.css`：配色与字体变量集中在顶部 `@theme`，详细视觉规范见 `DESIGN.md`。

## 怎么加一条内容

复制同目录下现有的文件，改文件名（文件名即网址 slug）和字段即可：

- **新增技能或 MCP 服务**：在 `src/content/skills/` 新建 `my-tool.md` → 生成 `/skills/my-tool/`。把 `heroFeatured` 设为 `true` 并调整 `featuredOrder` 可进入首页首屏跳线台演示；`capabilities`、`inputParams`、`sampleArgs` 和 `trace` 填好后，全站 5 种宿主配置和空跑报文会自动编译生成。
- **新增商业组合包**：在 `src/content/bundles/` 新建 `.json`，`id` 与 `src/site.config.ts` 里 `payments.links` 的键名保持一致。
- **新增技术文章**：在 `src/content/blog/` 新建 `.md`，`author` 填 `src/content/authors/` 下的文件名，`diagram` 选 `budget`、`sandbox`、`schema`、`boundary` 之一即可自动绘制技术原理封面图。
- Markdown 正文支持 `{{site.name}}`、`{{site.email}}`、`{{site.security}}`、`{{company.legalName}}`、`{{company.address}}` 占位符，构建时自动替换为 `site.config.ts` 中的真实值。

字段缺漏或类型不符时，`npm run build` 会精确提示对应文件名和字段名。

## 上线前必换

模板里的 **Skillloom** 品牌、团队成员、技能包摘要、SHA-256 哈希、评测表格与联盟伙伴全部是虚构演示数据。正式上线前请逐项核查并替换为你自己的真实信息，没有对应事实的直接删掉：

- **公司主体、地址、邮箱与外链**：`src/site.config.ts` 中的 `name`、`url`（必换，否则全站禁止搜索引擎收录）、`email`、`emails`（`publishers`、`support`、`security`）、`company`（`legalName: 'Skillloom Registry Inc.'`、美国华盛顿州 Tacoma 虚构地址、成立年份 `2025`）、`social`（四个 `*.example.org` 占位外链）以及 `announcement` 顶部通告条。
- **示例技能、哈希值与空跑数据**：`src/content/skills/*.md` 共 10 个包（`schema-migrator`、`seo-link-surgeon`、`release-auditor`、`wcag-contrast-fixer` 等）的发布者名称（如 `Foundry Release Guild`、`Lattice Static Analysis`、`Bastion Supply Chain`、`Wireframe Protocol Lab`）、64 位 `sha256` 校验值、版本号、`*.example.org` 示例白名单域名和 `trace` 延迟毫秒数均为虚构，上线前替换为你真实托管或审核过的包，并同步修改 `src/lib/hosts.ts` 中的默认下载域名 `registry.example.org`。
- **商业套餐价格、置顶席位费与收款链接**：`src/content/bundles/*.json` 的三档价格（`$49`、`$79`、`$149`）与席位承诺，`src/site.config.ts` 的 `payments.featuredSlotMonthly`（`$199/mo`）与 `payments.links`（默认全空），以及 `src/pages/submit.astro` 中的审核时效承诺（如 “48-hour review”、“5–7 business days”、“100% refunded”）。务必填入真实收款结账地址并改成你能兑现的交付条件。
- **联盟推荐伙伴**：`src/site.config.ts` 里 `affiliates` 的两家虚构基础设施伙伴（`Ironbox MicroVM` 与 `RelayEdge Schema Gateway`，指向 `*.example.org`）。换成你真实的联盟推广链接，没有联盟合作就把 `affiliates` 改成空数组 `[]`。
- **维护者团队与博客评测数字**：`src/content/authors/*.json` 四位虚构作者（Mara Voss、Kieran Cho、Soren Hale、Nadia Okafor）在 `/about/` 和博客署名处都会展示；`src/content/blog/` 四篇文章及 `keeping-agent-skills-under-five-hundred-tokens.md` 中的合成基准测试表（98.4%、99.1% 等）均为演示文案，需换成真实作者与实测文章。
- **服务响应与法律条款**：`src/pages/contact.astro` 眉标的 “RESPONSE WITHIN 1 BUSINESS DAY”，以及 `src/content/legal/` 下 `privacy.md`（14 天日志保留）、`terms.md`（美国华盛顿州适用法律）、`refund.md`（14 天全额退款、3 个工作日原路退回），上线前请按你所在司法辖区与真实业务规则修订。
- **评分与评价结构化数据**：本模板未展示任何虚构星级评分，`src/lib/schema.ts` 也未输出 `aggregateRating` 或 `review` 字段；日后如自行添加，必须基于真实用户评价。

## 怎么上线

先把 `src/site.config.ts` 的 `url` 改成正式域名，再运行 `npm run og` 更新分享图，随后发布到 Cloudflare Workers 静态资源托管（`wrangler.jsonc` 已配好）：

1. **配置 Cloudflare 凭证**：在自己电脑上有浏览器可运行 `npx wrangler login`；在无浏览器的远程环境，到 Cloudflare 后台 **Account API tokens** 页面用 **Edit Cloudflare Workers** 模板创建令牌，并在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进代码文件）。
2. **修改项目名**：把 `wrangler.jsonc` 里的 `"name": "nexus-site"` 改成你的英文小写站名。
3. **构建、自检并部署**：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会检查所有生成的 HTML 页面的标题、描述、单 `<h1>`、站内死链、外链 `noopener`、零外部资源依赖与必备法律页，显示 `全部通过` 后再上线。绑定自定义域名可在 Cloudflare Worker 后台 **Settings → Domains & Routes** 添加 Custom Domain，或在 `wrangler.jsonc` 中添加 `routes` 后重新执行 `npm run deploy`。
