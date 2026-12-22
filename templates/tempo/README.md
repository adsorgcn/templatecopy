# tempo：力量健身房、普拉提核心床工作室与小班体能训练馆模板

## 这是什么站

一套瑞士球场粉笔线与赤陶竞速风格（Swiss Gym Floor Chalk & Terracotta Velocity）的力量训练馆、普拉提核心床（Reformer）工作室与小班体能俱乐部官网。示例品牌叫 **Iron & Cadence**（虚构，设在美国波特兰的四分区小班训练馆，口号 *“Measured strength, reformer mobility and coached small groups”*）。

整站彻底避开传统健身房常见的“全黑荧光绿鸡血风”和外部笨重预约弹窗，把转化核心做成了两件访客当场就能交互测算的工具：

1. **7 天实时课表筛选器（Interactive 7-Day Timetable Filter）**：放在首页首屏下方与 `/schedule/` 课表页。访客按训练方向（杠铃力量 `Barbell Strength`、核心床脊柱灵活度 `Reformer Mobility`、二区有氧体能 `Zone-2 Conditioning`、冷热对比恢复 `Recovery Lab`）、时间段（早间 / 午间 / 晚间）和星期筛选 18 节小班团课，实时查看剩余名额（如 `3 / 10 spots left`）、带课教练、四位节奏处方码（如 `TEMPO 3-1-1-0`、`SPRINGS 2R+1B`）与训练分区（`Bay A`–`Bay D`），点预约直接把所选场次带入 `/contact/` 体验课预约单。
2. **周训练频次保本计算器（Weekly Cadence Break-Even Calculator）**：放在首页、课表页与 `/memberships/` 会员卡页。访客拖动 `1–5 次/周` 滑块（或点加减步进按钮），实时对比单次体验（`$34`）、10 次卡（`$280` 折 `$28/节`）、月度 8 次卡（`Cadence 8` `$184/4周`）与不限次俱乐部卡（`Unlimited Club` `$248/4周`）的单节折算价与每月立省金额，自动高亮当前频次最划算的一档。

全站页面齐全：首页（`/`）、7 天课表与开放训练时段（`/schedule/`）、6 大 12 周周期训练课程（`/programs/` 与详情页 `/programs/[slug]/`）、5 位全职教练资历与排课（`/coaches/`）、会员卡与次卡对比矩阵（`/memberships/`）、训练与运动生理专栏（`/journal/`、文章页与 `/journal/rss.xml`）、场馆与器材分区介绍（`/about/`）、`$34` 体验课预约与运动风险知情表单（`/contact/`）、隐私政策（`/privacy/`）、场馆使用条款与运动免责声明（`/terms/`）、退款与停卡冻结政策（`/refund/`）以及 404 页。所有器材立面图、场馆平面图和教练徽章均为本地生成式 SVG 矢量图，零图库照片、零外部字体或第三方脚本请求。

## 适合拿来赚什么钱

- **卖周期小班会员卡（月卡 / 4 周自动续费卡）与次卡（10 次卡、单次体验课）**：`/memberships/` 的 `BuyButton.astro` 和保本计算器行动按钮直接读取 `src/site.config.ts` 里的 `payments.links`；粘上你在收款平台生成的结账链接即可在线收款，留空时自动退回到 `/contact/?tier=...` 预填询盘预约单。
- **收付费首节体验课（如 `$34` Intro Trial）并顺畅转正**：课表上的 `Reserve spot` 按钮支持在 `site.config.ts` 填入第三方排课系统地址 `bookingUrl`，留空则自动跳到本站 `/contact/?session=...` 收集访客意向场次与伤病史（Par-Q）。
- **运动科学与康复专栏吃长尾搜索与广告**：`/journal/` 文章页自动输出 `Article` 结构化数据与 RSS 订阅源；在 `src/site.config.ts` 填上 `ads.adsenseClient` 后，文章末尾自动开启谷歌广告位并生成 `/ads.txt`（默认留空时全站零广告代码）。

## 本地看效果

