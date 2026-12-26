::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:DSH-TEMPLATE-CARTOGRAPH]
[VERSION:1.0]
[DATE:2026-12-26]
[LANG:zh]

::STATE{@SITE, template:cartograph, kind:交互式知识图谱 架构决策记录（ADR）图鉴与系统拓扑门户站, demo_brand:VeldMap Atlas, stack:Astro_7_Tailwind_4, output:dist, host:Cloudflare_Workers}

::FACT{context|conf:confirmed}
  T:这是 cartograph 模板，定位为 交互式知识图谱、架构决策记录（ADR）图鉴与系统拓扑门户站。示例品牌 VeldMap Atlas 及站内所有机构名、地址、批号、价格与数据均为英文虚构样本。
  T:全部站点级设置集中在 src/site.config.ts；全部条目化业务数据按一条一文件存放在 src/content/nodes/*.json 与 src/content/plans/*.json。
  T:首页按羊皮纸测绘地图册与故障爆炸半径图鉴七段架构编排（AtlasFolioHero 配 MeridianAtlasSvg 等高线与四信任域经线图版、BlastRadiusMap 泳道断路与爆炸半径沙盘、DecisionChronicle ADR 编年录、TrustZoneMatrix、DueDiligenceDeliverables、CartographerFaq、AtlasEditionBand）。
  T:当网址仍为 https://example.com 时，全站页面输出 noindex 且 robots.txt 禁止抓取；改成正式域名后自动放开收录。
  T:广告位（AdSlot）与收款结账按钮（CheckoutLink）严格读取 src/site.config.ts，未填写时静默隐藏或回退到咨询页，绝不渲染空框。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:1|status:active}
  target: 将 cartograph 模板定制为用户自己的真实业务网站并发布到用户自己的 Cloudflare Workers
  ACCEPT: npm run build 退出码 0 且 npm run check:site 全部通过且正式域名可访问
  NON_GOALS: 替用户编造未确认的资质、价格、证言或把密钥写进代码仓库
  DONE_WHEN: 线上正式域名验收通过且虚构示例内容已全部替换完毕

::BOUNDARY{never:保留示例中的虚构品牌名、虚构参数、虚构价格或地址直接上线|scope:permanent}
::BOUNDARY{never:删除 about contact privacy terms refund 与 404 等必备合规页面|scope:permanent}
::BOUNDARY{never:从第三方 CDN 加载字体、脚本或图片|scope:permanent}
::BOUNDARY{never:把 CLOUDFLARE_API_TOKEN 或任何密钥写入仓库文件|scope:permanent}

::RULE{ask_five_things then 动手前向用户确认五件事，正式站名、一句话定位、主营产品或套餐、正式域名、联系邮箱；收款链接与广告 ID 有则填，无则留空|source:本书}
::RULE{config_then_content then 先改 src/site.config.ts，再逐个替换 src/content/nodes/*.json 与 src/content/plans/*.json 中的条目，保持字段符合 src/content.config.ts 校验|source:本书}
::RULE{external_links_new_tab then 所有指向站外的链接必须带 target=_blank 与 rel=noopener|source:本书}

::MODULE{FLOW|title:定制与上线步骤}
  [STEP] 1 向用户确认五项基础信息，运行 npm install 安装本地依赖（需 Node 22.23.4 或更新）。
  [STEP] 2 修改 src/site.config.ts 中的品牌名、口号、描述、正式域名 url、联系邮箱、公司主体、收款链接与可选广告 ID。
  [STEP] 3 替换 src/content/nodes/*.json 与 src/content/plans/*.json 为用户真实业务数据，核对首页互动组件 BlastRadiusMap 联动正常。
  [STEP] 4 对照 README.md 上线前核对表逐项清零虚构样本，运行 npm run build 与 npm run check:site 确保 0 错误。
  [STEP] 5 运行 npm run preview 请用户验收本地预览；用户确认并自行配置 CLOUDFLARE_API_TOKEN 与 CLOUDFLARE_ACCOUNT_ID 环境变量后，修改 wrangler.jsonc 的 name 并运行 npm run deploy 上线。

::RUBRIC{A1: 静态构建零错误|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 全站链接与零外链资源自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{content_schema_error then 对照 src/content.config.ts 的 zod 字段定义修正对应 JSON 文件|cloudflare_auth_error then 请用户核对环境变量中的 Edit Cloudflare Workers 令牌与 Account ID}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }
::ILANG::v5.0::ENGINEERING_BOOK
