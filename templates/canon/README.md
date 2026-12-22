# Canon — 品牌规范手册、设计系统与媒体资产门户模板

`canon` 是一套面向 **企业品牌视觉规范（Brand Guidelines）、设计系统治理门户（Design-System Governance Portal）、Design Tokens 浏览器与新闻媒体素材中心（Press Kit Hub）** 的 Astro 7 + Tailwind CSS v4 原创静态网站模板。

内置演示品牌 **Northstar Manual**（服务于虚构的轨道与海港渡轮运营商 **Meridian Transit**），采用深色展览级品牌手册视觉、无第三方依赖的生成式矢量图板、可实时计算 WCAG 2.1 对比度的双色实验室、徽标 `1.5×` 安全区卡尺压力测试器，以及一键导出 Tailwind v4 `@theme` / W3C Design Tokens JSON / 行内 SVG 的交互工作台。

## 本地开发与校验命令

需要 **Node.js 22.12+**。

```bash
npm install          # 安装依赖
npm run dev          # 启动本地开发预览
npm run og           # 修改 site.name 或 site.tagline 后重新生成 public/og.png
npm run check        # 运行 Astro + TypeScript 严格类型检查
npm run build        # 构建生产静态文件到 dist/
npm run check:site   # 成品站全量自检（链接、h1、SEO、外链新窗口、零外部资源）
npm run deploy       # 构建并部署到 Cloudflare Workers 静态资源
```

## 目录结构

- `src/site.config.ts`：全站唯一基础配置入口（品牌名、口号、正式域名、部门邮箱、公司信息、导航、商业授权收款链接、表单接收地址、可选 AdSense 广告 ID）。
- `src/styles/global.css`：Tailwind v4 `@theme` 颜色与字体变量（自托管 `Fraunces Variable`、`Inter Variable`、`JetBrains Mono Variable`）。
- `src/components/BrandGovernanceLab.astro`：核心交互工作台（8×8 双色 WCAG 2.1 相对亮度对比度计算器 + 实时导视牌预览 + 徽标 `1.5×` 安全卡尺开关 + 一键复制代码/SVG）。
- `src/components/IdentitySpecimenSvg.astro`：四套原创生成式矢量图板（徽标几何作图网格、车站月台发车牌、票卡与列车涂装比例网格、四格错误用法警示卡）。
- `src/content/`：
  - `tokens/*.json`：8 个核心色彩与材质色号（`MT-Coat 01`–`08`）。
  - `kits/*.json`：4 套免费媒体与开发下载包（对应 `public/kits/` 下的静态文件）。
  - `licenses/*.json`：3 档商业合作伙伴 UI / 建筑导视 CAD / 车船涂装 OEM 授权方案（由 `BuyButton.astro` 读取 `site.payments.links`）。
  - `voice/*.json`：5 条品牌文案与运营播报语态规范（正误对照）。
  - `changelog/*.md`：设计系统版本发布记录（自动生成 `/changelog/`、详情页与 `/changelog/rss.xml`）。
  - `legal/*.md`：隐私政策（`privacy`）、使用与品牌治理条款（`terms`）、商业授权与退款政策（`refund`）。

## 上线前必换

正式发布到公网前，请逐项核对并替换以下演示内容：

1. **`src/site.config.ts` 中的域名与基础身份**：
   - 将 `url` 从 `'https://example.com'` 改为你的正式域名（末尾不带斜杠）。保留 `https://example.com` 时，全站默认输出 `noindex, nofollow` 且 `robots.txt` 禁止收录；改为正式域名后自动放开收录并输出 Sitemap。
   - 替换 `name`、`tagline`、`description`、`email`、`emails`、`company`（法定主体名称、办公地址、成立年份、版本说明）以及 `social` 外部链接。
2. **重新生成社交分享图与替换徽标**：
   - 修改 `src/components/Mark.astro`、`public/favicon.svg` 与 `public/kits/` 中的演示矢量文件为你自己的品牌标志。
   - 运行 `npm run og` 更新 `public/og.png`。
3. **色板与 Design Tokens（`src/styles/global.css` 与 `src/content/tokens/*.json`）**：
   - 将示例的 `MT-Coat 01–08` 色值、色名与材质说明替换为你自己的品牌色板。注意：若在明黄/琥珀底色（如 `--color-saffron`）上排字，请保持使用深色墨水以保证 WCAG 对比度达标。
4. **媒体下载包与商业授权档位（`src/content/kits/*.json`、`public/kits/*`、`src/content/licenses/*.json`）**：
   - 替换 `public/kits/` 中的示例下载文件与 `kits/*.json` 中的文件说明及校验值。
   - 如需提供付费品牌授权或商业 UI/CAD 套件，在 `src/site.config.ts` 的 `payments.links` 填入真实结账链接（留空时按钮会自动跳转到 `/contact/?tier=对应ID` 走人工审核咨询单）。
5. **语态规范、更新日志与法律条款（`src/content/voice/`、`changelog/`、`legal/`）**：
   - 删除虚构的 **Meridian Transit** 车站、线路（`R1–R4`、`F1–F6`）与 Pier 14 地址，替换为你真实的品牌语态、设计系统更新记录和法律/退款条款。
6. **表单与可选广告配置**：
   - 在 `formEndpoint` 填入你的表单后端 POST 地址（留空则自动回退到访客本地邮件客户端 `mailto:`）。
   - 如需在版本日志详情页展示广告，填入 `ads.adsenseClient` 与 `ads.slots.changelog`（留空则全站零第三方广告脚本且不生成 `/ads.txt`）。
7. **构建与成品自检**：
   - 运行 `npm run check && npm run build && npm run check:site`，确认输出 **全部通过**。

## 部署到 Cloudflare Workers

1. 打开 `wrangler.jsonc`，将 `"name": "canon"` 改为你的项目英文短横线名称。
2. 在终端环境变量中配置 `CLOUDFLARE_API_TOKEN`（使用 *Edit Cloudflare Workers* 权限模板）与 `CLOUDFLARE_ACCOUNT_ID`（切勿写入任何代码文件）。
3. 运行 `npm run deploy` 完成构建与发布，随后在 Cloudflare 控制台为该 Worker 绑定自定义域名。

## 许可证

MIT License · Copyright (c) 2026 Eastsoft Inc.
