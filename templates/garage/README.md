# garage：新能源汽车与综合汽修工坊、四轮定位精洗与透明工单接单模板

## 这是什么站

一套德国工业维修手册与打孔夹板工单风格（Clipped Workshop Job-Card Ledger）的独立汽修厂与本地技术服务门店官网。示例品牌叫 **BaySeven**（虚构，拥有 7 个标准化独立工位的高压新能源 EV/混动诊断、3D 光学四轮定位、制动液压与无尘镀晶工坊，口号 *“Independent EV and mechanical workshop. Every bolt and hour on the job card”*）。

除了独立新能源汽车专修厂、燃油车综合保养中心、轮胎定位门店与汽车精洗镀晶工作室外，这套明码标价的工单架构同样可以直接改成**公路自行车精修工坊、商用暖通空调（HVAC）维保站、咖啡机/家电维修中心或摩托车改装店**。

整站围绕车主和车队最关心的“怕被乱加项目、怕隐形辅料费、怕修坏高压系统”痛点，做成了直接可算、可约、可验的透明账本：

1. **车型动力与明码工单自助计算器（Job-Card Builder）**：放在首页和 `/job-card/`。车主先选动力类型（`400V/800V 纯电`、`双电机混动`、`燃油旅行/轿车`、`轻型商用厢式货车`——自动切换对应工位工时单价、油液技术标准与扭矩基准），再多选维保工序（年度全检与 OBD 遥测、制动液沸点置换、四轮光学激光定位、高压电池冷却液与 1,000V 绝缘测试、漆面铁粉去污与硅氧烷镀晶），右侧**打孔盖章工单**实时列出标准工时（如 `1.8 hrs × $115/hr`）、原厂级配件耗材金额、固定环保废液处理费（明确标注 `$0 hidden %` 零百分比隐形辅料加价）、总落地价、预计交车时间（如 `Same-Day 16:30 Pickup`）以及最近空余工位时段，并一键同步进下方的交车预约单。
2. **工业维修手册生成式矢量原理图（WorkshopSchematicSvg）**：全站零图库照片、零真实车企商标，包含四轮激光倾角/前束几何图、800V 动力电池介电冷却循环与绝缘节点图、制动盘端面跳动千分表测量图、7 工位车间平面图、热泵冷媒回路图与 42 区超声波漆膜截面图。

页面完整齐全：首页（`/`）、自助工单计算与购前检测定金预约页（`/job-card/`）、六大专修工位列表与技术规范详情页（`/services/` 与 `/services/[slug]/`）、B2B 本地物流与企业车队维保方案页（`/fleet-care/`，支持 `5–40` 台车 SLA 对比表与折叠问答）、车主养护与检测技术通报专栏（`/guides/`、详情页与 `/guides/rss.xml`）、技师高压资质与校准仪器台账（`/about/`）、联系与 24 小时密码钥匙柜交车指南（`/contact/`）、隐私与诊断数据政策（`/privacy/`）、质保与工单书面授权条款（`/terms/`）、定金取消与退款政策（`/refund/`）以及 404 页。

## 适合拿来赚什么钱

- **接高客单价私家车透明维保、四轮定位与精洗镀晶**：用清晰的标准工时、扭矩记录承诺和“旧件留箱备查”打消车主对独立修理厂的顾虑，把搜索流量直接转成带完整工单的到店预约。
- **收二手车购前全检（Pre-Purchase Inspection）与专检工位定金**：`/job-card/#deposits` 上的 96 项举升机与高压电池健康度购前检测（`$240`）、1 小时示波器故障诊断（`$135`）和四轮激光定位专位（`$165`）通过 `BuyButton.astro` 读取 `src/site.config.ts` 里的 `payments.links`；填上你在收款平台生成的结账链接即可在线收定金锁工位，留空时自动隐藏在线付款按钮并引导填写下方交车预约表。
- **签本地 B2B 物流车队与公司车月结维保协议（5–40 台车）**：`/fleet-care/` 用锁死工时费、次日早 07:30 5 吨重型举升机优先权、按车架号预备易损件和月结 Net-30 账单吸引长期稳定现金流。
- **技术通报专栏吃长尾搜索流量与广告**：`/guides/` 的养车干货自带结构化数据与 RSS；在 `src/site.config.ts` 填上 `ads.adsenseClient` 后自动在文末开启广告位并生成 `/ads.txt`（留空则全站零广告脚本）。

