# Arcade 模板（示例品牌：Clockwork Harbor）

`arcade` 是一套面向 **独立游戏官网、互动叙事 / 桌面跑团世界观设定集、数字版与实体典藏盒直购商店、以及媒体与主播 Press Kit（新闻资料包）** 的原创 Astro 7 静态网站模板。

示例站点 **Clockwork Harbor**（虚构工作室 `Saltglass Interactive Ltd.`）采用 **海港暮色黄铜仪器盘（Maritime Dusk Brass Instrument Panel）** 视觉风格，内置可交互的 **潮汐昼夜双态微缩剖面图鉴（1.1m 退潮白昼班次 vs 5.8m 大潮提灯夜班）** 与 **媒体记者一键复制资料台**。全部字体、矢量插图与脚本均本地自托管，零第三方外链资源。

---

## 目录结构

```text
arcade/
├── AGENTS.md                  # 给 AI 看的 I-Lang v5.0 改站与上线工程书
├── DESIGN.md                  # 视觉配色对比度、字体与生成式矢量图鉴设计说明
├── README.md                  # 使用说明与「上线前必换」核对清单
├── astro.config.mjs           # Astro 7 静态构建、外链自动 rel=noopener 与正文占位符替换
├── package.json               # 依赖与构建自检命令
├── wrangler.jsonc             # Cloudflare Workers 静态资源部署配置
├── scripts/
│   ├── make-og.mjs            # 用 opentype.js + sharp 生成 1200×630 分享图 public/og.png
│   └── check-site.mjs         # 构建后全站 HTML、链接、SEO、外链资源零依赖自检
├── public/
│   ├── favicon.svg            # 黄铜计时器与潮汐波纹站点图标
│   └── og.png                 # 自动生成的社交分享大图
└── src/
    ├── site.config.ts         # 全站唯一总配置（游戏名、工作室、平台、收款链接、表单、广告 ID）
    ├── content.config.ts      # 内容集合字段校验规则
    ├── content/
    │   ├── world/*.md         # 6 条世界观图鉴（地点 / 角色 / 机械装置，含高低潮双态证词与线索）
    │   ├── editions/*.json    # 3 档游戏版本定价（标准数字版 / 原声合集 / 编号布面典藏盒）
    │   ├── devlog/*.md        # 4 篇开发日志（支持 RSS 订阅与可选文末广告位）
    │   ├── press/*.json       # 4 组媒体记者一键复制模块（Fact Sheet / 一句话卖点 / 通稿 / 评测码申请）
    │   ├── faq.json           # 8 条常见问题折叠问答
    │   └── legal/*.md         # 隐私政策、服务条款（含直播授权）、退款与实体盒发货说明
    ├── components/            # 带 @block 标记的模块化组件
    ├── layouts/               # BaseLayout 与 LegalLayout
    ├── pages/                 # 全站路由（含 robots.txt、llms.txt、条件式 ads.txt、devlog/rss.xml）
    └── styles/global.css      # Tailwind v4 主题色、仪器边角刻度、320px 防溢出与潮汐动画变量
```

---

## 本地运行与构建自检

需要 **Node.js 22** 或更新版本：

```bash
npm install          # 安装依赖
npm run dev          # 启动本地开发预览
npm run og           # 修改 site.config.ts 的站名或口号后，重新生成 public/og.png
npm run check        # 运行 Astro + TypeScript 严格类型校验
npm run build        # 构建静态成品到 dist/
npm run check:site   # 校验 dist/ 的标题、唯一 h1、断链、外链属性与零第三方静态资源
```

---

## 收款链接、预约表单与可选广告怎么接

1. **版本直购按钮（`src/site.config.ts` -> `payments.links`）**
   - 默认留空时，`/editions/` 与首页三档版本的购买按钮会自动跳转到 `/contact/?edition=对应版本ID` 并自动预填预约留言。
   - 填上你的直购结账网址（`https://...`）后，`BuyButton.astro` 会自动切换成新窗口打开的外部结账链接。
2. **联系与评测码申请表单（`src/site.config.ts` -> `formEndpoint`）**
   - 默认留空时，访客点提交会自动组装结构化主题与正文，拉起访客本地邮件客户端发往 `site.email`。
   - 填上表单后端 POST 地址后，自动改为标准表单提交。
3. **开发日志可选谷歌广告（`src/site.config.ts` -> `ads`）**
   - `ads.adsenseClient` 留空时，全站 **零广告脚本**，且 **不生成 `/ads.txt`**。
   - 填入 `ca-pub-...` 与 `ads.slots.devlog` 后，开发日志正文底部会自动渲染广告位，并在构建时生成 `/ads.txt`。

---

## 上线前必换

正式发布到你自己的域名之前，请逐条核对并替换以下演示数据：

- [ ] **`src/site.config.ts` 基础信息**：将 `name`（示例 `Clockwork Harbor`）、`tagline`、`description`、`studio`（示例 `Saltglass Interactive Ltd.` 及虚构地址 `Northport, OR`）、`email` 与 `emails.*` 全部换成你真实的游戏/项目名称、团队信息与联系邮箱。
- [ ] **`src/site.config.ts` 正式网址 `url`**：把 `https://example.com` 改成你的正式域名（末尾不带斜杠）。网址还是 `https://example.com` 时，全站会自动输出 `noindex` 且 `robots.txt` 禁止搜索引擎抓取；换成真域名后重新构建会自动放开收录。
- [ ] **重新生成分享图**：改完 `site.config.ts` 后运行 `npm run og`，确保 `public/og.png` 显示的是你自己的游戏名、工作室名和卖点；同步替换 `src/components/Mark.astro` 与 `public/favicon.svg` 为你的标志。
- [ ] **世界观与角色设定（`src/content/world/*.md`）**：替换示例里的 6 条潮汐船闸地点、角色证词与装置档案；若你的游戏题材不同，可改写高低潮双态文案或调整 `DioramaSvg.astro` 插图。
- [ ] **版本定价与硬件配置表（`src/content/editions/*.json` 与 `src/pages/editions.astro`）**：把 `$19 / $27 / $68` 三档定价、包含内容、实体典藏盒物料清单以及最低硬件配置矩阵改成你真实的发行方案，并在 `site.config.ts` 填入真实结账链接（或保持留空走站内预订表单）。
- [ ] **媒体资料包（`src/content/press/*.json` 与 `src/pages/press.astro`）**：把一键复制的 Fact Sheet、一句话简介、120 词通稿、评测码申请模板以及直播配乐授权声明换成你的真实发行参数。
- [ ] **开发日志与团队介绍（`src/content/devlog/*.md` 与 `src/pages/about.astro`）**：删掉示例的 4 篇开发日志和 4 位虚构主创档案，换成你真实的开发进展与团队成员。
- [ ] **FAQ 与三份法律政策（`src/content/faq.json` 与 `src/content/legal/*.md`）**：核对隐私政策（`privacy.md`）、服务条款与直播许可（`terms.md`）、数字退款与实体周边发货条款（`refund.md`），确保与你的实际退款承诺一致。
- [ ] **部署配置（`wrangler.jsonc`）**：把 `"name": "clockwork-harbor"` 改成你的项目英文短横线名称，在终端环境变量设置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`（切勿写进仓库文件），最后运行 `npm run build && npm run check:site` 确认显示 `全部通过` 再执行 `npm run deploy`。
