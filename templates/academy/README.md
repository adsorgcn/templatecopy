# Academy — 大学院系、独立理工/设计学院、博士实验室与开放学术出版社模板

`academy` 是一套面向 **大学系所、独立工程与建筑设计学院、博士研究实验室（Research Lab）以及开放获取学术专著出版社（Open Academic Press）** 的 Astro 7 静态网站模板。视觉采用「欧洲理工学院学术专著（European Polytechnic Monograph）」风格，全站字体、矢量建筑平面与有限元网格插图、交互式学分与净学费计算器、一键 `BibTeX` / `APA` 引文复制器全部本地自托管，零外部 CDN 依赖。

示例品牌 **Helvetia Institute**（`Helvetia Institute of Computation & Spatial Systems`）以及站内所有学位课程、教授姓名与履历、开放技术专著、DOI 编号（`10.5555/hi.*`）、公开学术报告与校区地址均为 100% 虚构演示内容。

---

## 快速开始

环境要求：**Node.js 22.12+**。

```bash
# 1. 安装依赖
npm install

# 2. 本地开发预览
npm run dev

# 3. 修改 src/site.config.ts 的名称或口号后，重新生成 1200x630 分享图 public/og.png
npm run og

# 4. 类型检查、构建静态站点并运行成品站自检
npm run check
npm run build
npm run check:site
```

---

## 核心功能与页面结构

- **首页 (`/`)**：理工专著风非对称首屏（含校区双四合院与龙门机械臂大厅矢量总图）、5 套本硕博与暑期高管课程卡片、交互式 **ECTS 学分规划与奖学金净学费计算器**、开放技术专著精选、教授席位与近期学术报告会、招生折叠问答。
- **学位与课程目录 (`/programs/` 与 `/programs/[slug]/`)**：支持对比表横滑浏览、各学期必修与工作坊模块学分表、实验室设施清单及教学方法论正文。
- **开放学术专著出版社 (`/research/`、`/research/[slug]/` 与 `/research/rss.xml`)**：每篇专著带编号、虚构演示 DOI、作者与实验室、摘要、**一键切换 `BibTeX` / `APA` 引用格式复制与 `.bib` 下载组件 (`CitationBox.astro`)**、可选文末谷歌广告位 (`AdSlot.astro`) 以及标准 RSS 订阅源。
- **教授与研究员名录 (`/faculty/`)**：展示席位教授、博士毕业院校、办公室与答疑时间、研究方向及是否招收博士生，点击可直接跳往联系页并自动带入教授姓名。
- **公开学术报告与答辩日历 (`/events/`)**：展示公开讲座（Colloquium）、博士论文答辩、开放工作室日与研讨会，支持一键预约席位。
- **招生、奖学金与净学费计算 (`/admissions/`)**：完整交互式学分/净学费计算器、各轮次申请截止日期表、通过 `BuyButton.astro` 读取 `site.payments.links` 的申请费/暑期高管班学费/纸质合订本订阅按钮，以及原生 `<details>` 折叠常见问题。
- **学院章程与合规页 (`/about/`、`/contact/`、`/privacy/`、`/terms/`、`/refund/`、`404`)**：联系表单自动读取计算器、席位教授、活动或收费项 URL 参数预填内容；配置了 `formEndpoint` 时走 POST 提交，留空时自动唤起结构化 `mailto:` 邮件。

---

## 上线前必换

正式发布到你自己的域名之前，请逐条核对并替换以下演示数据：

1. **站点配置 (`src/site.config.ts`)**：
   - 把 `name`、`tagline`、`description`、`company.legalName`、`company.address`、`company.founded`、`company.hours` 改成你真实的院系、实验室或教育机构信息。
   - 把 `url` 从 `'https://example.com'` 改成你的正式域名（末尾不带斜杠，例如 `'https://cs-lab.yourdomain.edu'`）。**注意：只要 `url` 还是 `https://example.com`，全站会自动输出 `noindex` 且 `robots.txt` 禁止搜索引擎抓取；改成正式域名后重新构建即可自动放开收录。**
   - 把 `email` 和 `emails.{admissions,press,legal}` 改成真实联系邮箱（不需要的分栏邮箱留空 `''` 即可自动隐藏）。
   - 把 `social[]` 里的 `*.example.org` 演示外链换成你自己的代码库、预印本库或社交主页。
   - 如需在线收申请费、暑期短课定金或纸质专著订阅费，在 `payments.links` 填入真实收款链接（如 Stripe Payment Link）；留空时按钮会自动跳转到 `/contact/?item=...` 方便访客索取对公转账或发票信息。
   - 如需接入表单后端，在 `formEndpoint` 填入接收 POST 的接口地址；如需展示 AdSense 广告，填入 `ads.adsenseClient` 与 `ads.slots.monograph`（留空则全站零第三方广告脚本且不生成 `/ads.txt`）。
2. **重新生成分享图与替换徽标**：
   - 改完 `src/site.config.ts` 后运行 `npm run og` 更新 `public/og.png`；按需修改 `src/components/Mark.astro` 与 `public/favicon.svg`。
3. **交互式学分与学费计算器 (`src/components/CurriculumAndAidPlanner.astro`)**：
   - 将组件顶部的 `tracks`（学制、总学分、本地与国际生学费、材料费）、`labs`（选修实验室名称与学分）以及 `grants`（奖学金减免档位）改为你机构的真实标准。
4. **替换全部演示内容 (`src/content/`)**：
   - `src/content/programs/*.md`：替换为你真实的学位项目、培训班或研究方向，删除虚构课程。
   - `src/content/research/*.md`：替换为你真实的论文、技术报告或专著，**务必替换全部演示 DOI（`10.5555/hi.*`）及 `*.example.org` 复现链接**。
   - `src/content/faculty.json`：替换为真实导师、研究员姓名、职称、办公室与简介，**严禁保留任何虚构人名与虚构学历**。
   - `src/content/events.json` 与 `src/content/faq.json`：替换为真实讲座排期与招生问答；同时更新 `src/pages/admissions.astro` 中的截止日期与收费卡片金额。
   - `src/content/legal/*.md`（`privacy.md`、`terms.md`、`refund.md`）：根据你所在司法辖区的教育、退费与隐私法规核对修订。

---

## 部署到 Cloudflare Workers

1. 编辑 `wrangler.jsonc`，将 `"name"` 改为你的项目英文标识（小写字母加连字符）。
2. 在终端环境变量中配置 `CLOUDFLARE_API_TOKEN`（使用 `Edit Cloudflare Workers` 权限模板）和 `CLOUDFLARE_ACCOUNT_ID`，**切勿将密钥写入代码仓库**。
3. 运行一键构建与发布：

```bash
npm run deploy
```

上线后在 Cloudflare Workers 后台绑定自定义域名，并访问 `/robots.txt` 与 `/sitemap-index.xml` 确认收录状态正常。
