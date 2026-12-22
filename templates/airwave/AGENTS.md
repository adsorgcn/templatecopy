::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-AIRWAVE]
[VERSION:1.0]
[DATE:2026-12-22]
[LANG:zh]

::STATE{@SITE, template:airwave, kind:播客节目、独立电台与音频创作者站, demo_brand:Nightband, stack:Astro 静态站 + Tailwind v4, output:dist, host:Cloudflare Workers 静态资源}

::FACT{context|conf:confirmed}
  T:这是 airwave 模板，面向播客节目、独立网络电台与音频创作者站。示例节目 Nightband 以及里面的主播、嘉宾、工坊、下载量、完播率、口播样稿和器材书单全是虚构的，示例文字是英文。
  T:读这本书的是用户自己的 AI。用户只说要办什么播客或电台，怎么改配置、换音频、做自检和发上线由你照本书执行。
  T:这类站的四种赚钱方式：单集口播赞助（sponsors 页招商与预约）、听众付费会员（membership 页解锁私密无广告源与加更节目）、Show Notes 器材与书籍联盟推荐（rel 带 sponsored noopener）、以及单集逐字稿可选的谷歌展示广告。
  T:所有站点级配置都在 src/site.config.ts；单集、嘉宾、主播、栏目、排期、会员方案、问答和法律页都在 src/content 下，一条内容一个文件。
  T:网址还是 https://example.com 时，整站输出 noindex 且 robots.txt 禁止抓取；改成正式域名后自动放开搜索引擎收录。
  T:单集 frontmatter 的 audioUrl 为空字符串时，前端播控台会在用户点击 Play 后用内置 Web Audio API 合成环境测试音演示；填入真实 mp3 或 m4a 地址后，播控台自动播放真实音频，/episodes/rss.xml 也会自动输出音频 enclosure。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 把这个模板改成用户自己的播客或电台官网，并发布到用户自己的 Cloudflare 账号
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 用户的正式域名能打开首页与 RSS 订阅源
  DONE_WHEN: 线上能打开且能试听真实单集，README「上线前必换」逐条清完，用户看过并确认

::BOUNDARY{never:让示例里虚构的单集、人名、下载量、完播率、报价、口播样稿和虚构器材链接上线|scope:permanent}
::BOUNDARY{never:替用户编造没给过的事实，比如收听人数、赞助客户、公司地址或音频文件地址|scope:permanent}
::BOUNDARY{never:删掉 about contact privacy terms refund 这几个基础页，广告平台、收款平台和播客目录审核都要核验|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片；广告脚本只在用户填了 adsenseClient 后由模板加载|scope:permanent}
::BOUNDARY{never:让音频在页面打开时自动播放，必须由访客主动点击 Play 才发声|scope:permanent}
::BOUNDARY{never:把 Cloudflare 令牌、账号 ID 或任何密钥写进项目文件|scope:permanent}

::RULE{ask_first then 开工前只问用户五件事，节目名、一句话定位、节目主题领域、正式域名、联系邮箱；真实音频地址、订阅目录链接、收款链接、联盟链接和广告 ID 有就填，没有就留空|source:本书}
::RULE{config_first then 先改 src/site.config.ts，改完站名和口号后运行 npm run og 更新分享图，再替换 src/content 下的内容；组件和页面代码能不动就不动|source:本书}
::RULE{content_as_files then 新增单集、嘉宾、主播或会员档位就在对应目录新建文件，字段严格对齐 src/content.config.ts；构建报字段错就照报错补齐|source:本书}
::RULE{real_only then 只上线用户提供的真实单集、真实嘉宾和真实收听数据；新节目还没有下载量数据就把 sponsors 页的虚拟统计改成真实的节目方向介绍，宁少勿假|source:本书}
::RULE{links then 指向站外的链接一律新窗口打开并带 rel=noopener；联盟分佣与付费合作链接的 rel 必须带 sponsored noopener|source:本书}

