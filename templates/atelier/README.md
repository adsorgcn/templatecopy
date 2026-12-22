# atelier：设计开发工作室、外包机构与独立顾问接单模板

## 这是什么站

一套瑞士建筑制图与红线批注风格（Architect’s Redline Sheet）的工作室与技术顾问接单官网。示例品牌叫 **Plumbline**（虚构，设在苏黎世和蒙特利尔的 9 人产品工程、设计系统与转化率工作室，口号 *“Work measured twice, shipped once”*）。

整站不做空洞的口号展示，而是把接单转化做成了两件能直接上手操作的工具：

1. **红线对照放大镜（Redline Loupe）**：放在首页首屏和每一篇客户案例详情页顶部。访客拖动 T 字尺滑块（或点 `Before` / `50-50 Split` / `Shipped`），就能把上线后的工程架构图剥开，对比改造前的痛点红线草图，三个核心业绩指标（如结账完成率 `+38.4%`、首屏加载 `3.4s → 0.8s`、回本周期 `19 days`）会随滑块实时切换。
2. **工期与报价游标尺（Live Scope & Timeline Caliper）**：放在首页和价格页。访客勾选需要的交付模块（品牌与设计系统、营销官网、产品 UI 冲刺、转化与埋点）、切换合作节奏（固定范围冲刺 / 包月驻场顾问），页面会自动从下周一开始排出一张按周拆解的交付时间表、算出价格区间，并把选好的范围带进 `/contact/` 询盘表里自动填好需求草稿。

配套页面齐全：首页、可按方向筛选的案例集（`/work/` 与详情页）、服务能力（`/services/` 与详情页）、价格与对比表（`/pricing/`）、工程手记专栏（`/journal/`、文章页与 `/journal/rss.xml`）、关于与合伙人名录（`/about/`）、结构化接单询盘页（`/contact/`）、隐私政策（`/privacy/`）、合作条款（`/terms/`）、退款与取消政策（`/refund/`）以及 404 页。所有插画和头像纹章都是内联生成式建筑矢量图（SVG），零图库照片、零外部字体或脚本请求。示例文字为英文，方便直接做海外接单或跨境开发业务，也可改成中文。

## 适合拿来赚什么钱

- **接固定范围项目（Fixed-Scope Sprint）与包月顾问（Retainer）**：用清晰的服务边界、按周交付节奏和自助报价游标尺筛掉预算不匹配的无效咨询，让客户带着选好的模块和预算来聊。
- **卖标准化诊断服务（Productized Audit）与付费咨询（Paid Discovery）**：价格页和结尾行动区的按钮直接读 `src/site.config.ts` 里的 `payments.links`（粘上你在收款平台生成的在线结账链接）和 `bookingUrl`（付费预约日历链接）；填上链接就能直接收诊断费或定金，留空时自动优雅退回到 `/contact/?scope=...` 询盘表单。
- **技术专栏吃搜索流量与广告**：`/journal/` 的深度技术文章支持自动生成 RSS 和结构化数据；在 `src/site.config.ts` 填上 `ads.adsenseClient` 后，文章底部自动开启广告位并生成 `/ads.txt`（留空则全站不输出一行广告代码）。

## 本地看效果

