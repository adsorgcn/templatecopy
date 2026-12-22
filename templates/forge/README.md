# forge：外贸工厂、B2B 工业制造与硬件供应链出海模板

## 这是什么站

一套北欧工业产品手册与正交爆炸图风格（Technical Product Brochure & Orthographic Exploded Callouts）的外贸工厂、CNC 精密加工与 OEM/ODM 硬件出海官网。示例品牌叫 **Kestrel Works**（虚构主体 `Kestrel Industrial Co., Ltd.`，一家拥有 26 台五轴加工中心、走心机、慢走丝与真空压铸单元的精密外壳与密封执行器代工厂，口号 *“Precision CNC housings and sealed actuators, machined to print”*）。

整站摒弃了传统外贸站模糊的车间图库照片、虚假认证徽章和空洞的“联系客服报价”，把海外硬件采购工程师最看重的**图纸公差、爆炸拆解与阶梯批量核价**做成了一套能直接上手把玩的交互核心：

1. **正交爆炸图拆解检查器（Exploded Assembly Inspector）**：位于首页首屏、每一个产品规格页顶部以及 `/rfq/` 询盘台。访客点击或用键盘方向键切换工程图上的 `01`–`06` 号引出标号，矢量零件图会实时高亮对应子零件（如 `7075-T6 Billet Shell`、`FKM IP68 Dual-Lip Seal`、`Ceramic Bearing Seat`），并同步展示该部位的形位公差（`±0.008 mm`）、材质牌号与质检手段（三坐标扫描 / 氦质谱检漏）。
2. **实时起订量（MOQ）、工装摊销与交期核价器（Live MOQ & Lead-Time BOM Quoter）**：切换材质表面处理（`6061-T6 本色阳极`、`7075-T6 硬质黑阳极`、`316L 钝化不锈钢`）并拖动批量滑块（`25 件打样` → `250 件小批` → `1,000 件量产` → `5,000 件年度框架`），实时算出阶梯单价与降幅、工装治具 NRE 摊销（满 `2,500` 件自动免除）、Ex-Works 出厂交期、按合金比重动态折算的毛重与纸箱/熏蒸托盘数（切到 `316L` 不锈钢重量会自动按 `2.92×` 密度增长），并一键把完整 BOM 参数带入 `/rfq/?part=...&qty=...&finish=...` 自动预填询盘单！

配套页面完整覆盖 B2B 工业出海全链路：首页（`/`）、可按类别筛选的参考总成目录（`/products/`）与 6 张带一键复制/下载 `.txt` 规格书的产品详情页（`/products/[slug]/`）、机台设备清单与原材料牌号页（`/capabilities/`）、三坐标质检实验室与首件检验（FAI）样表页（`/quality/`）、多零件联动 BOM 询盘台与付费工程样品包页（`/rfq/`）、4 篇 DFM 可制造性设计工程指南（`/notes/`、文章页与 `/notes/rss.xml`）、工厂概况与工程师团队（`/about/`）、分部门外贸联络台（`/contact/`）、隐私与图纸保密政策（`/privacy/`）、供货商业条款（`/terms/`）、样品包与模具退款政策（`/refund/`）以及 404 页。全站所有工程图与纹章均为本地内联 SVG 矢量图，三种字体全部通过 Fontsource 本地打包，零外部资源请求。示例文案为英文，开箱即可用于欧美跨境工业获客，也可按需改为中文或多语种。

## 适合拿来赚什么钱