::MODULE{FILES|title:用户最常改的文件}
  T:src/site.config.ts
  T:src/content/episodes/*.md
  T:src/content/guests/*.json
  T:src/content/hosts/*.json
  T:src/content/series.json
  T:src/content/schedule.json
  T:src/content/plans/*.json
  T:src/content/faq.json
  T:src/content/legal/*.md（privacy、terms、refund）
  T:src/pages/sponsors.astro（受众数据卡片、三档口播报价和口播样稿）
  T:src/pages/membership.astro（加更节目预览卡片 bonusTapes）
  T:src/styles/global.css（顶部 @theme 改播控台配色和字体）
  T:public/favicon.svg
  T:public/og.png（运行 npm run og 重新生成，脚本在 scripts/make-og.mjs）
  T:README.md
  T:DESIGN.md

::MODULE{CONFIG|title:src/site.config.ts 里的配置项}
  T:name=节目或电台名，用在页眉、标题、RSS、法律页和结构化数据
  T:tagline=一句话口号，用在首页主标题、RSS 标题和 OG 分享图
  T:description=默认 meta 描述（建议 120 到 160 字符）
  T:url=正式网址（末尾无斜杠）；还是 example.com 时整站 noindex 且 robots.txt 写 Disallow
  T:lang=站点语言代码，写在 html lang 和 RSS language
  T:email=主联系邮箱，用于法律页、页脚和表单默认收件人
  T:emails{studio,sponsors,members}=选题投稿、赞助商务、会员支持三个分线邮箱，留空则隐藏
  T:company{legalName,address,founded}=运营主体全称、通信地址、创办年份
  T:station{callSign,cadence,audioSpec}=播控台状态栏显示的呼号、更新周期和音频规格读数
  T:feeds[]=播客订阅入口列表（label、href），默认第一条指向站内 /episodes/rss.xml
  T:social[]=页脚社交主页链接（label、href），站外链接自动新窗口打开
  T:nav[]=顶部主导航链接
  T:cta{primary,secondary,sponsor}=页眉和行动区主副按钮文案与链接
  T:announcement{text,href}=页眉上方通告条，text 留空即隐藏
  T:footer{blurb,columns[]}=页脚简介与四栏导航链接
  T:payments{currency,symbol,links,sponsorLinks}=币种符号、会员月付年付结账链接、三档赞助口播预约链接；留空自动回退到 /contact/ 并预选主题
  T:affiliateHosts[]=Markdown 正文里指向这些域名的外链自动标记 rel=sponsored noopener
  T:formEndpoint=联系表单 POST 接口地址，留空则回退到 mailto 发邮件
  T:ads{adsenseClient,slots.transcript}=谷歌广告发布商 ID 与逐字稿广告位 ID；adsenseClient 留空则全站不输出任何广告脚本且不生成 /ads.txt

::MODULE{CONTENT|title:内容集合结构}
  T:episodes 在 src/content/episodes/*.md，示例 8 期，字段 title、episodeNumber、season、series(main-desk/field-tape/late-shift)、description(50-220字)、date、duration(mm:ss)、audioUrl(真实音频地址，空则用内置 Web Audio 合成演示音)、synthHz、sleeve(oscilloscope/tonearm/ribbon-mic/patchbay/tape-reel/shortwave)、host(ref hosts)、guest(ref guests)、featured、draft、bonusNote?、chapters[]{time,title,summary?}、picks[]{title,maker,kind,note,href,sponsored}、transcript[]{time,speaker,role,text}，正文为单集 Show Notes
  T:series 在 src/content/series.json，示例 3 条，字段 id、title、code、cadence、typicalLength、sleeve、summary
  T:guests 在 src/content/guests/*.json，示例 8 位，字段 name、role、workshop、city、bio、website?
  T:hosts 在 src/content/hosts/*.json，示例 3 位，字段 name、role、desk、bio、signalChain、order
  T:plans 在 src/content/plans/*.json，示例 3 档，字段 id(对应 payments.links 键名)、name、badge、blurb、monthly、annual、perks[]、cta、featured、order
  T:schedule 在 src/content/schedule.json，示例 5 条，字段 id、day、utcTime、utcHour(0-23)、title、series、mode(Live Stream/New Tape/Club Feed/Encore)、host、summary
  T:faq 在 src/content/faq.json，示例 8 条，字段 id、question、answer、on[](membership/sponsors)
  T:legal 在 src/content/legal/*.md，示例 3 篇（privacy、terms、refund），字段 title、description、updated，正文可用 {{site.name}}、{{site.email}}、{{company.legalName}}、{{company.address}}

::MODULE{FLOW|title:改站到上线流程}
  [STEP] 1 照 RULE{ask_first} 问清用户五件事并记录下来。
  [STEP] 2 在项目根目录运行 npm install（需 Node 22.23.4 或更新版本）。
  [STEP] 3 修改 src/site.config.ts，把站名、口号、描述、正式域名、邮箱、订阅入口和变现链接按用户提供的信息填好，运行 npm run og 重新生成 public/og.png。
  [STEP] 4 替换 src/content 下的主播、嘉宾、单集（填入真实 audioUrl、章节和逐字稿）、栏目、排期、会员档位和问答。
  [STEP] 5 打开 README.md 的「上线前必换」，逐条核对清理，包括 sponsors.astro 的示例收听数字与样稿、membership.astro 的示例加更卡片和 legal/*.md 的法律条款。
  [STEP] 6 依次运行 npm run check、npm run build 和 npm run check:site，确保全部 0 错通过。
  [STEP] 7 运行 npm run preview，请用户在本地试听播控台、检查章节跳转和逐字稿，按反馈微调后关闭预览进程。
  [STEP] 8 上线准备：把 wrangler.jsonc 的 name 改成用户站名的英文小写加连字符；让用户在终端设置环境变量 CLOUDFLARE_API_TOKEN（Edit Cloudflare Workers 权限模板）和 CLOUDFLARE_ACCOUNT_ID，绝不写进文件。
  [STEP] 9 运行 npm run deploy 构建并部署静态资源，打开返回的 workers.dev 地址核验首页、单集音频播放和 /episodes/rss.xml。
  [STEP] 10 绑定正式域名：在 wrangler.jsonc 配置 routes custom_domain 或在 Cloudflare Worker 后台 Settings 添加 Custom Domain，再次验证 /robots.txt 已放开抓取。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报错 then 查看终端报错指出的文件和字段名，对照 src/content.config.ts 修正 frontmatter 或 JSON 结构，注意 guest 和 host 引用名必须与对应文件名一致|音频点播放没声音 then 检查单集 audioUrl 是否存在跨域阻拦或 404，留空字符串可回退到 Web Audio 合成音排查设备音量|部署报认证错误 then 检查终端环境变量 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID，确认令牌用了 Edit Cloudflare Workers 模板}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