## 本地看效果

电脑安装 Node.js 22 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端显示的本地地址（默认 `http://localhost:4321`）即可实时预览。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：门店品牌名、一句话口号、简介、正式域名、接车邮箱、门店电话、营业时间与 24 小时钥匙柜说明、工位状态提示、环保处理费金额、导航、页脚、定金收款链接（`payments.links`）、表单接收后端地址（`formEndpoint`）、广告 ID（`ads`）全集中在此处。**先改这个文件。** 当 `url` 仍为 `https://example.com` 时，全站自动输出 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。
- `src/content/`：所有业务数据与文章，一条内容一个文件：
  - `src/content/drivetrains.json`：自助工单计算器第 1 步的四种车型/设备类别、工时单价、对应工位、油液标准与配件系数。
  - `src/content/operations.json`：自助工单计算器第 2 步的五项可选维保工序、标准工时、配件金额与扭矩/计量说明。
  - `src/content/deposits.json`：`/job-card/` 页三档固定费用专检/购前检测项目（`id` 对应 `site.config.ts` 中 `payments.links` 的键名 `ppi`、`diagnostic`、`alignment`）。
  - `src/content/services/*.md`：六大工位服务部门（高压新能源诊断、保养手册定保、四轮激光定位、制动液压、热泵空调、漆面去污镀晶）。
  - `src/content/fleet-plans.json` 与 `src/content/fleet-sla.json`：`/fleet-care/` 页三档企业车队方案与 SLA 对比表。
  - `src/content/guides/*.md`：四篇车主技术通报文章。
  - `src/content/technicians/*.json` 与 `src/content/equipment.json`：`/about/` 页技师资质名录与车间校准计量仪器台账。
  - `src/content/faq.json`：首页、工单页与车队页折叠常见问题（同步输出 `FAQPage` 结构化数据）。
  - `src/content/legal/*.md`：隐私、质保与工单授权条款、定金退款政策（支持 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换）。
- `public/favicon.svg` 与 `src/components/Mark.astro`：门店图标与左上角徽标。改完 `site.config.ts` 的站名和口号后运行 `npm run og`，即可用本地字体轮廓重新生成 `public/og.png` 分享图。
- `src/styles/global.css`：顶部 `@theme` 定义了工单纸底色、车间水泥灰、扳手钴蓝与安全黄印章配色，完整设计规范见 `DESIGN.md`。

## 怎么加一条内容

复制同目录下已有文件，改文件名（文件名即网址 slug）和字段即可：

- 新增专修项目：`src/content/services/你的项目名.md` → `/services/你的项目名/`，`schematic` 可选 `camber-alignment`、`hv-coolant-loop`、`rotor-micrometer`、`bay-floor-plan`、`heatpump-manifold`、`ceramic-cross-section` 六种维修手册原理图之一。
- 新增养车技术通报：`src/content/guides/新通报.md` → `/guides/新通报/`，`author` 填 `src/content/technicians/` 下的技师文件名，`relatedService` 填对应服务文件名。

字段缺失或类型不符时，`npm run build` 会直接指出具体文件名与字段名。

## 上线前必换

**重要提醒：** 模板里的 **BaySeven** 门店、公司主体、温哥华地址、电话、工时单价、质保年限、技师姓名与证书编号、仪器校准有效期以及车队 SLA 承诺，100% 是为了演示编造的虚构示例（且严格剔除了任何真实汽车品牌、轮胎机油品牌和诊断仪商标）。上线前必须逐条替换成你门店的真实信息，没有的项目请如实删减，严禁把虚构资质、假校准台账或做不到的质保承诺原样发到线上：

- **门店主体、地址、电话与营业时间**：
  - `src/site.config.ts` 里的 `name`、`company.legalName`（`BaySeven Mechanical & High-Voltage Workshop Ltd.`）、`company.address`（温哥华工业园虚构地址）、`company.founded`（`2019`）、`company.bays`（`7`）、`company.hours`（含 24/7 Bay 01 密码钥匙柜描述）、`phone`（`+1 (555) 014-7700`）、`email`、`emails` 以及顶部 `announcement` 通告。
  - `src/pages/index.astro` 首屏四格车间指标（`7 Bays`、`±0.01°`、`0.00` 隐形辅料费、`24 Mo` 质保）和 `src/pages/contact.astro` 右侧院门限高（`4.4 m`）及 5 吨举升机说明。
