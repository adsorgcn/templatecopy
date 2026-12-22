# beacon：系统状态监控、安全合规信任中心与基础设施 SaaS 模板

## 这是什么站

一套冷白工程手册与安全审计报告质感的**系统可用性监控（Uptime Monitoring）、公开状态页（Public Status Page）与安全合规信任中心（Security & Compliance Trust Center）**静态官网模板。示例品牌叫 **Watchpost**（纯属虚构），定位是“多运营商共识探测、公开事故时间线与实时安全合规证据一体化平台”。

首页首屏与 `/status/` 页内置可交互的**90 天多区域心跳拨盘与故障升级演练器（90-Day Multi-Region Heartbeat Scrubber & Escalation Simulator）**：访客可切换全球共识、北美、欧洲、亚太四个探测区，在 90 根每日可用率与 `p95` 握手延迟柱状条上滑动或键盘步进，查看每日合成探测次数（`2,880 synthetic checks`）与 `p95` 延迟；点选历史降级日（`Day 31` 与 `Day 68`）即刻展开精确到秒的 UTC 故障根因与恢复时间线；点击 **Simulate Incident Drill**（`TLS Expiry < 7d`、`p95 Spike > 800ms`、`2-Region Quorum Loss`），还能直观看到 5 个不同运营商 ASN 节点如何先过滤单节点网络抖动误报（`0 false pages`），再按阈值触发升级策略。

全站页面齐全：首页、实时风格公开状态页样本（`/status/`，含 6 大核心服务矩阵、区域节点延迟表与 90 天事后复盘档案）、安全合规信任中心样本（`/trust/`，含审计报告申请、信封加密架构图、可按域筛选的实时控制项矩阵、分处理商名录与漏洞披露政策 VDP）、价格页（`/pricing/`，月付/年付切换、探测频率与 SLA 误差预算计算器、320px 窄屏自适应对比表）、更新日志（含详情与 RSS）、可靠性与安全技术博客（含详情、RSS 与可选谷歌广告位）、关于、联系、登录、注册、隐私政策、服务条款、退款政策和 404 页。所有字体与架构 SVG 全部本地自托管，零第三方外部请求。

## 适合拿来赚什么钱

- **卖基础设施、监控与开发者 SaaS 订阅**：价格页套餐按钮直接读取 `src/site.config.ts` 中的 `payments.links`，填入收款平台结账链接即可收款；留空时自动携带 `?plan=...&billing=...` 跳转到注册页。
- **签企业级合规与年框大单**：自带 `/trust/` 安全信任中心与 `/status/` 公开状态页，直接消除大客户采购安全评审阻力，把审计报告索取和企业版需求引流到 `/contact/?topic=security` 或 `sales`。
- **靠技术复盘与安全长尾文章变现**：关于 BGP 共识探测、事故复盘（Postmortem）、TLS 证书续期陷阱的技术博客承接高价值搜索流量；在 `src/site.config.ts` 填入 `ads.adsenseClient` 后自动开启文章底部广告位并生成 `/ads.txt`（留空则全站不输出一行广告代码）。

## 本地看效果

安装 Node.js 22.23.4 或更新版本后，在本目录执行：

```bash
npm install
npm run dev
```

打开终端显示的本地地址（默认 `http://localhost:4321`）即可实时预览与热更新。

## 改成你自己的站要改哪些文件

- `src/site.config.ts`：站名、口号、默认描述、正式网址、联系邮箱、公司主体名称与地址、外部链接、顶部导航、公告条、页脚分栏、套餐结账链接、登录注册后端地址、联系表单地址与广告账号全部集中在这一个文件。**第一步先改它。** 当 `url` 仍为 `https://example.com` 时，全站自动输出 `noindex` 且 `robots.txt` 禁止抓取；改成你的正式域名后自动放开收录。
- `src/content/`：全站结构化内容目录，一条内容一个文件（或结构化列表文件）：
  - `probes.json`：首屏与状态页 90 天多区域心跳拨盘的数据源与历史降级日时间线
  - `services.json`：`/status/` 与首页展示的 6 个核心受监控服务组件
  - `incidents/*.json`：`/status/` 底部的历史事故复盘与维护记录
  - `controls.json`：`/trust/` 信任中心实时控制项矩阵
  - `subprocessors.json`：`/trust/` 信任中心第三方基础设施分处理商名录
  - `plans/*.json`：3 个订阅套餐（`id` 对应 `site.config.ts` 里 `payments.links` 的键名）
  - `compare.json`：价格页功能对比表
  - `faq.json`：首页与价格页常见问题（自动输出 `FAQPage` 结构化数据）
  - `features.json`：首页侧栏工程能力卡片与遥测读数
  - `logos.json`：客户字标展示条
  - `changelog/*.md`：产品版本更新日志
  - `blog/*.md`：可靠性与安全工程文章
  - `team/*.json`：团队成员与博客作者信息
  - `legal/*.md`：隐私政策（`privacy.md`）、服务条款（`terms.md`）、退款政策（`refund.md`）
- `public/favicon.svg` 与 `src/components/Mark.astro`：浏览器图标与左上角品牌图形。修改 `site.config.ts` 的站名或口号后，运行 `npm run og` 会用本地字体轮廓重新生成 `public/og.png`（1200×630 分享卡片）。
- `src/styles/global.css`：顶部的 `@theme` 定义了档案冷白纸色、靛青墨色、群青主行动色、正常绿与降级琥珀色以及三套本地变量字体，详见 `DESIGN.md`。

## 怎么加一条内容

在对应目录参照已有文件新建或修改即可，构建时会自动校验所有字段：

