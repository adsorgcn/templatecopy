# cipher：零知识证明、加密协议、可验证计算与 Web3 链上基建官网模板

## 这是什么站

一套极简黑曜石底色配 **1-Bit Bayer 有序抖动点阵几何插画** 的密码学协议与可验证计算官网模板。视觉上彻底摒弃了币圈常见的紫色霓虹渐变和悬浮发光球，采用近黑底色（`#08090B`）、高对比纯白与冷灰双色标题（第一行纯白 `#F5F7FA`，第二行冷灰 `#939CA9`）、`1px` 结构细线、纯数字章节编号与冰青色验证信号（`#5EEAD4`）。示例品牌叫 **Nullproof**（虚构），定位是“把成百上千笔状态转移压缩进 11.8 kB 定长零知识收据的开源证明协议与多 GPU 证明集群”。

首屏和 `/verifier/` 页内置了一台**真正调用浏览器原生 Web Crypto API（`crypto.subtle.digest('SHA-256')`）的交互式状态承诺证明器、防篡改检测器与批量结算成本模拟器**：访客可以切换 4 类电路负载（Rollup 状态批处理、隐私准备金偿付证明、跨链轻客户端区块头证明、量化 AI 推理收据），拖动 `64` 到 `4,096` 笔批量滑块实时重算单笔摊薄验证成本（例如 `$0.0420 → $0.0007 / op`），点击 **Seal Proof** 锁定 64 位十六进制 SHA-256 状态根；随后只要在状态载荷输入框里改动任意一个字符（或点 **Mutate 1 byte**），防篡改检测器会立刻算出实时哈希雪崩位数（约 128/256 bits 翻转）并标红告警 `PROOF MISMATCH · ROOT DIVERGED`，在 `/verifier/` 页还会同步高亮 `L0 → H01 → ROOT` 的整条失效默克尔路径。

全站页面齐全：首页（`/`）、完整默克尔树验证游乐场（`/verifier/`）、可按类别筛选的 6 套标准电路目录与规格页（`/circuits/` 及 `/circuits/[slug]/`）、4 份第三方安全审计档案与修复哈希表（`/audits/`）、自托管开源证明器 vs 托管多 GPU 集群 vs 独享排序器定价页（`/pricing/`，含年付/月付切换与 320px 安全横向滚动对比矩阵）、4 篇密码学与分布式系统研究手记（`/research/`、详情页及 RSS）、基金会与团队介绍（`/about/`）、商务/审计/安全披露联系页（`/contact/`）、隐私政策（`/privacy/`）、服务条款与**非金融/无代币募资法律声明**（`/terms/`）、SLA 与退款政策（`/refund/`）以及默克尔未包含证明风格的 `404`。示例文案全英文、全虚构。

## 适合拿来赚什么钱

1. **卖托管证明集群与高并发 RPC 订阅（Hosted Prover Cluster）**：开源电路和本地验证器走 Apache-2.0 / MIT 免费开放攒开发者生态，生产环境高吞吐多 GPU 证明接口按月/按年订阅加超额计费。`/pricing/` 页按钮直接读取 `src/site.config.ts` 的 `payments.links`，填入收款链接即可收款；留空时自动回退到带套餐预选参数的 `/contact/`。
2. **接独享排序器、私有裸金属集群与定制电路审计合同（Dedicated Sequencer & Custom Circuit Audits）**：机构客户需要单租户物理隔离、定制算术电路开发或形式化验证签字，走 Dedicated Sequencer 档位与审计咨询入口签大额年框。
3. **发放或募集生态赞助与研究资助（Ecosystem Grants / Sponsorships）**：首页与定价页均预留生态资助与赞助入口（读 `src/site.config.ts` 的 `grantUrl`，留空自动跳 `/contact/?topic=grant`）。
4. **密码学技术文章挂可选广告**：在 `src/site.config.ts` 填入 `ads.adsenseClient` 后，`/research/*` 研究手记底部会自动加载广告位并生成 `/ads.txt`；留空则全站零第三方脚本。

## 本地看效果

安装 Node.js 22.23.4 或更新版本，在本目录运行：

```bash
npm install
npm run dev
```

浏览器打开终端提示的本地地址即可体验交互式 SHA-256 证明器与全部内页。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：协议名称、SDK 包名（`sdkPackage`）、CLI 命令名（`cliBinary`）、一句话口号（`tagline`）、默认 SEO 描述、协议版本号、定长证明体积（`proofSize`）、验证耗时（`verifyTime`）、正式域名 `url`、联系邮箱与分栏收件箱、法律实体名称与注册地址、源码仓库与规范链接、安装命令、导航、页脚、各档位结账链接（`payments.links`）、表单后端地址和广告发布商 ID，全部集中在此文件。**先改它**。`url` 仍是 `https://example.com` 时全站自动输出 `noindex` 且 `robots.txt` 禁止收录；改成正式域名后自动放开。
- `src/content/`：所有结构化业务数据按文件独立存放：
  - `workloads.json`：首页与 `/verifier/` 交互式证明器的 4 组电路负载、默认状态 JSON、兄弟叶子节点及单笔 L1 成本与摊薄参数。
  - `circuits/*.md`：6 套标准零知识电路（约束门数、证明体积、GPU 耗时、内存峰值、公开输入、私有见证与 SDK 代码示例）。
  - `audits/*.md`：第三方安全审计档案（审计机构、审计日期、Git Commit 哈希、覆盖模块与漏洞修复对照表）。
  - `plans/*.json`、`compare.json`、`faq.json`：三档证明基础设施定价、12 项能力对比矩阵与常见问题（自动生成 `FAQPage` 结构化数据）。
  - `team/*.json` 与 `research/*.md`：核心密码学团队资料与研究论文。
  - `legal/*.md`：隐私政策、服务条款（含非金融及无代币发行声明）、SLA 与退款政策（支持 `{{site.name}}`、`{{site.sdkPackage}}`、`{{company.legalName}}` 等自动占位符）。