- **工时单价、配件价格、定金与环保费**：
  - `src/content/drivetrains.json` 四类车型的工时费（`$135/hr`、`$125/hr`、`$115/hr`、`$120/hr`）、油液规格与扭矩数值。
  - `src/content/operations.json` 五项维保工序的标准工时（`0.8 – 2.4 hrs`）与配件耗材价（`$18 – $115`），以及 `src/site.config.ts` 里的 `bayStatus.environmentalFee`（`$8`）和货币符号 `payments.currency` / `payments.symbol`。
  - `src/content/services/*.md` 六大服务部门的起步价（`$130 – $285`）、周转时间与质保承诺。
  - `src/content/deposits.json` 三项专检/购前检测价格（`$240`、`$135`、`$165`）及抵扣规则；需要在线收定金时，在 `src/site.config.ts` 的 `payments.links` 填入你自己的真实收款链接。
- **企业车队方案与 SLA 承诺**：
  - `src/content/fleet-plans.json` 与 `src/content/fleet-sla.json` 里的三档车队工时单价（`$118`、`$112`、`$106`）、48 小时/次日早 07:30 响应承诺、代步车数量与 Net-30 账期条件，务必与你实际签的车队维保合同一致。
- **技师名录、证书编号与仪器校准台账**：
  - `src/content/technicians/*.json` 五位技师（`Callum Vance`、`Soren Lindqvist`、`Marta Kowalski`、`Darius Thorne`、`Elena Rostova`）及其 `CERT-HV4-1904` 等证书号均为虚构人物；上线前换成你店内真实技师或店主本人信息。
  - `src/content/equipment.json` 七台计量测试设备的标准、公差与校准有效期（`2027-06` 至 `2027-12`），必须改成你车间真实拥有的设备与实测校准记录。
- **技术通报署名、外部链接与分享图**：
  - `src/content/guides/*.md` 四篇英文技术通报可保留作技术科普参考，但需把 `author` 改成你替换后的真实技师 ID，并核对文中检测标准与你门店实际工艺一致。
  - `src/site.config.ts` 里的 `social`（目前为 `https://*.example.org/...` 占位外链）改成你真实的地图主页、视频号或行业协会页面（没有的直接删掉对应项）。
  - 修改 `scripts/make-og.mjs` 右侧示意工单上的示例工时费与定位精度文案后，运行 `npm run og` 重新生成 `public/og.png`。
- **质保、授权与退款法律条款**：
  - `src/content/legal/` 下的 `privacy.md`（账单保留 7 年、购前报告保留 180 天）、`terms.md`（24 个月 / 40,000 公里质保、超 5 个工作日 `$35/天` 停车保管费、高压电池热失控安全隔离条款）与 `refund.md`（提前 24 小时全额退定金、定制编程件 50% 定金规则）均为演示范本，上线前必须按你所在地区法规与门店实际政策改写。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（如 `https://yourdomain.com`，末尾不带斜杠），再部署到 Cloudflare Workers 静态资源（`wrangler.jsonc` 已配好）：

1. 登录 Cloudflare：在本机终端运行 `npx wrangler login` 网页授权；若在无浏览器的远程服务器环境，到 Cloudflare 后台 **Account API tokens** 页面点 **Create Token**，选用 **Edit Cloudflare Workers** 模板创建令牌并复制 Account ID，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（严禁写进任何代码文件）。
2. 把 `wrangler.jsonc` 里的 `"name": "garage-site"` 改成你的英文小写项目名（单词用连字符连接）。
3. 依次运行构建、自检和发布：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会自动核验所有生成页面的标题、描述长度、唯一 `<h1>`、站内链接有效性、外链新窗口属性、零第三方外部资源加载以及必备政策页，输出 `全部通过` 后再部署上线。

绑定正式域名：域名已在同一 Cloudflare 账号下时，可在 `wrangler.jsonc` 中加入 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后再运行 `npm run deploy`，或在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中添加 Custom Domain。

如果你用 AI 助手帮你改站和发布，直接让它阅读本目录的 `AGENTS.md` 即可。