- **接外贸大宗询盘（Bulk RFQ）与 OEM/ODM 开模定制订单**：用透明的公差表、机台行程清单、首件三坐标样表和阶梯批量估算器建立工程信任，让海外采购带着明确的图纸格式（`STEP + 2D PDF`）、材质、批量和贸易术语（`EXW / FCA / DAP / DDP`）提交高意向询盘。
- **直接在线售卖付费工程样品包（Engineering Sample Kits）**：首页和 `/rfq/#sample-kits` 的三款实物样品箱直接读取 `src/site.config.ts` 里的 `payments.links`（可填入你在 Stripe Payment Links、PayPal 等收款平台生成的在线结账链接）；买家下单即可先买样品箱回实验室实测表面粗糙度和公差，后续大货满额全额抵扣；未填链接时按钮自动优雅回退到 `/rfq/?kit=...` 索取样品形式发票。
- **DFM 技术指南长尾搜索获客与可选广告变现**：`/notes/` 下的 CNC 壁厚设计、O 型圈沟槽计算、硬质阳极螺纹补偿等工程干货自带 `TechArticle` 结构化数据与 RSS；在 `src/site.config.ts` 填入 `ads.adsenseClient` 后，技术文章页自动启用广告位并生成 `/ads.txt`（留空则全站零广告代码）。

## 本地看效果

