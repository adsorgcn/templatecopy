# fleet：豪车跑车租赁、海岸游艇日租与越野露营车包车模板

## 这是什么站

一套欧洲车身制造厂规格台与英国赛车绿风格（Coachbuilder Specification Plinth & British Racing Green）的高端自驾租车、海岸游艇包船与越野露营车租赁官网。示例品牌叫 **Grandtour**（虚构，在苏黎世、日内瓦、昂蒂布与卑尔根设有交付机库和码头滑道，口号 *“Touring coupes, electric wagons and coastal cruisers, handed over full”*）。

整站摒弃了租车行业常见的“同组或相似车型”套路与库存网图，改用精密工程规格表和一台可直接上手算价的交互式计价台来承接高客单预订：

1. **正交侧视工程蓝图（`VehicleProfileSvg.astro`）**：全站六款车型与游艇（双门 GT 轿跑、中置敞篷跑车、800V 纯电猎装旅行车、800V 全地形电驱 SUV、4x4 越野宿营车、42 英尺海岸日间游艇）全部由内联正交侧视矢量图绘制，自带总长（LOA）、轴距/船宽（Wheelbase / Beam）、续航/航速与行李舱容积标尺，零图库照片、零外部资源请求。
2. **多日租期与礼宾附加项实时计价器（`CharterTariffCalc.astro`）**：放在首页首屏下方与 `/reserve/` 预订台顶部。访客切换车队级别与具体底盘/船体型号时，正交工程蓝图与座位数/床位数/行李容积即时联动；拖动 `1–21 天` 租期滑块（自动套用 `7 天以上 -12%` 与 `14 天以上 -22%` 长途折扣）、选择每日里程/海里额度（`250 km/天`、`450 km/天`、`不限里程`）并勾选礼宾服务（停机坪/码头直送、玻璃轮胎螺旋桨零免赔保障、车顶雪板箱/尾甲板橡皮艇），页面会实时算出折后日租、可退还预授权押金与最终开走/离港总价，并一键同步到预订申请单。

配套页面齐全：首页（`/`）、支持按四大类别筛选的完整车队船队名录（`/fleet/` 与每台车/船的详情规格页 `/fleet/[slug]/`）、四条多日自驾与海岸巡航路书（`/routes/`，含逐日里程、海拔/水深与超充/泊位补给表）、年度里程与包船会员卡（`/club/`，接入 `BuyButton.astro` 在线收款链接、320px 安全横向对比矩阵与折叠问答）、实时计价与留车询盘页（`/reserve/`）、路线与整备手记专栏（`/journal/`、文章详情页与 `/journal/rss.xml`）、车库与四大交付基地介绍（`/about/`）、礼宾与调度联系页（`/contact/`）、隐私与车载遥测政策（`/privacy/`）、驾驶员/船长年龄资质与保险免赔条款（`/terms/`）、定金取消与大风天气顺延政策（`/refund/`）以及 404 页。示例文字为英文，方便直接经营跨境自驾、游艇包船或高端出行租赁，也可随时改成中文。

## 适合拿来赚什么钱

- **高客单自驾租车、商务接驳车队、游艇日租与房车包车定金**：访客在计价器里选好具体车型、天数、里程包与零免赔保障后，提交 `/reserve/` 结构化预订清单，你核对档期后即可发送定金账单锁车锁船。
- **卖年度里程通行证与家庭/企业包年会员卡（Seasonal Club Passes）**：`/club/` 页面的三档会员卡按钮通过 `BuyButton.astro` 直接读取 `src/site.config.ts` 里的 `payments.links`；填入你在收款平台生成的结账链接即可在线收年费，留空时自动退回到 `/reserve/?pass=...#inquiry` 会员申请表。
- **自驾路书与装备专栏吃搜索长尾流量与广告**：`/journal/` 的高山山口路况、冬季电车续航与游艇锚泊指南自带 RSS 与结构化数据；在 `src/site.config.ts` 填上 `ads.adsenseClient` 后，文章末尾自动启用广告位并生成 `/ads.txt`（留空则全站零广告代码）。

## 本地看效果

