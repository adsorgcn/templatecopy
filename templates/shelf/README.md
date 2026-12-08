# Shelf · 卖实物的品牌独立站模板

## 这是什么站

一套卖实物的品牌独立站，示例品牌是虚构的手工陶瓷工作室 Fettlework。页面齐全：首页、商店（分类、按颜色筛选、排序）、商品页（四个视角的图集可放大、颜色和尺寸切换、加入购物车、详情折叠、配送退货、评价、相关商品）、侧滑购物车、购物车页、结算页、手记、帮助中心、釉色库、关于、联系、隐私、条款、退款、配送政策和 404。

商品图全部是程序按陶艺师的剖面线画出来的 SVG，不用一张照片。独有交互叫"蘸釉"：点一个釉色试片，图上的器物会像真的重新蘸了一遍釉，新颜色从口沿流到足圈。

## 适合拿来赚什么钱

主要是卖货：手作陶瓷、杯具、香薰、皮具、首饰、小批量服饰这类"一批一批做"的品牌最合适。整单结算跳到你配置的收款链接，单个商品也可以配自己的直购链接。手记里可以放联盟推荐链接，会自动加上 sponsored 标记；需要的话打开广告位也只改一行配置。

## 本地看效果

需要 Node 22.23.4 或更新。在这个文件夹里运行：

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:4321 。要生成正式文件就运行 `npm run build`，结果在 `dist/` 文件夹。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、口号、网址、邮箱、地址、社交账号、导航、页脚、顶部公告、当前批次、运费、收款链接（checkoutUrl）、表单地址、广告。网址还是 example.com 时全站不让搜索引擎收录，换成你的域名后自动放开。
- `src/content/products/`：商品，一个商品一个 `.md` 文件。
- `src/content/categories.json`：分类；`src/content/glazes.json`：釉色。卖别的东西就把它当"颜色/款式"用。
- `src/content/journal/`、`src/content/help/`、`src/content/pages/`：手记、帮助文章、关于/联系/政策页。政策正文里写 `{{name}}`、`{{email}}`、`{{returnsDays}}` 这类记号，会自动换成配置里的值。
- `src/styles/global.css` 顶部的 `@theme`：品牌颜色和字体。
- `public/favicon.svg` 是网站图标；改完站名运行 `npm run og` 重画分享图 `public/og.png` 和主屏图标 `public/apple-touch-icon.png`。分享图里的字和网页用同一套字体（Fraunces 和 Albert Sans），换了字体的话，到 `src/lib/outline.ts` 里把字体文件也换掉。
- 不卖陶瓷：在商品文件里删掉 `form`，加上 `photos`（图片放进 `public/`），图集就换成你的照片。

## 怎么加一条内容

在 `src/content/products/` 新建一个文件，比如 `linen-apron.md`，文件名就是网址 `/products/linen-apron/`：

```md
---
title: Linen Apron
category: serving          # categories.json 里的 id
price: 58
summary: A full-length apron in washed linen, with one deep pocket.   # 一句话卖点，用在卡片和搜索结果
glazes: [oat, kelp]        # glazes.json 里的 id，第一个是默认款
photos:
  - { src: "/images/apron-1.jpg", alt: "Linen apron hanging on a hook" }
dimensions: { height: 900, width: 700 }
made: 30                   # 这一批做了多少
left: 12                   # 还剩多少，0 就显示售罄
buyUrl: https://pay.example.net/linen-apron   # 可选：这一件单独的收款链接
---

这里写商品故事，支持 Markdown。
```

手记、帮助文章同理：复制一个现有文件改内容即可，字段写错时 `npm run build` 会直接告诉你哪个文件哪一项不对。

## 怎么上线

先在 `src/site.config.ts` 里把 `url` 改成你的正式域名，再按下面三步发到 Cloudflare。Cloudflare 官方现在推荐用 Workers 发静态站，配置文件 `wrangler.jsonc` 已经放好。

1. 登录 Cloudflare：在自己电脑上直接运行 `npx wrangler login`，浏览器里点允许即可。在服务器上没有浏览器，就在 Cloudflare 后台 **Account API tokens** 页面点 **Create Token**，在 **Custom** 下拉里选 **Edit Cloudflare Workers** 建一个令牌，再复制账号 ID，把两样设成环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（只设在终端里，不要写进任何文件）。
2. 把 `wrangler.jsonc` 里的 `name` 改成你的站名，英文小写，单词之间用连字符。
3. 依次运行：

```bash
npm run build
npm run check:site
npm run deploy
```

`check:site` 会逐页检查标题、描述、链接、外部资源和必备页面，全部通过再发布。发布成功会给一个 `workers.dev` 网址。

绑自己的域名：域名已经在同一个 Cloudflare 账号里时，在 `wrangler.jsonc` 里加上 `"routes": [{ "pattern": "你的域名", "custom_domain": true }]`，再运行一次 `npm run deploy`；也可以在后台这个 Worker 的 Settings 里添加 Custom Domain。

想让自己的 AI 来改站和上线，把 `AGENTS.md` 交给它，里面写了完整步骤和不能碰的地方。

## 上线前必换

示例店 Fettlework 是虚构的，下面这些内容全是编的。上线前逐条换成你自己的真实情况，没有的就删掉，不要留着当真的用。