电脑上装好 Node.js 22.23.4 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（通常是 `http://localhost:4321`）。修改配置或内容文件后页面会自动热更新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：工作室名字、口号、简介、正式域名、联系邮箱、公司主体与地址、当前档期余量（`availability`）、顶部公告条、导航、页脚、收款链接（`payments.links`）、预约链接（`bookingUrl`）、表单后端地址（`formEndpoint`）、广告账号（`ads`）全在这一处。**先改这个文件。** 当 `url` 还是 `https://example.com` 时，整站默认 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。
- `src/content/`：所有业务内容，一条内容一个文件：
  - `src/content/work/*.md`：客户案例（含客户名、行业、周期、3 个前后对比指标、红线批注要点、客户证言与正文）。首页首屏演示默认取排序第一的案例。
  - `src/content/services/*.md`：服务项目（含费用区间、周期、交付物清单、按周推进表与正文）。
  - `src/content/scopes.json`：自助报价游标尺的四个可勾选模块、周数、价格上下限、包月折算价及每周交付物。
  - `src/content/plans/*.json`：价格页三档合作方案（`id` 对应 `site.config.ts` 里 `payments.links` 的键名）。
  - `src/content/compare.json`：价格页方案对比表；`src/content/faq.json`：首页与价格页常见问题。
  - `src/content/journal/*.md`：工程手记文章；`src/content/team/*.json`：团队成员与几何纹章配置。
  - `src/content/legal/*.md`：隐私、合作条款、退款政策（支持 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换）。
- `public/favicon.svg` 与 `src/components/Mark.astro`：网站图标与左上角工作室徽标。改完 `site.config.ts` 的站名和口号后运行 `npm run og`，会自动用本地字体轮廓重新生成分享图 `public/og.png`。
- `src/styles/global.css`：顶部的 `@theme` 定义了图纸底色、墨色、朱砂红线色和三种本地字体，详细设计规范见 `DESIGN.md`。

## 怎么加一条内容

复制同目录下现有的一个文件，改文件名（文件名就是网址 slug）和字段即可：

- 新案例：`src/content/work/你的案例名.md` → `/work/你的案例名/`，`plate` 可选 `checkout-flow`、`token-grid`、`latency-pipe`、`funnel-arch`、`type-specimen`、`cad-elevation` 六种建筑矢量图板之一。
- 新服务：`src/content/services/你的服务名.md` → `/services/你的服务名/`。
- 新文章：`src/content/journal/新文章.md` → `/journal/新文章/`，`author` 填 `src/content/team/` 下的成员文件名。

字段漏填或格式不对时，`npm run build` 会明确提示具体文件名和字段名。

## 上线前必换

**重要提醒：** 模板里的 Plumbline 工作室以及所有客户名称、业绩提升百分比、加载耗时、客户证言、合伙人履历、报价和公司地址，100% 是为了演示编造的虚构示例。上线前必须逐条替换成你自己的真实信息，拿不出真实数据的模块请直接删掉或改成如实描述，绝不能把虚构案例和假证言原样发到线上：

- **工作室规模与累计数据**：
  - `src/site.config.ts` 里的 `company`（法定公司名 `Plumbline Studio Ltd.`、苏黎世与蒙特利尔双城地址、成立年份 `2021`、`teamSize: 9`）、`availability`（`Q2 2027`、`2 fixed-scope slots open`）和 `announcement` 档期通告。
  - `src/pages/index.astro` 首屏下方的四格成绩条（`38+` 固定范围交付、`0.8s` 中位 LCP、`19–34d` 回本周期、`9 / 9` 资深合伙人）以及前 90 天合作节奏文案。
  - `src/pages/about.astro` 里的四格工作室事实（成立年份、9 人编制、双时区、每季度最多 4 个并行客户）和正文介绍。
- **四个虚构客户案例与客户证言**：
  - `src/content/work/` 下的四篇案例（`Kestrel Freight Systems`、`Verveil Clinical Labs`、`Monolith Parametric`、`Solstice Grid Co.`），包括它们的数字（`+38.4%`、`3.4s → 0.8s`、`19 days`、`−74%`、`290ms → 36ms`、`+29.1%`、`2.6×` 等）和四位虚构高管姓名与证言（`Hendrik van der Berg`、`Dr. Solène Marchand`、`Matthias Lindner`、`Evelyn Taggart`）。首页首屏红线演示、首页精选案例、首页客户证言区和 `/work/` 全部读取这里。只能放获得客户授权的真实案例与真证言；刚起步还没有公开案例时，可改成你自己的自研项目实测记录。
