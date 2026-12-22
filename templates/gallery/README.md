# gallery：当代美术馆、商业画廊、摄影画册与限量版画收藏空间模板

## 这是什么站

一套瑞士美术馆白盒子与展览海报风格（Swiss Kunsthalle White Cube & Poster Vermilion）的当代艺术馆、画廊、摄影师画册与限量版画印务室官网。示例品牌叫 **Northlight**（虚构，设在瑞士巴塞尔一栋 1928 年锯齿北向天窗织布厂改造而成的独立艺术馆与版画基金会 `Northlight Kunsthalle & Editions Trust`，口号 *“Works on paper, light and stone from the last twenty years”*）。

整站摒弃了普通网店的花哨阴影与圆角卡片，还原真实美术馆画册的留白、64mm 展签（艺术家、年代、媒材、厘米尺寸、馆藏编号）与两件可现场交互的看画工具：

1. **展墙灯光、1.75 米真人比例与装裱看画室（Viewing Room Console）**：放在首页、版画收藏页（`/collection/`）以及每一幅作品详情页（`/collection/[slug]/`）。藏家可以实时切换展墙环境光（`5500K 北向天窗自然光`、`3000K 暖色轨道射灯`、`45 lux 暗房放映厅`），开关作品旁的 **1.75 米观众剪影**（按 280 cm 展墙真实比例缩放，一眼看清 `140 × 110 cm` 巨幅暗房物影照片与 `42 × 30 cm` 棉浆盲压浮雕的真实体量差距），并在 **裸片典藏版画**、**白橡木悬浮框（+$220）** 与 **氧化黑铝博物馆框（+$290）** 之间实时换框计价、查看剩余版数（如 `Edition 14 of 30 available`）并一键下单或预约私享看画。
2. **交互式展厅建筑平面图（Gallery Floor Plan）**：放在参观页（`/visit/`），用精细建筑矢量图展示 `Rooms I–IV`、`Print Cabinet（版画柜室）`、`Reading Room（画册阅览室）` 与 `Courtyard（庭院）` 的北向采光、挑高、照度与 140 cm 无障碍平槛动线，点击任一空间即可查看当前展陈。

全站页面完整：首页、可按状态筛选的展览排期（`/exhibitions/` 含当前、预告、归档及展览详情页）、限量版画收藏室（`/collection/` 与单幅作品档案页）、策展与纸本修复专栏（`/essays/`、文章页与 `/essays/rss.xml`）、参观与分时门票页（`/visit/`）、赞助人与藏家会员页（`/membership/`）、场馆历史与策展团队页（`/about/`）、藏家预留与媒体联络页（`/contact/`，自动读取看画室选中的作品、画框和灯光参数预填表单）、隐私政策（`/privacy/`）、收藏与参观条款（`/terms/`）、退换装裱与运输政策（`/refund/`）以及 404 页。所有版画作品、馆员几何印记与平面图均为原创内联矢量图（SVG），零图库照片、零第三方 CDN 字体或脚本请求。

## 适合拿来赚什么钱

- **卖限量编号版画、摄影原作与定制装裱**：`/collection/` 与看画室直接读取 `src/site.config.ts` 里的 `payments.links` 和 `payments.framingUpcharge`。填上你的在线收款链接即可直接收款；留空时自动优雅跳转到 `/contact/` 并自动填好作品编号、所选画框和总价，方便画廊顾问一对一锁版跟进。
- **卖分时展览门票与私享策展导览**：`/visit/` 的普通票、学生长者优惠票与 8 人私享导览均接入 `payments.links`（留空退回联系页预约）。
- **收年度赞助人与藏家俱乐部会费（Patron Circle）**：`/membership/` 提供 `Friend`、`Print Patron`（含每年一幅专属签名限量版画）与 `Benefactor` 三档年费方案。
- **艺术评论与画册文章接广告或引流**：`/essays/` 自动输出结构化数据与 RSS；在 `src/site.config.ts` 填入 `ads.adsenseClient` 后自动在文章底部开启广告位并生成 `/ads.txt`（留空则全站零广告代码）。