电脑上装好 Node.js 22 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（通常是 `http://localhost:4321`）。修改配置或内容文件后页面会自动热更新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：场馆名称、口号、简介、正式域名、前台与教练邮箱、公司主体、场馆地址、营业时间、四个训练区名称（`company.bays`）、顶部周期开班公告、导航、页脚、排课预约链接（`bookingUrl`）、会员卡与次卡收款链接（`payments.links`）、表单接收地址（`formEndpoint`）、广告账号（`ads`）全集中在这里。**第一步先改这个文件。** 当 `url` 还是 `https://example.com` 时，整站默认输出 `noindex` 且 `robots.txt` 禁止抓取；换成你的正式域名后自动放开收录。
- `src/content/`：所有课程、排课、教练、会员卡与政策内容，结构清晰：
  - `src/content/sessions.json`：周一至周日的团课排课表（星期、时间、时间段分组、课程名、对应训练项目、模态分类、带课教练、所在分区、节奏处方码、剩余名额与人数上限）。
  - `src/content/programs/*.md`：6 门训练课程体系（含器材清单、训练收益、12 周分阶段进阶计划与方法论正文）。
  - `src/content/coaches/*.json`：5 位教练档案（含资质证书、专长方向、师生配比上限、执教年限、几何徽章样式与简介）。
  - `src/content/tiers/*.json`：4 档会员卡与次卡价格（`id` 对应 `site.config.ts` 里 `payments.links` 的键名，保本计算器也直接读取这里的价格、包含节数与加购单价）。
  - `src/content/compare.json`：会员权益对比矩阵；`src/content/faq.json`：首页、课表页与会员页折叠问答。
  - `src/content/journal/*.md`：训练与生理学专栏文章。
  - `src/content/legal/*.md`：隐私政策、场馆条款与运动免责告知（`terms.md`）、退款与停卡政策（`refund.md`），正文支持 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换。
- `public/favicon.svg`、`src/components/Mark.astro` 与 `scripts/make-og.mjs`：场馆图标、左上角杠铃片徽标与社交分享图生成脚本。改完 `site.config.ts` 后运行 `npm run og`，自动用本地静态字体轮廓重新生成 `public/og.png`。
- `src/styles/global.css`：顶部的 `@theme` 定义了球场粉笔底色、水泥灰、深铁墨色、赤陶红和三种本地字体，详见 `DESIGN.md`。

## 怎么加一条内容

复制同目录下现有的一个文件，改文件名（文件名就是网址 slug）和字段即可：

- 新训练项目：`src/content/programs/你的课程名.md` → `/programs/你的课程名/`，`plate` 可选 `barbell-rack`、`reformer-carriage`、`hr-cadence`、`floor-bays`、`kettlebell-arc`、`contrast-breath` 六种矢量器材图纸之一。
- 新教练：`src/content/coaches/教练拼音或英文名.json` → 自动出现在 `/coaches/` 并可在课表与文章中引用。
- 新专栏文章：`src/content/journal/文章名.md` → `/journal/文章名/`，`author` 填 `src/content/coaches/` 下的教练文件名。

字段漏填或枚举值不符时，`npm run build` 会直接指出具体文件和字段名。

## 上线前必换

**重要提醒：** 模板里的 **Iron & Cadence** 俱乐部以及场馆地址、营业时间、5 位教练姓名与学历资质、18 节团课排期与余位、会员卡定价、桑拿冰浴配置和免责条款，100% 是为了演示编造的虚构示例。正式上线前必须逐项替换为你场馆的真实信息，没有的设施（如桑拿冰浴或核心床）务必如实删改，绝不能把虚构教练资历、虚假器材配置或演示地址原样发布：

- **场馆主体、地址与场地规模**：
  - `src/site.config.ts` 里的 `company`（法定公司名 `Iron & Cadence Athletic Club Ltd.`、波特兰地址 `Bay 04, 1140 NW Flanders St, Portland, OR`、成立年份 `2022`、营业时间、`bays` 四个训练分区与 `coachCount: 5`）、`floorStatus`（`Cycle 14`、`1:10 barbell · 1:8 reformer cap`）以及 `announcement` 顶部通告。
  - `src/pages/index.astro`、`src/components/HomeHero.astro` 与 `src/pages/about.astro` 里的场馆面积（`6,400 sq ft`）、人数上限（`1:10` / `1:8`）、`18` 节周课表与四大训练区硬件描述（10 张橡木举重台、8 台核心床、风阻划船/滑雪机、88°C 雪松干蒸房与 6°C 冷水池）。
  - `src/pages/schedule.astro` 里的自主开放训练时段（Open-Platform Windows）和迟到 7 分钟禁入、提前 12 小时取消等场馆规则。
