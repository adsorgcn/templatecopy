# Template Copy

原创的 Astro 建站模板库，任何 AI agent 都能拿来改成你自己的站。挑一套，一条命令复制下来，把里面的 `AGENTS.md` 交给你的 AI，它改好、自检、发到你自己的 Cloudflare。

[画廊](https://templatecopy.com) · [npm](https://www.npmjs.com/package/tplcopy) · [English](README.md)

```bash
npx tplcopy radar my-site
```

## 四十一套模板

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
| [forge](templates/forge/) | 外贸工厂、精密制造、工业硬件与 OEM/ODM 出海站 | 外贸询盘（RFQ）接大单、定制开模定金、付费工程样品包 | 点选机械爆炸图编号检视公差与材质，拨动起订量（MOQ）与表面工艺当场算出阶梯单价、治具摊销与出厂交期 | [forge.templatecopy.com](https://forge.templatecopy.com/) |
| [counsel](templates/counsel/) | 律师事务所、财税合规、知识产权与合伙人专业机构站 | 付费法律财税诊断咨询、企业常年顾问年单、专项委托 | 勾选业务领域、管辖范围与紧急度，案卷台当场拟出列明主办合伙人、利益冲突核查清单与分阶段封顶报价的初审备忘录 | [counsel.templatecopy.com](https://counsel.templatecopy.com/) |
| [nexus](templates/nexus/) | AI 技能市场、MCP 协议仓库、提示词与自动化工作流平台 | 卖 Pro 技能工作流合集、付费收录置顶、赞助位、谷歌广告 | 切换五种 Agent 宿主格式全站配置同步重编译，把任意模块接入跳线台即可回放沙盒调用链并核验零信任权限与上下文预算 | [nexus.templatecopy.com](https://nexus.templatecopy.com/) |
| [foundry](templates/foundry/) | 数字商品、字体图标、设计素材与模板独立小店 | 单品永久授权买断、团队多席位授权、全库通行证订阅 | 直接在千分字格样张上打字试排、开关字怀度量线与光学字重轴，拖动工位席位数实时对比单品买断与全库通行证差价 | [foundry.templatecopy.com](https://foundry.templatecopy.com/) |
| [beacon](templates/beacon/) | 系统状态监控、SLA 可用性看板与企业安全合规信任中心 | 卖监控与状态页 SaaS 订阅、企业级安全合规席位 | 拖动 90 天多地域心跳与 p95 延迟条检视分钟级复盘时间线，或触发故障演练实测跨运营商仲裁如何拦截单点误报 | [beacon.templatecopy.com](https://beacon.templatecopy.com/) |
| [cipher](templates/cipher/) | 零知识证明、可验证计算、密码学基础设施与协议官网 | 托管算力证明节点订阅、企业级私有集群与安全审计服务 | 在首屏证明器改动任意一字节实时重算真 SHA-256 默克尔承诺并标出篡改比特差，拖动批大小测算单笔链上验证摊薄成本 | [cipher.templatecopy.com](https://cipher.templatecopy.com/) |
| [tempo](templates/tempo/) | 健身房、普拉提瑜伽馆、私教工作室与运动俱乐部站 | 体验课转化、10 次课包、月卡年卡会员与私教周期课 | 按训练器械与时段筛选七日排课并查看剩余工位，拖动每周训练频次当场算出单次、次卡与无限月卡的回本临界点 | [tempo.templatecopy.com](https://tempo.templatecopy.com/) |
| [fleet](templates/fleet/) | 高端租车、游艇包船、房车自驾与特种设备租赁站 | 按天与按周包租定金、季节里程会员卡、机场码头交接增值包 | 切换车型或船型即时联动正交工程侧视图，拨动租期、里程包与交接增值项自动折算周租长租阶梯折扣与含押金总价 | [fleet.templatecopy.com](https://fleet.templatecopy.com/) |
| [timber](templates/timber/) | 家装工装施工、全屋木作定制、建筑扩建与庭院营造站 | 付费上门勘测出图、定制施工合同、木石实体样板盒 | 拖动立面剖切尺对比毛坯拆改与完工木作细节，输入面积并点选木材石材样板档位当场算出主材人工分项预算与施工周次 | [timber.templatecopy.com](https://timber.templatecopy.com/) |
| [garage](templates/garage/) | 汽车新能源维保、精洗贴膜与透明工单本地技术门店站 | 工位维保预约、二手车上架检测定金、本地企业车队维保年单 | 选定动力架构并勾选维保项目，实时打印列明标准工时、原厂配件、零隐形耗材加价与最近空闲工位时段的透明施工单 | [garage.templatecopy.com](https://garage.templatecopy.com/) |
| [compass](templates/compass/) | 精品旅行社、徒步探险领队、小团定制游与户外路线站 | 小团席位定金、私家定制包团、户外领队向导预约 | 沿等高线海拔剖面拖动每日行程检视爬升、山屋海拔与路况，切换出发季节实时重算精确到克的基础背负装备清单与余位 | [compass.templatecopy.com](https://compass.templatecopy.com/) |
| [gallery](templates/gallery/) | 美术馆、当代画廊、摄影展览馆与限量版画藏品站 | 限量版画与原作询价直购、分时展览门票、赞助人会员年费 | 在展厅视听室切换北向天光、暖卤素射灯与暗房投影三种色温，开关 1.75 米观众剪影直观比对作品真实尺幅与装裱框型 | [gallery.templatecopy.com](https://gallery.templatecopy.com/) |
| [gazette](templates/gazette/) | 高密度行业资讯门户、财经科技早报与商业情报通讯站 | 专业情报付费订阅、企业多席位授权、早报冠名广告位、谷歌广告 | 按阅读时间预算在「2 分钟电报摘要」「10 分钟高管简报」与「完整大报版面」间一键变形全页排版，并按行业采编台即时过滤 | [gazette.templatecopy.com](https://gazette.templatecopy.com/) |
| [academy](templates/academy/) | 高校院系、科研实验室、独立学院与开放学术专著出版站 | 学位与高管短期工作坊招生、科研合作委托、学术出版赞助 | 跨学位方向勾选专攻实验室实时核算 ECTS 学分与奖学金抵扣后的净学费，每篇开放专著均支持一键切换并复制 BibTeX / APA 引文 | [academy.templatecopy.com](https://academy.templatecopy.com/) |
| [canon](templates/canon/) | 品牌视觉识别手册（VI）、企业设计系统与媒体资产中心 | 商业生态伙伴 UI 与导视组件授权包、品牌托管与设计系统交付 | 在 8×8 色彩矩阵实测任意品牌前背景配对的 WCAG 对比度与导视牌预览，开关 1.5 倍标志安全距卡尺，一键导出 Tailwind v4 与 W3C 令牌 | [canon.templatecopy.com](https://canon.templatecopy.com/) |
| [arcade](templates/arcade/) | 独立游戏官网、互动世界观图鉴、典藏版直售与媒体资料包 | 免平台抽成的游戏激活码直售、原声带合集、实体典藏版礼盒 | 在高低潮昼夜两态间切换水闸站矢量剖面图，看水位涨落点亮铜灯并揭开水下暗道与证词变化，配媒体记者一键复制资料台 | [arcade.templatecopy.com](https://arcade.templatecopy.com/) |
| [commons](templates/commons/) | 公益基金会、开源资助基金、环保信托与行业社区协会站 | 月捐守护人计划、单笔公益捐赠、企业公益冠名与专项资助 | 拨动月捐或单笔金额实时精确到分拆解至一线生态修复、开放传感网与独立审计三项账目，并折算成可感知的河岸修复米数 | [commons.templatecopy.com](https://commons.templatecopy.com/) |
| [monogram](templates/monogram/) | 个人主页、独立顾问名片、高管在线简历（CV）与付费咨询预约站 | 付费架构诊断预约、双周专项审计、按周兼职首席顾问（Fractional） | 在浅白、暖棉纸与夜间三种阅读纸张间零闪烁切换全站质感，拨动访客时区直观显示每日同步工作重叠时段，配可直印 PDF 的履历页 | [monogram.templatecopy.com](https://monogram.templatecopy.com/) |
| [apothecary](templates/apothecary/) | 线上药房、配方制剂馆与保健营养品独立站 | 非处方保健制剂售卖、30/90 天周期续订配送、药师配方咨询预约 | 在配方柜勾选最多三种制剂并切换续订周期，当场标出早晚错峰服用提醒、冷链保温发货标记与精确到分的日均花费 | [apothecary.templatecopy.com](https://apothecary.templatecopy.com/) |
| [kennel](templates/kennel/) | 宠物鲜粮营养独立站、户外牵引装备与洗护门店站 | 宠物周期鲜粮冻干订阅、项圈背带用品售卖、门店洗护美容预约 | 选猫犬种类、年龄阶段、运动量并拖动体重滑块，食盆标尺当场算出每日所需千卡、早晚克数勺量与每月鲜粮袋数 | [kennel.templatecopy.com](https://kennel.templatecopy.com/) |
| [cockpit](templates/cockpit/) | 运营数据看板、公开透明指标门户（Open Startup）与企业后台控制台站 | 白标客户数据汇报门户订阅、SaaS 高级分析席位、企业内部运营台商业授权 | 切换 7D/30D/QTD/YTD 统计窗口并拨动增购与流失基点实时重算净留存（NRR）与年化营收，按告警等级过滤工单队列并直出对账 CSV | [cockpit.templatecopy.com](https://cockpit.templatecopy.com/) |
| [airstrip](templates/airstrip/) | 支线包机、空程特价机票预订与通航航线时刻门户站 | 整舱包机定金、空程回程散客特价座位直订、高频通勤次卡与特种货运包机 | 在航程图点选起降航线，拨动乘员人数与行李公斤数，在整舱包机与空程单座票价间一键切换并实时核验飞行时长与载重安全余量 | [airstrip.templatecopy.com](https://airstrip.templatecopy.com/) |
| [cartograph](templates/cartograph/) | 交互式知识图谱、架构决策记录（ADR）图鉴与系统拓扑门户站 | 企业架构诊断与灾备审计服务、离线代码库图谱商业授权、技术尽职调查顾问单 | 点选四层安全域矢量架构图上的任意节点或开启故障演练开关，当场高亮上游调用方、朱红故障爆炸半径、降级逃生链路与对应架构决策记录（ADR） | [cartograph.templatecopy.com](https://cartograph.templatecopy.com/) |

四十一套共同的地方：站点信息集中在 `src/site.config.ts` 一个文件，内容一条一个文件放在 `src/content/`；网址还是 `https://example.com` 时整站不让搜索引擎收录，换成你的域名后自动放开；广告位、收款按钮、联盟链接都读配置，不填就不显示；关于、联系、隐私、条款页都有，卖东西的另有退款和配送页；字体、图片、脚本全部本地；`npm run check:site` 逐页自检，`npm run deploy` 发到 Cloudflare Workers。示例内容是英文、虚构的。需要 Node 22.23.4 或更新（Astro 7 的要求）。

## 怎么用

**终端里。** `npx tplcopy` 列出全部模板。`npx tplcopy <模板名> [目录]` 把一套复制到空目录里，然后进目录 `npm install`、`npm run dev`。把目录里的 `AGENTS.md` 交给你的 AI，告诉它你要什么站。目录里的 `README.md` 是写给人看的同一份说明。

**模块化积木块与离线 MCP 服务。** 四十一套样本同时拆解为 41 组视觉母体（`@theme` 令牌、本地字体栈、`DESIGN.md`）与 528 个标准化的 Astro 积木块（`chrome`、`hero`、`interactive`、`section`、`art`、`monetization`、`ui`）。工程书或任何 AI Agent 既可直接用命令行检索并跨模板抽离积木（连同其本地辅助模块一起写入目标项目），也可把 `npx tplcopy mcp` 配成零联网的本地 Stdio MCP 服务（提供 `list_dnas`、`get_dna`、`search_blocks`、`get_block`、`copy_template`、`copy_block` 六个工具）：

```bash
npx tplcopy blocks --group interactive
npx tplcopy dna forge --json
npx tplcopy block nexus/interactive/PatchbayConsole ./my-site
npx tplcopy mcp
```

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

**DeepSeek Harness。** 这个 npm 包本身就是 DSH 插件。在 DSH 侧栏打开「插件」，点「添加插件」，填 `tplcopy`，装好后说「建站：AI 工具导航站」或你要的任何站。插件注册一个技能 `templatecopy` 和一个取书工具 `templatecopy_book`，工具把随包带的工程书一段一段交给模型（先取 `part=toc`）。书和四十一套模板都随包带着，挑模板、取模板都不联网，插件也不读你的任何钥匙。不装插件的话，把 `skills/templatecopy` 放进工作区的 `.dsh/skills/`，说同样的话。

## 怎么加新模板

新模板放 `templates/<名字>/`，是一个从零写的独立 Astro 项目，必备 `AGENTS.md`（I-Lang 工程书）、`README.md`、`LICENSE`、带 `check:site` 和 `deploy` 的 `package.json`、`wrangler.jsonc`、`src/site.config.ts`、`scripts/check-site.mjs`、`.gitignore`。在 `templates.json` 加一条，在 `books/BOOK.md` 写上它对应什么站，两份 README 的表各加一行，跑 `npm test`。完整清单见 [AGENTS.md](AGENTS.md)。

## 许可证

MIT，版权 Eastsoft Inc.，见 [LICENSE](LICENSE)。字体通过 npm 从 Fontsource 安装，各自遵循 SIL Open Font License。
