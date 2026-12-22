# airwave：播客节目、独立电台与音频创作者站模板（深色播控台）

## 这是什么站

一套深色录音棚播控台风格的播客节目、独立网络电台与音频创作者官网模板。示例节目叫 **Nightband**（虚构），定位是每周四晚间更新的手艺、声音与慢机器访谈电台。

首页首屏和每一期单集页都装有一台**真正能发声的播控台（Studio Deck）**：在没有放任何外部 MP3 文件时，点击 **Play** 会由浏览器内置的 **Web Audio API** 合成温暖的模拟和弦与磁带底噪，双声道 **VU 分贝表**随电平跳动；访客可以拖拽 **48 段 SVG 波形进度条**、切换倍速（`1.0×` / `1.25×` / `1.5×`）、推拉音量推子，或者直接点击任意**章节按钮**与逐字稿里的 **`[mm:ss]` 时间戳**，波形唱针会立刻跳到对应位置并高亮当前章节与当前段落。等你填上自己的真实 `.mp3` 或 `.m4a` 音频地址后，播放器会自动切换为播放真实音频。

配套页面包含：全集归档（按栏目筛选 + 关键词即时搜索）、标准播客 `/episodes/rss.xml` 订阅源、单集详情页（波形播控台、章节跳转、嘉宾卡片、器材与书单推荐、带时间戳完整逐字稿）、听众会员页（免费公共源 vs **Nightband Club** 私密无广告源）、赞助商招商页（受众数据卡片、30 秒片头 / 60 秒中插 / 季度冠名三档口播方案、口播样稿）、每周排期表（UTC 多时区对照 + 自动换算访客本地时间）、关于页（主播团队 + 录音棚信号链 SVG 原理图）、联系页（嘉宾自荐、听众留言、赞助咨询）、隐私政策、使用条款、退款政策和 404。示例文案全部是英文。

## 适合拿来赚什么钱

四种播客常见的变现方式都已经接好，按配置自动开关：

1. **单集口播赞助（`/sponsors/`）**：展示受众规模、完播率、三档口播报价和主理人亲读样稿。预约按钮优先读取 `src/site.config.ts` 里的 `payments.sponsorLinks`，留空时自动带参数跳到联系表单 `/contact/?topic=sponsor`。
2. **听众付费会员（`/membership/`）**：支持月付 / 年付切换，按钮读取 `src/site.config.ts` 的 `payments.links`（可粘贴 Stripe Payment Link、Lemon Squeezy 等结账链接），留空时自动跳到 `/contact/?topic=membership`。
3. **Show Notes 器材与书单联盟分佣**：单集 Frontmatter 的 `picks` 数组里只要把 `sponsored` 设为 `true`（或在正文 Markdown 链接指向 `site.affiliateHosts` 里的域名），外链就会自动加上 `target="_blank" rel="sponsored noopener"` 与 `Partner Pick` 标识。
4. **长文逐字稿展示广告（Google AdSense）**：默认不输出任何广告代码；在 `src/site.config.ts` 填上 `ads.adsenseClient` 后，单集逐字稿上方会自动渲染广告位并生成 `/ads.txt`。

## 本地看效果

电脑装好 Node.js 22.23.4 或更新版本，在模板目录运行：

```bash
npm install
npm run dev
```

用浏览器打开终端提示的本地网址（默认 `http://localhost:4321`），点首页播控台的 **Play** 按钮、波形条和章节按钮即可试听和联调。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：节目名、口号、简介、正式域名 `url`、邮箱、公司名和地址、电台呼号与更新频率、`feeds`（RSS 与泛播客客户端订阅地址）、社交链接、导航、会员与赞助收款链接、联盟域名、表单接口、AdSense 发布商 ID，全集中在这里。**网址还是 `https://example.com` 时，全站自动 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。**
- `src/content/episodes/*.md`：每一期播客单集（标题、期号、季数、所属栏目、时长、音频地址 `audioUrl`、封面线稿类型 `sleeve`、主播、嘉宾、章节 `chapters`、推荐好物 `picks`、带时间戳逐字稿 `transcript`，以及正文 Show Notes）。
- `src/content/guests/*.json` 与 `src/content/hosts/*.json`：嘉宾资料卡与常驻主播信息。
- `src/content/series.json` 与 `src/content/schedule.json`：三个常设栏目与每周播出排期表。
- `src/content/plans/*.json` 与 `src/content/faq.json`：听众会员档位与常见问题（同时输出 `FAQPage` 结构化数据）。
- `src/content/legal/*.md`：隐私政策、使用条款、退款政策，正文支持 `{{site.name}}`、`{{site.email}}`、`{{company.legalName}}`、`{{company.address}}` 自动替换。
- `public/favicon.svg` 与 `public/og.png`：改完 `src/site.config.ts` 的站名和口号后运行 `npm run og`，自动用站内字体轮廓重绘 `1200×630` 分享图。
- `src/styles/global.css`：顶部 `@theme` 定义整套播控台配色与字体变量，设计规范见 `DESIGN.md`。

## 怎么把合成演示音换成真实播客音频

模板为了零外部依赖开箱即听，8 期示例单集的 `audioUrl` 都设为空字符串 `""`，此时点击播放会启动 Web Audio 合成器。上线你自己的节目时，二选一即可切换为真实音频：

1. **外部音频托管（推荐，省流量且支持大文件）**：把 `.mp3` 或 `.m4a` 上传到你的对象存储（如 Cloudflare R2 绑定你自己的子域名）或播客托管源，在单集 `.md` 的 Frontmatter 填上完整地址，例如 `audioUrl: "https://media.yourdomain.com/ep001.mp3"`。
2. **站内静态托管**：把音频文件放进 `public/audio/ep001.mp3`，在单集 `.md` 里填 `audioUrl: "/audio/ep001.mp3"`。