## 本地看效果

电脑安装 Node.js 22.23.4 或更新版本后，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址（默认 `http://localhost:4321`）即可实时预览。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：画廊/美术馆名称、口号、简介、正式域名、各部门邮箱、机构主体与地址、开放时间、展季提示、导航、页脚、装裱加价（`payments.framingUpcharge`）、各作品/门票/会员收款链接（`payments.links`）、私享预约日历链接（`bookingUrl`）、表单接收地址（`formEndpoint`）以及可选广告账号（`ads`）集中在此。**先改这个文件。** 当 `url` 仍为 `https://example.com` 时，全站默认 `noindex` 且 `robots.txt` 禁止抓取；改成正式域名后自动放开收录。
- `src/content/`：所有展览、作品与文章，一条内容一个文件：
  - `src/content/exhibitions/*.md`：展览项目（`status` 支持 `Current`、`Upcoming`、`Archive`，含展厅号、起止日期、策展人、参展艺术家与展出作品关联）。
  - `src/content/works/*.md`：限量版画与艺术品（含馆藏编号、艺术家、籍贯年代、媒材、纸张规格、厘米宽高 `widthCm`/`heightCm`、总版数、剩余可售版数、裸片价格、收款键名与矢量画芯 `plate`）。
  - `src/content/essays/*.md`：策展评论与修复笔记；`src/content/curators/*.json`：策展人与修复师名录。
  - `src/content/tiers/*.json`：三档年度赞助人/藏家会员方案；`src/content/faq.json`：参观、收藏与会员折叠问答。
  - `src/content/legal/*.md`：隐私、收藏参观条款与退换运输政策（正文支持 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换）。
- `public/favicon.svg` 与 `src/components/Mark.astro`：网站图标与左上角馆徽。改完 `site.config.ts` 的名称和口号后运行 `npm run og`，即可用本地字体轮廓重新生成 `1200×630` 展览海报分享图 `public/og.png`。
- `src/styles/global.css`：顶部 `@theme` 定义展墙石灰白、洞石台座色、暗房黑、展签墨色与海报朱砂红，详细视觉规范见 `DESIGN.md`。

## 怎么加一条内容

复制同目录下现有的一个文件，改文件名（文件名即网址 slug）与字段即可：

- 新展览：`src/content/exhibitions/展览英文别名.md` → `/exhibitions/展览英文别名/`。
- 新藏品/版画：`src/content/works/作品英文别名.md` → `/collection/作品英文别名/`（矢量画芯 `plate` 可选 `chromatic-grid`、`basalt-fold`、`meridian-arc`、`paper-relief`、`eclipse-study`、`vertical-cadence`，也可在页面或组件中替换为你自己的实拍作品图）。
- 新文章：`src/content/essays/文章名.md` → `/essays/文章名/`。

字段漏填或类型不符时，`npm run build` 会直接指出具体文件名与字段名。

## 上线前必换

**重要提醒：** 模板中的 **Northlight** 艺术馆、巴塞尔地址、四场展览、六位艺术家与全部作品、四位策展与修复人员、版数价格及机构历史，100% 是为演示编造的虚构内容。正式上线前请逐项替换为你自己的真实画廊、艺术家与藏品信息，绝不把虚构艺术家、虚构馆藏编号或假版数原样发到线上：