电脑上装好 Node.js 22.23.4 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（通常是 `http://localhost:4321`）。修改配置或内容文件后页面会自动热更新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：品牌名、口号、简介、正式域名、调度邮箱、公司主体与交付基地列表、当季运营状态（`dispatch`）、顶部通告条、导航、页脚、计价币种与符号（`payments.currency` / `payments.symbol`）、会员卡在线收款链接（`payments.links`）、表单 POST 接口（`formEndpoint`）、广告发布商 ID（`ads`）全在这一处。**先改这个文件。** 当 `url` 还是 `https://example.com` 时，整站默认输出 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。
- `src/content/`：所有车队、路线、会员卡与专栏内容，一条内容一个文件：
  - `src/content/vehicles/*.md`：车辆与游艇档案（含代号、级别、正交蓝图轮廓 `profile`、基础日租 `dailyRate`、预授权押金 `securityHold`、最低驾龄与驾照/船长证要求、交付基地、尺寸标尺、分组技术参数表、6 项满油/满电交车清单与正文）。首页、`/fleet/` 和实时计价器全部自动读取这里。
  - `src/content/routes/*.md`：多日自驾与海岸巡航路书（含推荐配对车辆、天数、总里程/海里、最高海拔/锚地水深、逐日分段补给表与领队提示）。
  - `src/content/passes/*.json`：`/club/` 三档年度会员通行证（`id` 对应 `site.config.ts` 里 `payments.links` 的键名）。
  - `src/content/compare.json`：`/club/` 会员权益对比矩阵；`src/content/faq.json`：首页、会员页与预订页折叠问答。
  - `src/content/journal/*.md`：路线与技术手记文章；`src/content/crew/*.json`：基地负责人、船长与技师名录。
  - `src/content/legal/*.md`：隐私与车载遥测、租车/包船年龄与保险条款、定金退款与天气顺延政策（支持 `{{site.name}}`、`{{site.email}}`、`{{site.reservations}}`、`{{site.legal}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换）。
- `public/favicon.svg` 与 `src/components/Mark.astro`：网站图标与左上角徽标。改完 `site.config.ts` 的品牌名和口号后运行 `npm run og`，会自动用本地静态字体轮廓重新生成分享图 `public/og.png`。
- `src/styles/global.css`：顶部的 `@theme` 定义了阳极银灰底色、展台浅灰、黑曜石墨色、英国赛车绿和本地字体变量，详细设计规范见 `DESIGN.md`。

## 怎么加一条内容

复制同目录下现有的一个文件，改文件名（文件名就是网址 slug）和字段即可：

- 新车型或船型：`src/content/vehicles/你的车型名.md` → `/fleet/你的车型名/`，`profile` 可选 `coupe`、`roadster`、`ewagon`、`suv`、`camper`、`daycruiser` 六种正交侧视蓝图之一；保存后会自动出现在 `/fleet/` 与实时计价器中。
- 新路线：`src/content/routes/你的路线名.md` → 自动渲染在 `/routes/#你的路线名`。
- 新文章：`src/content/journal/新文章.md` → `/journal/新文章/`，`author` 填 `src/content/crew/` 下的成员文件名。

字段漏填或格式不合规范时，`npm run build` 会直接提示具体文件名和字段名。

## 上线前必换

**重要提醒：** 模板里的 Grandtour 品牌、六款虚构车型与游艇型号、日租金与押金数字、四处欧洲机库/码头地址、四条路书、会员卡权益以及技师/船长姓名，100% 是为了演示编造的虚构示例（不含任何真实车企、船厂或租车公司商标）。上线前必须逐条替换成你自己的真实车队、真实报价和真实合同条款，绝不能把虚构车辆、假地址或未核实的保险承诺原样发到线上：

- **公司主体、车队规模与四大交付基地**：
  - `src/site.config.ts` 里的 `company`（法定名称 `Grandtour Charter & Coachworks Ltd.`、苏黎世与昂蒂布地址、成立年份 `2019`、`fleetCount: 34` 以及苏黎世、日内瓦、昂蒂布、卑尔根四个基地）、`dispatch` 和 `announcement` 通告。
  - `src/pages/index.astro` 首屏的四格交车指标（`98–100%` 满油满电、`−22%` 14 天折扣、`12 min` 停机坪交接、`4 Hubs`）以及四条交车标准文案。
  - `src/pages/about.astro` 里的四处机库/码头详细门牌地址、34 台自有资产统计和 5.5 mm 轮胎花纹承诺，以及 `src/pages/contact.astro` 右侧的 VHF 72 频道呼叫说明。