电脑安装 Node.js 22.23.4 或更新版本后，在本模板目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端显示的本地地址（默认 `http://localhost:4321`）即可实时预览。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：工厂品牌名、一句话定位、默认 SEO 描述、正式域名（`url`）、主邮箱与分部门邮箱（`emails.rfq` / `quality` / `logistics` / `legal`，留空即隐藏对应栏位）、法定公司名与厂房地址（`company`）、当前机台排期公告（`capacity` 与 `announcement`）、导航、页脚、三款样品包在线收款链接（`payments.links`）、询盘表单接收地址（`formEndpoint`）、广告 ID（`ads`）全部集中在这里。**第一步先改这个文件。** 当 `url` 仍为 `https://example.com` 时，整站自动输出 `noindex` 且 `robots.txt` 禁止抓取；换成正式域名后自动放开收录。
- `src/content/`：所有产品、机台、材料、样品包、案例、文章与条款，严格遵循“一条内容一个文件”：
  - `src/content/products/*.md`：6 款代表性加工件/总成（含图号 `partNo`、海关编码 `hsCode`、单件基准重量 `unitMassKg`、治具费 `nreUsd`、4 档阶梯价格与交期 `tiers`、6 个爆炸图引出部位 `callouts`、关键检验尺寸表 `dimensions` 与正文说明）。首页首屏默认展示排序第一的产品。
  - `src/content/kits/*.json`：3 款实物工程样品箱（`id` 对应 `site.config.ts` 中 `payments.links` 的键名）。
  - `src/content/machines/*.json`：车间设备清单（工段、型号、台数、行程、重复定位精度）。
  - `src/content/alloys/*.json`：常备原材料牌号与力学性能表。
  - `src/content/applications/*.json`：首页行业交付应用记录。
  - `src/content/notes/*.md`：DFM 可制造性设计工程文章；`src/content/team/*.json`：工程与质检负责人资料。
  - `src/content/faq/*.json`：首页与询盘页常见问题（自动生成 `FAQPage` 结构化数据）。
  - `src/content/legal/*.md`：`privacy.md`、`terms.md`、`refund.md` 三份商业与隐私条款（支持 `{{site.name}}`、`{{site.email}}`、`{{site.rfq}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换）。
- `public/favicon.svg`、`src/components/Mark.astro` 与 `scripts/make-og.mjs`：网站图标、左上角工厂徽标和社交分享图生成器。修改 `site.config.ts` 后运行 `npm run og`，会使用本地静态字体轮廓重新生成 `public/og.png`。
- `src/styles/global.css`：顶部 `@theme` 定义了阳极铝底色、碳钢墨色、工业钴蓝与紫铜公差色及三种本地字体，详细视觉规范见 `DESIGN.md`。

## 怎么加一条内容

复制对应子目录下已有文件，改文件名（即网址 slug）和字段即可：

- 新增产品或标准定制平台：`src/content/products/你的零件图号.md` → 自动生成 `/products/你的零件图号/` 规格页并接入 `/rfq/` 多零件核价下拉框；`drawing` 可选 `rotary-actuator`、`milled-enclosure`、`oring-gland`、`heatsink-array`、`planetary-gearhead`、`cmm-probe` 六幅正交工程图之一（也可在 `src/components/AssemblySvg.astro` 扩展你自己的产品 SVG）。
- 新增设备或材料：在 `src/content/machines/` 或 `src/content/alloys/` 下新建 `.json` 文件，`/capabilities/` 页面会自动汇总渲染。
- 新增 DFM 工程文章：`src/content/notes/文章名.md` → `/notes/文章名/`，`author` 填 `src/content/team/` 下的成员文件名。

如果字段漏填或类型不符，`npm run build` 会精确指出报错文件名和字段。

## 上线前必换

**重要提醒：** 本模板中的 **Kestrel Works**（`Kestrel Industrial Co., Ltd.`）以及所有图号、单价、工装费、机台数量、三坐标实测 Cpk 数字、客户应用项目、工程师姓名履历和港口地址，**100% 是为了演示编造的虚构示例**。上线前必须逐项替换为你工厂的真实能力与真实报价，没有的项目直接删掉，严禁把虚构产能、虚构检测指标或虚构客户案例原样发到线上：

- **工厂主体、厂房面积与产能数字**：
  - `src/site.config.ts` 中的 `company`（虚构主体 `Kestrel Industrial Co., Ltd.`、沿海园区与鹿特丹物流办地址、成立年份 `2014`、面积 `6,800 m²`、机台数 `26`）、`capacity`（`5-Axis Bay B2`、`9 business days`）与顶部 `announcement` 排期条。
  - `src/pages/index.astro` 首屏下方的四格工厂指标（`±0.005 mm` 重复精度、`9 – 12 days` 打样出货、`100% PMI + FAI`、`38 Countries` 出口国）。
  - `src/pages/about.astro` 里的成立时间、厂房面积、机台数、`92% Direct Export` 出口占比以及四条车间管理准则。
- **车间设备清单、工序公差表与材料库**：
  - `src/content/machines/*.json` 里的 6 组虚构设备型号与数量（8 台五轴 `KMC-500U`、6 台卧加 `KHC-630`、6 台车铣复合 `KTL-38Y`、3 台慢走丝 `KWE-400S`、3 台 450T 真空压铸机 `KDC-450V`、2 台桥式三坐标 `KCM-810`），务必改成你车间实际拥有的真实设备、真实行程与真实精度。
  - `src/components/CapabilityMatrix.astro` 的五类加工公差与交期表，以及 `src/pages/capabilities.astro` 里的五种表面处理膜厚与盐雾测试小时数、`src/content/alloys/*.json` 常备材料表。
- **六款示例产品、阶梯报价与核价系数**：
  - `src/content/products/*.md` 下的六款示例零件（`KW-408` 到 `KW-890`）及其海关 HS 编码、单重、NRE 治具费（`$650`–`$1,600`）、四档阶梯价格（如 `KW-408` 的 `$48.00 → $19.40`）和尺寸公差表；这些价格会同时写入页面的 `Product` / `AggregateOffer` 结构化数据。
  - `src/components/ExplodedQuoter.astro` 里的三种材质倍率与交期增幅（`6061-T6 1.00×`、`7075-T6 1.18× +2d`、`316L 1.62× +4d`）以及“满 `2,500` 件免除 NRE 治具费”的逻辑，必须按你工厂真实的材料损耗与报价公式调整。
- **三款工程样品包与收款链接**：
  - `src/content/kits/*.json` 的三款样品箱内容物、价格（`$190`、`$145`、`$85`）、发货时效（`24h` / `48h DDP`）与“首单满 250 件 100% 抵扣”承诺。
  - `src/site.config.ts` 的 `payments.links` 默认留空，正式收款前填入你自己的在线结账链接，并核对 `payments.currency` 与 `payments.symbol`。
- **质检实验室数据与首件 FAI 样表**：
  - `src/components/QualityLabBand.astro` 与 `src/pages/quality.astro` 中的检验流程（XRF 光谱、恒温 `20.0 ±0.5 °C` 三坐标室、`1×10⁻⁷ mbar·L/s` 氦质谱检漏仪）、8 行首件实测 `Cpk` 样表（`LOT KW-408-2611A`）以及四层海运 VCI 防锈包装标准，请按你质检室的实际仪器和包装规范如实改写。
- **四个虚构行业客户应用案例**：
  - `src/content/applications/*.json` 里的四个项目（`Northwind Oceanics`、`Vektor Motion Systems`、`Helios Field Robotics`、`Cairn Signalling`）及对应指标（`100% @ 30 bar`、`1.74 Cpk`、`−39.2%`、`−6.8 °C`）均为虚构；上线前换成经客户脱敏授权的真实交付案例或你自己的实测样件记录。
- **工程师团队、DFM 文章署名与常见问答**：
  - `src/content/team/*.json` 四位工程师（`Henrik Solberg`、`Mei-Lin Zhou`、`Arvid Lindqvist`、`Clara Vermeer`）均为虚构人物，换成你真实的工程、质检和外贸负责人（或合并为工程部署名）。
  - `src/content/notes/*.md` 四篇英文 DFM 指南与 `src/content/faq/*.json` 六条商务问答（含 `40% / 60%` 付款节点、`4 小时签 NDA`、模具所有权归客户等承诺），务必与你真实的销售合同一致。
- **联系方式、外部链接、分享图与法律条款**：
  - `src/site.config.ts` 里的 `email`、`emails`、`formEndpoint` 和 `social`（当前为 `*.example.org` 占位链接）改成真实邮箱、真实表单接口与真实社媒/目录主页（没有的删掉）。
  - `scripts/make-og.mjs` 右侧示意框上的交期（`9 Business Days`）、价格区间（`$48.00 -> $19.40`）和公差字样，按你的主打产品改完后运行 `npm run og` 更新 `public/og.png`。
  - `src/content/legal/` 下的 `privacy.md`（未成交图纸 90 天销毁、量产档案留存 7 年）、`terms.md`（报价有效期 30 天、原材料波动 `±8%` 调价、默认 `ISO 2768-mK`、到货 21 天检验期）和 `refund.md`（样品包 14 天退换、定制件开料前全退及超差免费重做条款）均为演示模板，上线前务必按你所在司法管辖区与外贸合同审定修改。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（如 `https://yourdomain.com`，末尾不带斜杠），运行一次 `npm run og`，然后发布到 Cloudflare Workers 静态资源（`wrangler.jsonc` 已配好）：

1. 登录 Cloudflare：在本机终端运行 `npx wrangler login` 网页授权；若在无浏览器的远程服务器或容器环境，到 Cloudflare 后台 **Account API tokens** 页面点 **Create Token**，选用 **Edit Cloudflare Workers** 模板创建令牌并复制 Account ID，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（严禁写进代码仓库文件）。
2. 把 `wrangler.jsonc` 里的 `"name": "forge-site"` 改成你的英文小写站点名（用连字符分隔）。
3. 依次运行构建、自检和部署：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会逐页校验 `<title>`、描述长度、唯一 `<h1>`、站内链接可达性、外链新窗口属性、零第三方外部资源加载及必备政策页，确认输出 `全部通过` 后再上线。

绑定正式域名：若域名已在同一 Cloudflare 账号下，可在 `wrangler.jsonc` 中添加 `"routes": [{ "pattern": "你的正式域名", "custom_domain": true }]` 后再执行一次 `npm run deploy`，或在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中直接绑定 Custom Domain。

如果你使用 AI 编程助手帮你改站和部署，直接让它阅读本目录根目录的 `AGENTS.md` 即可按工程步骤自动执行。