- **机构信息、建筑历史与统计数字**：
  - `src/site.config.ts` 中的 `name`、`tagline`、`description`、`company`（法定名称 `Northlight Kunsthalle & Editions Trust`、巴塞尔地址 `Werkstrasse 48`、成立年份 `2016`、开放时间与天窗描述）、`season` 和 `announcement` 顶部公告。
  - `src/pages/index.astro` 首屏下方的四格场馆数据（`Rooms I–IV`、`5500K`、`6 Editions`、`Thu–Sun`）与 `src/pages/about.astro` 中的 1928 年织布厂改造故事、`720 m²` 面积、`1,800+` 藏书量等数字。
  - `src/components/FloorPlan.astro` 中的七个展厅/功能区平面布局、面积与无障碍门宽数据，按你的真实展厅平面修改（线上画廊或个人工作室不需要实体平面图时可移除该区块）。
- **六位虚构艺术家与六件限量版画作品**：
  - `src/content/works/*.md` 中的六件示例作品及虚构艺术家（`Soren Lindqvist-Voss`、`Kenji Takahashi-Kerr`、`Tamsin Vermeer-Hale`、`Maren Solvik-Holm`、`Clara Okafor-Brenner`、`Idris Vance-Moreau`）、馆藏编号（`NL-ED-*`）、版数（如 `14 of 30`）、尺寸与定价（`$780`–`$2,200`）。必须全部替换为你签约或自创的真实作品、真实版数与真实装裱规格。
  - `src/site.config.ts` 里的 `payments.framingUpcharge`（装裱加价 `$0 / $220 / $290`）与 `src/pages/collection/index.astro` 的装裱材质对比表（日本楮纸小麦淀粉铰接、99% 防紫外博物馆亚克力、工期天数），必须与你实际合作的装裱工坊一致。
- **四场虚构展览、策展团队与评论文章**：
  - `src/content/exhibitions/*.md` 四场展览排期、`src/content/curators/*.json` 四位策展人/修复师（`Dr. Astrid Halvorsen-Mey`、`Julian Vandevelde`、`Nadia Benali-Kors`、`Lukas Osterhagen`）以及 `src/content/essays/*.md` 四篇英文文章，全部换成你的真实展览、团队与文章。
- **门票、会员等级与收款链接**：
  - `src/pages/visit.astro` 的三档门票/导览价格（`$18`、`$10`、`$160`）与每周开放时间表。
  - `src/content/tiers/*.json` 与 `src/pages/membership.astro` 的三档会员权益、抵税金额说明及年度赠送版画承诺（若非公益免税机构，务必删掉免税收据表述）。
  - `src/site.config.ts` 中的 `payments.links`、`bookingUrl`、`formEndpoint`、`email`、`emails` 和 `social`（目前为 `*.example.org` 占位链接）换成真实地址；跑一次 `npm run og` 更新 `public/og.png`（并检查 `scripts/make-og.mjs` 中的副标题文字）。
- **常见问题与法律政策**：
  - `src/content/faq.json` 的八条问答（会同步写入 `FAQPage` 结构化数据）以及 `src/content/legal/` 下的 `privacy.md`、`terms.md`（瑞士巴塞尔管辖法律、运输保险条款）和 `refund.md`（裸片 14 天退换、定制画框 48 小时后不退框费），务必按你所在司法管辖区和真实售后规则改写。

## 怎么上线

先把 `src/site.config.ts` 里的 `url` 改成你的正式域名（如 `https://yourdomain.com`，末尾不带斜杠），再部署到 Cloudflare Workers 静态资源：

1. 登录 Cloudflare：本机终端运行 `npx wrangler login`；无浏览器的远程环境可在 Cloudflare 后台 **Account API tokens** 页面使用 **Edit Cloudflare Workers** 模板创建令牌，在终端环境变量中设置 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进任何代码文件）。
2. 把 `wrangler.jsonc` 中的 `"name": "gallery-site"` 改成你的英文小写项目名。
3. 依次运行构建、自检和发布：

```bash
npm run og
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会逐页核查标题、描述、`<h1>` 唯一性、站内链接、外链新窗口属性、零外部资源加载及必备政策页面，输出 `全部通过` 后即可绑定正式域名上线。

如果你使用 AI 助手协助改站和发布，直接让它阅读本目录的 `AGENTS.md` 即可。