- **7 天排课表与 6 大课程体系**：
  - `src/content/sessions.json` 里的 18 节课程时间、带课教练、所在分区和示例剩余名额（`spotsLeft`）。
  - `src/content/programs/*.md` 下的 6 门课程说明、器材清单与 12 周训练计划，按你馆内真实开设的团课或私教项目改写。
- **教练团队姓名与资质证书**：
  - `src/content/coaches/*.json` 里的 5 位虚构教练（`Marcus Vance`、`Elena Rostova`、`Devon Okafor`、`Sora Takahashi`、`Callum Hendriks`）及其学位、认证头衔和执教年限；单人工作室可删减至只保留真实教练。
  - `src/content/journal/*.md` 4 篇运动科学文章的作者署名与正文内容。
- **会员卡价格、收款链接与常见问题承诺**：
  - `src/content/tiers/*.json` 四档价格（`$34` 单次、`$280` 十次卡、`$184` 月度 8 次卡、`$248` 不限次卡）及承诺（如“7 天内办卡全额抵扣 `$34` 体验费”“每年免费停卡 4–8 周”），以及 `src/content/compare.json` 对比表和 `src/content/faq.json` 问答（同步写入 `Offer` 和 `FAQPage` 结构化数据）。
  - `src/site.config.ts` 的 `payments.links`、`bookingUrl`、`formEndpoint`、`payments.currency` 和 `payments.symbol`，上线前填好真实收款/排课链接与币种。
  - `src/pages/contact.astro` 右侧入场须知里的防滑袜售价（`$12`）与示例手机号占位符。
- **邮箱、社交外链与分享图**：
  - `src/site.config.ts` 里的 `email`、`emails` 和 `social`（目前为 `*.example.org` 占位链接）换成真实联系方式与社交主页。
  - `scripts/make-og.mjs` 底部的 `PORTLAND TRAINING HOUSE`、`10 ATHLETES MAX`、`18 WEEKLY BLOCKS` 等字样改完后，运行 `npm run og` 重新生成 `public/og.png`。
- **运动免责声明（Waiver）与退款停卡条款**：
  - `src/content/legal/` 下的 `terms.md`（含运动伤害风险自担声明、孕妇及心血管禁忌提示、美国俄勒冈州适用法律）、`refund.md`（28 天扣款周期、提前 7 天取消、12 小时晚取消扣次或 `$14` 违约金）与 `privacy.md` 仅为英文演示范本，上线前务必按你所在国家/地区法律和场馆真实会员合同核改。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（如 `https://yourdomain.com`，末尾不带斜杠），再发布到 Cloudflare Workers 静态资源（`wrangler.jsonc` 已配好）：

1. 登录 Cloudflare：在本机终端运行 `npx wrangler login` 授权；若在无浏览器的远程环境，到 Cloudflare 后台 **Account API tokens** 页面点 **Create Token**，选用 **Edit Cloudflare Workers** 模板生成令牌，并复制 Account ID，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进代码文件）。
2. 把 `wrangler.jsonc` 里的 `"name": "tempo-site"` 改成你的英文小写项目名（单词用连字符连接）。
3. 依次运行构建、自检和发布：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会逐页检查标题、描述长度、`<h1>` 唯一性、站内死链、外链新窗口属性、零第三方资源请求以及必备法律页面，输出 `全部通过` 后再部署。

绑定正式域名：域名已在同一 Cloudflare 账号下时，可在 `wrangler.jsonc` 中加入 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]` 后再运行 `npm run deploy`，或直接在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中添加 Custom Domain。

如果你用 AI 助手帮你改站和上线，直接让它读根目录的 `AGENTS.md` 即可。