- **六台虚构车型/游艇及技术规格、日租与押金**：
  - `src/content/vehicles/` 下的六个文件（`Valkyr GT-4`、`Kestrel S2 Spyder`、`Nordkapp E-Wagon`、`Boreal EX-7 All-Road`、`Alpenglow Camper L2`、`Solstice 42 Daycruiser`），包括它们的基础日租（`€410` 至 `€1,480`/天）、预授权押金（`€2,500` 至 `€5,000`）、最低年龄（25/26/28 岁）、驾照/ICC 船长证要求、功率续航数字和 6 项交车检查表。请全部替换为你实际运营的真实车型/船型、真实租金与真实准驾要求。
- **实时计价器折扣档位、里程加价与附加服务费**：
  - `src/components/CharterTariffCalc.astro` 里的多日折扣系数（7 天 `-12%`、14 天 `-22%`）、每日里程包加价（`450 km/天 +€65`、`不限里程 +€140`）和三项礼宾服务单价（机场/码头直送 `+€240`、零免赔保障 `+€55/天` 且押金减半、车顶雪板箱/橡皮艇 `+€35/天`），以及 `src/lib/util.ts` 里的 `tariffTiers` 系数，务必与你的真实计价规则一致。
- **年度会员卡价格、对比矩阵与收款链接**：
  - `src/content/passes/*.json` 三档会员卡价格（`€4,900`、`€10,800`、`€21,500`）与包含天数/里程池，以及 `src/content/compare.json` 里的异地还车、免费船长天数与押金减免条款（会同步输出为结构化报价数据）。
  - `src/site.config.ts` 里的 `payments.currency`、`payments.symbol` 和 `payments.links`（默认留空，正式收款前填入你自己的在线结账链接）。
- **四条多日路书与专栏文章、团队名录**：
  - `src/content/routes/*.md` 四条瑞士山口、法国超充走廊、挪威峡湾与地中海航线路书，换成你服务区域的真实推荐路线。
  - `src/content/crew/*.json` 四位虚构负责人与船长技师（`Henrik Lindqvist`、`Camille Vasseur`、`Matteo Bellini`、`Astrid Solberg`）以及 `src/content/journal/*.md` 四篇英文技术手记，换成你的真实团队与原创文章。
- **常见问题与三份法律保险条款**：
  - `src/content/faq.json` 里的七条承诺（保证锁死具体车架号不换同组车、当场释放预授权、异地跨国绿卡等）。
  - `src/content/legal/` 下的 `privacy.md`（车载 GPS 与海事 AIS 数据规则）、`terms.md`（最低驾龄、船长资质、保险免赔额上限、允许行驶国别与风力等级限制）和 `refund.md`（25% 定金、14 天前全额退款、6 级风免费改期或全退）均为演示范本，上线前务必按你所在地法规与真实保险保单逐条改写。
- **联系方式、外部链接与分享图**：
  - `src/site.config.ts` 里的 `email`、`emails` 和 `social`（目前为 `*.example.org` 占位链接）改成你的真实邮箱和主页（没有的直接删掉）。
  - 检查 `scripts/make-og.mjs` 右侧与底部的折扣和基地字样（`ZURICH · GENEVA`、`ANTIBES · BERGEN`），改完后运行 `npm run og` 重新生成 `public/og.png`。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（如 `https://yourdomain.com`，末尾不带斜杠），再发布到 Cloudflare Workers 静态资源（`wrangler.jsonc` 已配好）：

1. 登录 Cloudflare：在本机终端运行 `npx wrangler login` 授权；若在无浏览器的远程环境，到 Cloudflare 后台 **Account API tokens** 页面点 **Create Token**，选用 **Edit Cloudflare Workers** 模板生成令牌，并复制 Account ID，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进代码文件）。
2. 把 `wrangler.jsonc` 里的 `"name": "fleet-site"` 改成你的英文小写项目名（单词用连字符连接）。
3. 依次运行构建、自检和发布：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会逐页检查标题、描述长度、`<h1>` 唯一性、站内死链、外链新窗口属性、零外部资源加载以及必备法律页面，输出 `全部通过` 后再部署。

绑定正式域名：域名已在同一 Cloudflare 账号下时，可在 `wrangler.jsonc` 中加入 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后再运行 `npm run deploy`，或直接在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中添加 Custom Domain。

如果你用 AI 助手帮你改站和上线，直接让它读本目录的 `AGENTS.md` 即可。
