# Monogram — 独立设计师、首席工程师与技术顾问个人主页模板

**Monogram** 是一套基于 **Astro 7 + Tailwind CSS v4** 构建的瑞士四栏网格个人索引站模板，专为独立产品系统设计师、首席/资深工程师（Principal / Staff Engineer）、兼职技术产品顾问（Fractional Advisor）、个人履历档案（Living CV）与深度技术长文笔记站打造。

内置 **Light（日光纸）/ Warm（档案棉纸）/ Dark（夜间书房）** 三态阅读纸张主题系统（首屏零闪烁恢复）、**五套随主题实时变色的生成式架构矢量图**、**顾问档期与全球时区（UTC-8 至 UTC+9）同步工作重叠计算器**，以及专为 `/cv/` 定制的 **一键打印 / 导出纯净黑白 PDF** 样式表。

> 示例站点中的人物 **Henrik Lind**、公司 **Henrik Lind Advisory AB**、过往客户系统（Kestrel Rail Ticketing、Vellum Ledger UI 等）、履历年份与顾问报价均为虚构演示内容，**上线前请务必全部替换为你自己的真实信息**。

---

## 快速开始

需要 **Node.js 22** 或更高版本：

```bash
npm install
npm run dev          # 本地开发预览
npm run og           # 修改 site.config.ts 姓名或定位后重新生成 public/og.png
npm run check        # Astro + TypeScript 类型检查
npm run build        # 生成静态成品到 dist/
npm run check:site   # 成品站全量自检（死链、外链安全、SEO、h1、无第三方资源）
npm run deploy       # 构建并部署到 Cloudflare Workers 静态资源
```

---

## 目录与核心文件

- `src/site.config.ts`：全站唯一核心配置文件（姓名、单字徽标缩写、定位、正式域名、所在城市与 UTC 时区、档期状态、三种顾问合作方案与报价、收款链接、表单接收地址、可选 AdSense 广告 ID）。
- `src/content/work/*.md`：代表作与架构案例档案（生成 `/work/` 与 `/work/<slug>/`）。
- `src/content/notes/*.md`：长文专栏笔记（生成 `/notes/`、`/notes/<slug>/` 与 `/notes/rss.xml`）。
- `src/content/cv.json`：结构化职业履历条目（驱动 `/cv/` 页面及一键打印 PDF 排版）。
- `src/content/now.json`：动态近况账本（驱动 `/now/` 页面：当前重点、季度空档、在读书单、日常工具）。
- `src/content/faq.json`：顾问合作常见问题（驱动首页与 `/advisory/` 折叠问答及 `FAQPage` 结构化数据）。
- `src/content/legal/*.md`：隐私政策（`privacy.md`）、服务条款（`terms.md`）、改期与退款说明（`refund.md`），正文支持 `{{site.name}}`、`{{site.email}}`、`{{site.url}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换。

---

## 上线前必换

正式发布到你自己的域名之前，请逐条核对并清理以下内容：

1. **核心身份与正式域名（`src/site.config.ts`）**
   - 将 `name`、`tagline`、`description`、`email`、`emails.*` 改为你自己的姓名、一句话定位与真实联系邮箱。
   - 将 `url` 从 `'https://example.com'` 改为你的正式域名（例如 `'https://yourdomain.com'`，末尾不带斜杠）。**注意：`url` 仍为 `https://example.com` 时，全站会自动输出 `noindex` 且 `robots.txt` 禁止搜索引擎抓取；换成正式域名后自动放开收录。**
   - 修改 `principal`（所在城市、`utcOffset` 时区偏移、`localWorkStart` / `localWorkEnd` 工作时段、从业年限）与 `company`（法定主体或工作室名称、地址），顾问时区重叠计算器会自动按你的新时区重算全球重叠窗口。
   - 修改 `advisoryFormats` 中的三种顾问服务名称、交付物清单、报价与下个可预约日期；如有在线收款链接（如 Stripe Payment Link），填入 `payments.links`，留空则自动优雅跳转到带参数预填的 `/contact/` 咨询单。
   - 修改 `social` 中的外部主页链接；如有表单后端地址填入 `formEndpoint`（留空默认调用访客邮件客户端发送结构化咨询单）。
2. **重新生成分享图与替换徽标**
   - 改完 `src/site.config.ts` 后运行 `npm run og` 更新 `public/og.png`。
   - 按你的姓名首字母更新 `src/components/Mark.astro` 与 `public/favicon.svg`。
3. **项目案例与长文笔记（`src/content/work/` 与 `src/content/notes/`）**
   - 删除所有虚构演示案例（`kestrel-rail-ticketing.md` 等）与示例文章，替换为你真实参与或获授权公开的项目与原创文章。
4. **个人履历、近况与问答（`src/content/cv.json`、`now.json`、`faq.json`）**
   - 将 `cv.json` 中的工作经历、教育背景与顾问履历全部改为你的真实履历（切勿保留任何演示机构名）。
   - 更新 `now.json` 的近况和 `faq.json` 的合作问答。
5. **关于页与法律合规条款（`src/pages/about.astro` 与 `src/content/legal/*.md`）**
   - 将 `src/pages/about.astro` 中的个人背景介绍改为你的真实经历。
   - 核对 `privacy.md`、`terms.md`、`refund.md` 中的适用法律辖区、数据保留周期与退改规则，确保与你实际执业承诺一致。
6. **Cloudflare 部署名称（`wrangler.jsonc`）**
   - 将 `wrangler.jsonc` 中的 `"name": "monogram"` 改为你的站点英文小写连字符名称，再执行 `npm run build && npm run check:site` 确认零错误后部署上线。

---

## 许可证

MIT License · Copyright (c) 2026 Eastsoft Inc.
