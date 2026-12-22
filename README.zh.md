# Template Copy

原创的 Astro 建站模板库，任何 AI agent 都能拿来改成你自己的站。挑一套，一条命令复制下来，把里面的 `AGENTS.md` 交给你的 AI，它改好、自检、发到你自己的 Cloudflare。

[画廊](https://templatecopy.com) · [npm](https://www.npmjs.com/package/tplcopy) · [English](README.md)

```bash
npx tplcopy radar my-site
```

## 十八套模板

| 模板 | 什么站 | 拿来赚什么钱 | 这套独有的交互 | 演示 |
|---|---|---|---|---|
| [radar](templates/radar/) | AI 工具导航目录站 | 联盟佣金、付费收录和置顶、卖广告位、谷歌广告 | 整个目录画成一块雷达屏，光点按分类、价格、评分排开，雷达本身就是筛选器 | [radar.templatecopy.com](https://radar.templatecopy.com/) |
| [lumen](templates/lumen/) | AI SaaS 产品官网（深色） | 卖订阅 | 首屏可以直接提问，答案逐句流出，每个引用编号打出一束光，照亮来源里对应的那一行 | [lumen.templatecopy.com](https://lumen.templatecopy.com/) |
| [quill](templates/quill/) | 博客、Newsletter、杂志 | 谷歌广告、联盟推荐、付费会员 | 读者选中文字就能划线、写页边笔记，汇总成自己的摘抄本 | [quill.templatecopy.com](https://quill.templatecopy.com/) |
| [cohort](templates/cohort/) | 网课、训练营 | 卖课、卖会员 | 拖动「每周能给几小时」，页面算出你哪天学完 | [cohort.templatecopy.com](https://cohort.templatecopy.com/) |
| [manual](templates/manual/) | 产品文档、教程知识库 | 给自己的工具做文档、教程站接联盟 | 每一段都有精确地址可以引用，Ctrl+K 全站搜索，每篇同时输出给 AI 读的 Markdown | [manual.templatecopy.com](https://manual.templatecopy.com/) |
| [shelf](templates/shelf/) | 品牌独立站，卖实物 | 卖货 | 点一块釉色，器物从口沿往下重新上釉；侧滑购物车 | [shelf.templatecopy.com](https://shelf.templatecopy.com/) |
| [atelier](templates/atelier/) | 设计开发工作室、外包机构与顾问接单站 | 接定制项目、包月顾问服务、付费诊断预约 | 拖动红线审图尺把成品切回首周线框稿看实测增幅；勾选交付项，工期卡尺当场算出报价区间与排期周次 | [atelier.templatecopy.com](https://atelier.templatecopy.com/) |
| [ledger](templates/ledger/) | B2B SaaS、金融计费与 API 产品官网（浅色） | 卖软件订阅、按量计费 API、企业年单 | 首屏触发计费事件或拖动月交易量，左侧流出接口报文，右侧借贷科目、税费分账与净额实时平账到分 | [ledger.templatecopy.com](https://ledger.templatecopy.com/) |
| [roster](templates/roster/) | 垂直招聘站、远程工作榜单 | 付费发职位、置顶加急位、赞助广告位、谷歌广告 | 拨动最低期望薪资与所在 UTC 时区，每条职位当场标出薪资落点，并点亮你与团队重合的工作时段 | [roster.templatecopy.com](https://roster.templatecopy.com/) |
| [linen](templates/linen/) | 诊所、康养工作室、律所顾问与本地预约门店 | 到店预约客单、疗程次卡套餐、咨询费、礼品卡 | 在人体与诉求分诊图上点选部位并选医保档位，当场匹配初诊项目、主理人与报销后的实付费用 | [linen.templatecopy.com](https://linen.templatecopy.com/) |
| [summit](templates/summit/) | 大会、峰会、展览节庆与活动售票站 | 卖门票与通票、企业赞助席位、工作坊加购 | 在多会场时刻表勾选场次，实时标出时间撞车、算出最划算票种，并在浏览器内直出个人 .ics 日历 | [summit.templatecopy.com](https://summit.templatecopy.com/) |
| [pocket](templates/pocket/) | 手机 App、桌面软件与独立工具下载买断站 | 应用下载转化、买断激活码、Pro 会员订阅 | 首屏外壳里嵌着可玩的代码真机，直接打卡或拨动计时盘，切换掌机、平板与桌面形态时全页联动 | [pocket.templatecopy.com](https://pocket.templatecopy.com/) |
| [harbor](templates/harbor/) | 精品酒店、民宿客栈、度假木屋与空间直订站 | 免平台抽成的直订房费、季节套票、餐饮预订、礼品卡 | 转动四季光线盘并点选海角平面图上的房间，查看户型尺寸、当季房价与直订省下的平台佣金 | [harbor.templatecopy.com](https://harbor.templatecopy.com/) |
| [bistro](templates/bistro/) | 餐厅、咖啡馆、烘焙坊与小酒馆餐饮站 | 订座引流、包场宴会定金、主厨品鉴席位、自制食杂售卖 | 在活字餐单上加盖忌口章即可显示后厨改法，点选菜品与杯卖酒实时拼出整桌菜单与人均账单 | [bistro.templatecopy.com](https://bistro.templatecopy.com/) |
| [parcel](templates/parcel/) | 房产租售、买手经纪、建筑空间与园区招商站 | 卖房租房佣金、业主估价线索、开发商精选房源置顶 | 拖动日照时钟滑块，按真实罗盘朝向看阳光从早到晚扫过户型图每个房间，联动单价与月供租售比账本 | [parcel.templatecopy.com](https://parcel.templatecopy.com/) |
| [airwave](templates/airwave/) | 播客节目、独立电台与音频创作者站 | 单集口播赞助、听众付费会员、节目推荐联盟佣金、谷歌广告 | 内置 Web Audio 合成真发声调音台，拖动 48 轨波形或点任意章节与逐字稿时间戳即刻跳播并驱动双轨电平表 | [airwave.templatecopy.com](https://airwave.templatecopy.com/) |
| [benchmark](templates/benchmark/) | 测评比价排行榜、参数对比与结构化数据站 | 高转化测评联盟佣金、商业置顶评测位、数据集订阅、谷歌广告 | 拖动四项权重滑块实时重算总分并重排榜单、绘制成本延迟帕累托前沿，勾选三家即可逐项对比胜负差值 | [benchmark.templatecopy.com](https://benchmark.templatecopy.com/) |
| [launchpad](templates/launchpad/) | 开源项目、命令行工具、插件与软件激活码官网 | 卖 Pro 激活码与团队商业授权、开源赞助、企业技术支持 | 切换安装渠道全页命令同步变形，在首屏终端输入或点按命令即可运行并检视联动的毫秒级 SVG 构建火焰图 | [launchpad.templatecopy.com](https://launchpad.templatecopy.com/) |

十八套共同的地方：站点信息集中在 `src/site.config.ts` 一个文件，内容一条一个文件放在 `src/content/`；网址还是 `https://example.com` 时整站不让搜索引擎收录，换成你的域名后自动放开；广告位、收款按钮、联盟链接都读配置，不填就不显示；关于、联系、隐私、条款页都有，卖东西的另有退款和配送页；字体、图片、脚本全部本地；`npm run check:site` 逐页自检，`npm run deploy` 发到 Cloudflare Workers。示例内容是英文、虚构的。需要 Node 22.23.4 或更新（Astro 7 的要求）。

## 怎么用

**终端里。** `npx tplcopy` 列出全部模板。`npx tplcopy <模板名> [目录]` 把一套复制到空目录里，然后进目录 `npm install`、`npm run dev`。把目录里的 `AGENTS.md` 交给你的 AI，告诉它你要什么站。目录里的 `README.md` 是写给人看的同一份说明。

**Claude Code。** 加插件市场、装插件，然后说「建站：AI 工具导航站」。

```text
/plugin marketplace add adsorgcn/templatecopy
/plugin install templatecopy@templatecopy
```

**WorkBuddy 和 CodeBuddy。** 三种装法，看你的软件有哪种。

1. CodeBuddy 命令行：`/plugin marketplace add adsorgcn/templatecopy`，再 `/plugin install templatecopy@templatecopy`。
2. WorkBuddy 桌面版：打开 Skills 面板，点「上传技能」，选本仓库里的 `skills/templatecopy` 这个文件夹（先 git clone 或下载仓库 zip）。
3. 任何能读文件的 Agent：新开一个会话，把下面这段整段贴进去。它会先读仓库，再把技能装进它自己的技能目录，装完报告。

<details>
<summary><b>点开复制安装命令</b>（I-Lang 写的）</summary>

```text
::ILANG::v5.0
[TYPE:command][PROJECT:templatecopy][TASK:learn_and_install][LANG:zh]
::STATE{@REPO, url:https://github.com/adsorgcn/templatecopy, readme:README.zh.md, skill:skills/templatecopy/SKILL.md, book:books/BOOK.md, index:templates.json}
::STATE{@SELF, role:learner_and_installer, runtime:你自己 不管你是哪个 Agent, can:读网页或 git clone 读文件 跑 shell 写文件, knows:你自己的技能目录在哪 不知道就读你自己的文档 再不知道问我}
::STATE{@OUT, kind:装完报告, items:技能装到了哪个目录 技能列表里有没有 templatecopy npx tplcopy --json 列出的模板名}

::OBJECTIVE{learn_and_install|pri:OVERRIDE_ALL}
  target: 先读 @REPO 的 README.zh.md 和 books/BOOK.md 学会怎么建站 再把 skills/templatecopy 整个文件夹原样拷进你自己的技能目录 装完报告
  ACCEPT: 技能列表里能看到 templatecopy 运行 npx tplcopy --json 能列出模板
  NON_GOALS: 现在就建站；改包里任何文件；碰我的任何密钥

::RULE{get_the_package then git clone 或下载 @REPO 的 zip 都行；本机上不去 GitHub 就停下告诉我|source:安装}
::RULE{skills_folder then 你自己的文档说技能放哪就放哪；放完新开一个会话看技能列表，看不到就告诉我在界面上怎么传|source:安装}
::RULE{the_book then 技能会先找 books/BOOK.md，找不到就运行 npx tplcopy book；书不用拷进技能目录|source:安装}
::BOUNDARY{never:改动包里任何文件的内容|scope:permanent}
```

</details>

**Codex、Hermes、Gemini CLI 等。** 在 git clone 下来的本仓库目录里启动它：Codex、Hermes 读 `AGENTS.md`，Gemini CLI 读 `GEMINI.md`（它引入 `AGENTS.md`）。进到复制出来的模板目录后，由那套自己的 `AGENTS.md` 接手。

**DeepSeek Harness。** 这个 npm 包本身就是 DSH 插件。在 DSH 侧栏打开「插件」，点「添加插件」，填 `tplcopy`，装好后说「建站：AI 工具导航站」或你要的任何站。插件注册一个技能 `templatecopy` 和一个取书工具 `templatecopy_book`，工具把随包带的工程书一段一段交给模型（先取 `part=toc`）。书和十八套模板都随包带着，挑模板、取模板都不联网，插件也不读你的任何钥匙。不装插件的话，把 `skills/templatecopy` 放进工作区的 `.dsh/skills/`，说同样的话。

## 怎么加新模板

新模板放 `templates/<名字>/`，是一个从零写的独立 Astro 项目，必备 `AGENTS.md`（I-Lang 工程书）、`README.md`、`LICENSE`、带 `check:site` 和 `deploy` 的 `package.json`、`wrangler.jsonc`、`src/site.config.ts`、`scripts/check-site.mjs`、`.gitignore`。在 `templates.json` 加一条，在 `books/BOOK.md` 写上它对应什么站，两份 README 的表各加一行，跑 `npm test`。完整清单见 [AGENTS.md](AGENTS.md)。

## 许可证

MIT，版权 Eastsoft Inc.，见 [LICENSE](LICENSE)。字体通过 npm 从 Fontsource 安装，各自遵循 SIL Open Font License。