- `public/favicon.svg`、`src/components/Mark.astro` 与 `src/components/BayerDither.astro`：品牌像素印章与四款 1-Bit Bayer 点阵插画（`sphere`、`merkle`、`hypercube`、`horizon`）。修改 `src/site.config.ts` 的站名或口号后运行 `npm run og`，会用本地字体轮廓重绘 `public/og.png`（1200×630 分享卡片）。
- `src/styles/global.css`：顶部的 `@theme` 定义黑曜石底色、双色标题灰阶、冰青色强调色与本地字体，完整色彩对比度见 `DESIGN.md`。

## 上线前必换

Nullproof 协议、基金会实体、电路跑分、审计报告、研究论文和团队成员全部是为演示虚构的。正式上线前请逐项核对并替换为你自己的真实数据，尚未具备的模块请如实精简：

- **SDK 包名、安装命令与外部仓库链接**：`src/site.config.ts` 里的 `@nullproof/sdk`、`nullproof`、`https://get.example.org/nullproof`、`code.example.org`、`specs.example.org`、`forum.example.org`、`status.example.org`，以及 `src/content/circuits/*.md` 代码示例里的 `https://prover.example.org`，全部换成你真实的包名、仓库、文档站和 RPC 域名。
- **11.8 kB 证明体积、1.9 ms 验证耗时与批量成本数据**：`src/site.config.ts` 的 `protocolVersion`、`proofSize`、`verifyTime`；`src/content/workloads.json` 里的 L1 直接执行成本（`$0.042` 等）、固定结算成本与证明耗时参数；`src/pages/index.astro` 首屏四格指标条；`scripts/make-og.mjs` 底部的状态根与节省比例文字（改完运行 `npm run og`）。必须全部替换为你协议实测的真实基准数据。
- **6 套虚构标准电路**：`src/content/circuits/*.md` 下的 6 套电路（`NP-CIR-01` 至 `NP-CIR-06`）及其门数（`1,048,576` 等）、峰值内存与输入定义，换成你实际提供的电路、SDK 模块或预编译合约。
- **4 份虚构第三方安全审计档案（严禁带假审计上线）**：`src/content/audits/*.md` 里的四家审计机构（Kestrel Formal Verification Labs、Monolith Cryptographic Assurance、Vane Distributed Systems Audit、Cairn Security Research）、Git Commit 哈希（`8f3a91c4e7b2` 等）与漏洞编号全是虚构示例；页眉公告条 `site.announcement` 也引用了该虚构审计。**上线前必须换成你真实获得的审计报告与真实 Commit 哈希；若尚未完成外部审计，请如实清空虚构审计报告并关闭公告条，切勿伪造安全审计背书。**
- **定价档位、SLA 承诺与收款链接**：`src/content/plans/*.json`（开源版 `$0`、托管集群年付 `$390/月` / 月付 `$480/月`、独享排序器定制）、`src/content/compare.json`、`src/content/faq.json`、`src/pages/contact.astro` 下拉框价格文字，以及 `src/content/legal/refund.md` 中的 14 天退款与 `99.95%` 可用性赔付表，按你的真实计费规则修改，并在 `src/site.config.ts` 的 `payments.links` 填入真实结账链接。
- **研究团队与密码学论文**：`src/content/team/*.json` 四位研究员姓名与履历、`src/content/research/*.md` 四篇论文及内嵌测试表格、`src/pages/about.astro` 里的里程碑时间线，全部换成你团队的真实成员与技术文章。
- **法律实体、司法管辖与合规声明**：`src/site.config.ts` 的 `company`（当前为虚构的瑞士楚格基金会 `Nullproof Foundation`）与联系邮箱；`src/content/legal/` 下的隐私政策、服务条款（当前写明瑞士法律管辖及非金融/无代币发行声明）和退款政策，请务必按你实际注册主体、业务形态与律师意见审定后再上线。

## 怎么上线

1. 在 `src/site.config.ts` 将 `url` 改为你的正式域名（如 `https://yourprotocol.org`，末尾不带斜杠），运行 `npm run og` 重新生成分享卡片。
2. 将 `wrangler.jsonc` 中的 `"name"` 改为你的站点英文小写连字符名称。
3. 登录 Cloudflare：本地电脑运行 `npx wrangler login`；无浏览器远程环境请在 Cloudflare 后台使用 **Edit Cloudflare Workers** 模板创建 API 令牌，在终端环境变量中导出 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`（严禁把密钥写进仓库文件）。
4. 依次运行构建、自检与部署：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会逐页校验标题、描述、唯一 `<h1>`、内部链接可达性、外链 `target="_blank" rel="noopener"` 以及必备法律页，输出 `全部通过` 后即可绑定正式域名上线。需要让 AI 自动完成改站与上线，直接让它阅读本目录的 `AGENTS.md`。