- 写技术博客：在 `src/content/blog/` 新建 `文章英文名.md` → 生成 `/blog/文章英文名/`，`author` 对应 `src/content/team/` 下的作者文件名，`cover` 可选 `quorum-mesh`、`tls-chain`、`escalation-tree`、`envelope-kms`、`evidence-ledger`、`bgp-anycast` 六种技术插图之一。
- 发版本更新日志：在 `src/content/changelog/` 新建 `.md` 文件。
- 记一条状态页事故复盘：在 `src/content/incidents/` 新建 `.json` 文件。
- 更新控制项或分处理商：直接编辑 `src/content/controls.json` 或 `src/content/subprocessors.json`。
- Markdown 正文内可使用 `{{site.name}}`、`{{site.email}}`、`{{site.url}}`、`{{site.support}}`、`{{site.security}}`、`{{company.legalName}}`、`{{company.address}}` 占位符，构建时自动带入配置。

## 上线前必换

模板中的 **Watchpost** 品牌、可用率指标、事故记录、安全合规审计证明、分处理商与团队人物**全部是为演示编造的虚构样本**。正式上线前必须逐项替换为你自己的真实数据，没有对应事实的条目必须删除，绝不能带着虚构合规声明或假数据上线：

- **【重中之重】`/trust/` 信任中心里的安全审计认证与加密声明**：`src/pages/trust.astro` 中的四项审计与合规样本卡片（Independent Type II Controls Audit、ISO/IEC 27001:2022 Alignment、GDPR/SCC Posture、Annual Grey-Box Penetration Test）、信封加密与 HSM 密钥轮换描述、漏洞披露响应时效（24h/72h）以及示例 PGP 公钥指纹，外加 `src/content/controls.json` 中的 8 条自动化控制项。**未实际取得的安全认证、审计报告或未实施的加密控制必须全部删除或如实改写，虚假合规声明属于严重法律与商业合规风险！**
- **第三方分处理商名录（Sub-processors）**：`src/content/subprocessors.json` 中的 6 家基础设施供应商（Vespera Compute、Northbridge Object Vault 等，链接指向 `*.example.org`）全为虚构，必须替换为你实际使用的云厂商、邮件服务商与支付处理商真实名单。
- **监控可用率、节点数与历史事故数据**：`src/content/probes.json`、`src/content/services.json`、`src/content/incidents/*.json` 以及首页、页眉、关于页和 `scripts/make-og.mjs` 中的 `99.984%` SLA、`p95: 34 ms`、`24 POPs`、`340+ teams`、`1.8 billion monthly handshakes` 等运营数字，请全部换成你产品的真实监控指标或如实删除。
- **客户字标（Logo 条）**：`src/content/logos.json` 中的八家公司名称均为虚构；没有获得真实客户展示授权前，请在 `src/pages/index.astro` 移除该信任条。
- **评分与评价结构化数据**：本模板未输出任何星级评分、`aggregateRating` 或 `review` 结构化数据；日后若自行添加客户评价，只允许使用真实评价。
- **套餐价格、计算器阶梯与收款链接**：`src/content/plans/*.json`、`src/content/compare.json`、`src/components/CheckCalculator.astro` 与 `src/content/faq.json` 中的免费额度、探测间隔、14 天试用、30 天退款保证及 `99.99%` SLA 承诺，需与你的真实商务条款一致，并在 `src/site.config.ts` 的 `payments.links` 填入真实结账链接。
- **团队成员与博客署名**：`src/content/team/*.json` 中的五位成员姓名与履历均为虚构，`src/pages/about.astro` 和 `src/content/blog/*.md` 文章作者均引用此处，请替换为真实团队或统一署名为公司工程团队。
- **公司主体、联系方式与法律条款**：`src/site.config.ts` 中的 `company`（法定名称、西雅图示例地址、成立年份）、`email` / `emails`、`social`（`*.example.org`），以及 `src/content/legal/` 下的 `privacy.md`、`terms.md`、`refund.md`（含适用美国华盛顿州法律等条款），上线前必须按你所在司法辖区与真实业务改写。

## 怎么上线

先在 `src/site.config.ts` 将 `url` 改为你的正式域名（不带末尾斜杠），运行 `npm run og` 重新生成分享大图，再按以下三步发布到 Cloudflare Workers 静态站点：

1. **认证 Cloudflare**：本地电脑可运行 `npx wrangler login` 登录；无浏览器远程环境请在 Cloudflare 后台 **Account API tokens → Create Token** 选用 **Edit Cloudflare Workers** 模板创建令牌，复制 Account ID，在终端设置环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`（切勿写进代码文件）。
2. **修改项目名**：打开 `wrangler.jsonc`，把 `"name": "beacon-site"` 改为你的英文小写连字符站名。
3. **构建、自检并部署**：

```bash
npm run build
npm run check:site
npm run deploy
```

`npm run check:site` 会逐页核查标题、描述长度、唯一 `<h1>`、站内链接、外链 `target="_blank" rel="noopener"`、第三方资源零偷加载以及必备合规页，显示 `全部通过` 后即可安心上线。

绑定正式域名：若域名在同一 Cloudflare 账号下，可在 `wrangler.jsonc` 添加 `"routes": [{ "pattern": "你的正式域名", "custom_domain": true }]` 后再次 `npm run deploy`，或在 Cloudflare 后台该 Worker 的 **Settings → Domains & Routes** 中绑定 Custom Domain。

若由你自己的 AI 助手代为改站和上线，让它直接阅读本目录下的 `AGENTS.md` 即可。