- **服务报价、套餐金额与自助游标尺**：
  - `src/content/services/*.md` 四项服务的费用区间（`$18,000 – $32,000`、`$20,000 – $38,000`、`$24,000 – $46,000`、`$4,800 fixed`）与交付承诺（如无条件质保、WCAG 2.2 AA、亚秒级 LCP）。
  - `src/content/plans/*.json` 三档价格（`$4,800` 诊断、`$28,000` 冲刺、`$14,500/月` 驻场）与 `src/content/compare.json` 对比表（如“45 天内签约全额抵扣诊断费”“30 天免费质保”），价格会同步写入 `Service` 结构化数据。
  - `src/content/scopes.json` 里四个模块的周数、价格上下限和包月单价，以及 `src/pages/contact.astro` 预算下拉框里的金额档位、首页与结尾 `CtaBand.astro` 里提到的 `$4,800` 诊断按钮文案。
  - `src/site.config.ts` 里的 `payments.links` 和 `bookingUrl` 默认留空，上线收款前填上你自己的真实收款/预约链接，并核对 `payments.currency` 和 `payments.symbol`。
- **常见问题承诺**：
  - `src/content/faq.json` 里的六条问答（不按小时收费、全额抵扣规则、中途换需求规则、100% 知识产权归属等），这些同时会输出为 `FAQPage` 结构化数据，必须与你的真实合同一致。
- **团队成员与文章署名**：
  - `src/content/team/*.json` 六位合伙人与工程师（`Kaspar Vogel`、`Mireille Chénard`、`Lukas Brenner`、`Nadia Khoury`、`Tomas Halvorsen`、`Claire Desrosiers`）全是虚构人物；独立开发者接单可以删成只剩你自己一个人。
  - `src/content/journal/*.md` 四篇英文技术文章的 `author` 署名与文中性能预算数字，改成你自己的文章与署名。
- **外部链接、联系方式与分享图**：
  - `src/site.config.ts` 里的 `email`、`emails` 和 `social`（目前是 `*.example.org` 占位地址）换成你的真实邮箱和主页（没有的删掉）。
  - `scripts/make-og.mjs` 里右侧示意框上的示例数字（`+38.4%`、`3.4s -> 0.8s`）和底部城市字样（`ZURICH · MONTREAL`），按你的业务改完后运行 `npm run og` 更新 `public/og.png`。
- **法律与退款条款**：
  - `src/content/legal/` 下的 `privacy.md`（日志保留 14 天、账务保留 7 年）、`terms.md`（30 天质保、赔偿上限、瑞士苏黎世与加拿大魁北克适用法律）和 `refund.md`（开工前 48 小时退全款、第 1 周退出退 70%、包月提前 15 天取消）均为演示范本，上线前务必按你所在司法管辖区和真实合同改写。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（如 `https://yourdomain.com`，末尾不带斜杠），再发布到 Cloudflare Workers 静态资源（`wrangler.jsonc` 已配好）：

1. 登录 Cloudflare：在本机终端运行 `npx wrangler login` 授权；若在无浏览器的远程环境，到 Cloudflare 后台 **Account API tokens** 页面点 **Create Token**，选用 **Edit Cloudflare Workers** 模板生成令牌，并复制 Account ID，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进代码文件）。
2. 把 `wrangler.jsonc` 里的 `"name": "atelier-site"` 改成你的英文小写项目名（单词用连字符连接）。
3. 依次运行构建、自检和发布：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会检查每一页的标题、描述长度、`<h1>` 唯一性、站内死链、外链新窗口属性、零外部资源加载以及必备法律页面，输出 `全部通过` 后再部署。

绑定正式域名：域名已在同一 Cloudflare 账号下时，可在 `wrangler.jsonc` 中加入 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后再运行 `npm run deploy`，或直接在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中添加 Custom Domain。

如果你用 AI 助手帮你改站和上线，直接让它读根目录的 `AGENTS.md` 即可。