- **店名、公司名、联系方式**：Fettlework、Fettlework Studio、口号、邮箱 studio@example.com、地址 The Old Tannery, Mill Lane, Northfold、周六营业时间、三个社交账号链接，都在 `src/site.config.ts`（name、legalName、tagline、description、email、address、studioHours、social）。
- **品牌标志**：圆圈里的 F 印章是虚构品牌的标志，在 `public/favicon.svg`、`src/components/ChopMark.astro`，主屏图标由 `scripts/make-og.mjs` 画出；换完运行 `npm run og`。
- **顶部公告**："Firing No. 32 opens 14 January · Free shipping on orders over $120"，在 `src/site.config.ts` 的 announcement。
- **批次数字**：第 31 批、2026-12-02 出窑、每批 40 件、下一批 2027-01-14、cone 6、1240 °C，在 `src/site.config.ts` 的 firing；首页首屏、商品页窑卡、页脚都读这里。
- **运费和时效**：满 120 美元包邮、2 个工作日内发货、30 天退货、标准 9 美元、加急 22 美元，在 `src/site.config.ts` 的 shipping 和 currency。帮助文章和政策页里 `{{...}}` 记号会跟着变，但"3–6 个工作日""国际 5–10 个工作日"这类写死的时效要去 `src/content/help/shipping-and-delivery.md`、`src/content/pages/shipping.md` 里自己改。
- **收款链接**：`src/site.config.ts` 的 checkoutUrl（https://pay.example.net/fettlework）是假的，换成你自己的收款页；本 README 示例里单个商品的 buyUrl 也是假的。结算页"付款页在新标签打开、我们看不到卡号"的说法写死在 `src/pages/checkout.astro`，付款方式说"支持主流信用卡和电子钱包"在 `src/content/help/payment-and-currency.md`，要按你实际用的收款服务改。
- **联盟链接**：`src/site.config.ts` 的 affiliateHosts（shop.example.org），以及手记 `src/content/journal/setting-a-table-with-four-pieces.md` 里亚麻餐巾的联盟链接和"织布的朋友"那段，换成你真实参加的联盟计划，没有就删。
- **商品和库存**：15 件商品的名称、价格、尺寸、容量、重量、做了多少（made）、还剩多少（left）、新品和"最后几件"标记，都在 `src/content/products/*.md`；首页"193 pieces left"、商品页"22 of 60 left"是从这些数字算出来的。
- **评价和评分**：21 条买家评价（Ruth Abernathy、Hanna Okafor、Marguerite Laine 等人名、城市、日期、星级、正文）都是编的，写在每个商品文件的 reviews 里；首页"Notes from other tables"显示其中 highlight: true 的几条，商品页显示平均分（如"4.7 out of 5"）和"We publish every review, good or not"这句承诺（写死在 `src/pages/products/[slug].astro`）。有评价时商品页的结构化数据会输出 aggregateRating 和 review。**没有真实评价就把每个商品文件里的 reviews 整段删掉**，商品页的评价区和 aggregateRating、review 字段会自动不再输出，免得违反搜索引擎关于评价标记的规定；首页的评价区块只显示标了 highlight 的评价，一条都没有时整段自动不显示。
- **认证和安全说法**："所有釉料每年由独立实验室检测食品安全"在 `src/content/pages/about.md`，"每件都食品安全、可进洗碗机"在 `src/content/help/why-pieces-vary.md`，商品规格表里"Dishwasher: Yes, any program""Microwave: Yes"在各商品文件的 specs。你没有检测报告、没有实测过，就删掉或改成你能证明的说法。
- **关于页**：两位陶艺师 Maren Holt、Teo Vance 和他们的简介、2019 年创立、旧制革厂、黏土产地"约 90 英里"、四个数字卡片（2 位陶艺师、每年 9 窑、每窑 40 件、1240 °C），在 `src/content/pages/about.md`；大标题和"底款没有印章就不是我们做的"那句写死在 `src/pages/about.astro`。
- **手记**：4 篇文章、作者（Maren Holt、Teo Vance）、日期和文中数据（112 块试片、八个月、四个失败配方、整张烧成记录表），在 `src/content/journal/*.md`。
- **窑温曲线**：首页图表的温度数据点和说明"Firing No. 31, logged every fifteen minutes..."写死在 `src/components/KilnCurve.astro`。
- **釉色和分类**：6 种釉的名称、编号、说明（如"试了 112 块试片才成"），在 `src/content/glazes.json`；釉色库页导语写死在 `src/pages/glazes.astro`；分类说明在 `src/content/categories.json`；商店页导语在 `src/pages/shop/index.astro`。
- **邮件订阅、页脚和联系页**："一年大约九封"的说法写死在 `src/components/Newsletter.astro`；页脚"每件都是手工做的、略有不同"在 `src/components/Footer.astro`；"一个工作日内回复""一周内给餐厅报价""只在本站和工作室店销售"在 `src/content/pages/contact.md`。
- **帮助和政策**：6 篇帮助文章在 `src/content/help/`，隐私、条款、退款、配送四个政策页在 `src/content/pages/`。这些是示例文字，不是法律意见，上线前按你所在地区的要求和你真实的做法改写。

首页文案写死在 `src/pages/index.astro`：首屏标题、首屏导语（两台拉坯机、一年九窑、卖完等六周）、首屏主推的商品（morning-mug）和默认釉色（kelp）、六步工艺说明、各区块标题都在这个文件里；数字和商品从 `src/site.config.ts` 和 `src/content/` 读取。