填好 `audioUrl` 后，网页播控台会自动用原生 `<audio>` 播放真实声音，同时 `/episodes/rss.xml` 也会自动输出标准的 `<enclosure url="..." type="audio/mpeg" />` 标签供各播客客户端抓取。

## 上线前必换

下面这些内容全部是为 **Nightband** 演示站虚构的，人物、工坊、下载量与报价在现实里都不存在。正式上线前请逐项核对并替换成你自己的真实信息，没有的项直接删掉：

- **8 期虚构单集与音频源**：`src/content/episodes/*.md` 里的 8 期节目（EP. 041 至 EP. 048）、每期的章节、正文笔记和逐字稿对话全部是编的。删掉示例文件，换成你自己的真实单集，并在 `audioUrl` 填入真实 `.mp3` / `.m4a` 地址（否则访客点播放听到的是内置 Web Audio 环境和弦演示音）。
- **嘉宾与常驻主播**：`src/content/guests/*.json`（8 位虚构匠人及其 `studio.example.org` 网址）和 `src/content/hosts/*.json`（Maren Solis、Tomas Lindqvist、Nadia Okafor 三位虚构主创及器材链说明），全部换成你自己的主播与真实受访嘉宾。
- **栏目设置与排期表**：`src/content/series.json` 的三个栏目、`src/content/schedule.json` 的每周 UTC 播出时间，以及 `src/site.config.ts` 里 `station`（`NB-04 · ROOM 3B`、`Thursdays · 22:00 UTC`、`48.0 kHz · -16 LUFS`）和顶部公告 `announcement`。
- **赞助商页受众数据、报价与口播样稿**：`src/pages/sponsors.astro` 顶部 `metrics` 里的 **“28,400 30-day downloads per episode”**、**“81% Average episode completion”**，`slots` 里的三档价格（`$480`、`$860`、`$2,950`），以及页面中部虚构品牌 **Kestrel Optical Works** 的 60 秒口播样稿与 `gear.example.org/nightband` 示例链接。必须改成你真实的下载数据（新节目没有数据就把数字卡片改成受众画像描述，绝不要拿假下载量招商）和真实报价，并在 `src/site.config.ts` 的 `payments.sponsorLinks` 填收款或预约链接。
- **会员档位价格、福利承诺与加更预览**：`src/content/plans/*.json`（免费档、Nightband Club `$7/月` `$68/年`、Room 3B Patron `$18/月` `$180/年`，包括“每年寄送黄铜校准卡”“24+ 期加更节目”等承诺）和 `src/pages/membership.astro` 里的 `bonusTapes` 三期加更预览卡片。价格、币种和真实结账链接在 `src/site.config.ts` 的 `payments` 里填好。
- **Show Notes 推荐器材与联盟链接**：各期单集 `.md` 里 `picks` 数组的虚构器材/书籍链接（`gear.example.org`、`books.example.org`、`press.example.org`）以及 `src/site.config.ts` 的 `affiliateHosts`。换成你真实的推荐链接；凡是带佣金或赞助性质的链接，保留 `sponsored: true`。
- **订阅目录与社交占位链接**：`src/site.config.ts` 里 `feeds` 和 `social` 目前指向 `feeds.example.org`、`social.example.org` 等占位域名，上线前换成你在各播客目录和社交平台的真实主页地址，不用的项直接删掉。
- **常见问题承诺**：`src/content/faq.json` 里的 14 天无理由退款、最多 2 个赞助位、提前 10 天锁稿等承诺（会输出为搜索引擎 `FAQPage` 结构化数据），请按你的实际规则修改。
- **关于页故事与录音棚地址**：`src/pages/about.astro` 里的哈利法克斯货运楼故事、录音棚信号链参数，以及 `src/site.config.ts` 的 `company`（`Nightband Broadcast Co.`、加拿大哈利法克斯地址、成立年份 `2022`）和 `emails` 四个 `example.com` 邮箱。
- **法律政策条款**：`src/content/legal/` 下的 `privacy.md`、`terms.md`、`refund.md`（含日志保留 30 天、14 天退款期、提前 14 天退订赞助、加拿大新斯科舍省适用法律等示例条款），请按你所在司法辖区与实际业务核对修改。

## 怎么上线

先在 `src/site.config.ts` 把 `url` 改成你的正式域名（如 `https://yourshow.fm`，末尾不带斜杠），运行一次 `npm run og` 重新生成分享图，再按下面三步部署到 Cloudflare Workers 静态站点：

1. **准备 Cloudflare 认证**：在自己电脑上运行 `npx wrangler login` 网页授权；如果在无浏览器的服务器环境，去 Cloudflare 后台 **Account API tokens** 点 **Create Token**，选用 **Edit Cloudflare Workers** 模板生成令牌，并在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进仓库文件）。
2. **修改项目名**：打开 `wrangler.jsonc`，把 `"name": "airwave-site"` 改成你的节目英文小写连字符名。
3. **构建、自检并发布**：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会自动检查所有页面的标题、描述、`<h1>` 唯一性、内外链有效性与外链新窗口属性、零第三方静态资源以及必备法律页面，输出 `全部通过` 后再上线。绑定正式域名可在 Cloudflare Worker 后台 **Settings → Domains & Routes** 添加 Custom Domain。

如果你把建站和改站工作交给自己的 AI 助手，直接让它先读同目录下的 `AGENTS.md`。
