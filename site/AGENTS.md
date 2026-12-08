::ILANG::v5.0::ENGINEERING_BOOK
[TYPE:engineering_book]
[ID:TEMPLATECOPY-SITE-PAGES]
[VERSION:2.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@SITE, site:https://adsorgcn.github.io/templatecopy/, kind:GitHub Pages 伴生页 开发者和 AI agent 的快速上手, stack:Astro 静态站 + Tailwind v4, output:dist, base:/templatecopy, host:GitHub Pages, workflow:.github/workflows/pages.yml}
::STATE{@MAIN, site:https://templatecopy.com, role:主站 选模板 看案例和演示都在主站, case_page:https://templatecopy.com/templates/<模板名>/}

::FACT{context|conf:confirmed}
  T:这是 Template Copy 仓库 site 目录里的 GitHub Pages 伴生页，地址 https://adsorgcn.github.io/templatecopy/ ；主站是 templatecopy.com，不在这个目录。
  T:伴生页只写开发者和 agent 用法：各家 agent 怎么装、CLI、一套模板的结构、怎么加模板、templates.json 字段；模板介绍只留一行一套，链到主站案例页。
  T:每页顶部的黄条和页脚前的收尾段都显眼地链回 templatecopy.com；canonical 指本页自己，不做跨域 canonical。
  T:站挂在子路径 /templatecopy 下；站内链接和 public 里的文件一律经 src/lib/url.ts 的 href() 或 abs() 生成，别手写以 / 开头的地址。
  T:包名和所有命令集中在 src/data/cli.ts，包名改了只改这一个文件，再 npm run og 重画分享图。
  T:模板清单、站型、文件数、内容集合在构建时从仓库根目录的 templates.json 和 templates/ 读出（src/data/repo.ts），新模板下次构建自动出现。
  T:src/data/templates.ts 只放每套的示例品牌名和首屏底色；截图在 public/shots，由 npm run shots 生成，构建后没用到的尺寸会从 dist 里删掉。
  T:设计说明在 DESIGN.md，配色、字体、母题和交互都按它改，不另起一套。

::OBJECTIVE{id:g1|owner:user|trust:trusted|version:2|status:active}
  target: 修改伴生页文字或结构，或让新模板出现在伴生页上
  ACCEPT: npm run build 0 错 + npm run check:site 全部通过 + 推到 main 后 Pages 工作流成功
  DONE_WHEN: 主人看过本地预览并确认

::BOUNDARY{never:在公开页面写私人邮箱|scope:permanent}
::BOUNDARY{never:在公开页面提模板的参考来源、别家模板库的名字或作者|scope:permanent}
::BOUNDARY{never:从第三方加载字体、脚本、图片|scope:permanent}
::BOUNDARY{never:没有主人明确指令就推送、部署、改 GitHub Pages 设置或改别的仓库|scope:permanent}
::BOUNDARY{never:把主站的介绍文案照搬到伴生页|scope:permanent}

::RULE{base_path then 新加的站内链接、图片、脚本地址都用 href()，绝对地址用 abs()；check:site 会把没带 /templatecopy 的站内地址报出来|source:本书}
::RULE{one_name_file then 页面上出现包名或命令时从 src/data/cli.ts 取，不在页面里写死|source:本书}
::RULE{facts_from_repo then 命令、插件名、市场名、CLI 参数以仓库里的 README.md、bin/templatecopy.mjs、.claude-plugin 和 .codebuddy-plugin 为准，不凭记忆写|source:本书}
::RULE{links then 外链一律新窗口打开并带 noopener；新加链接照做|source:本书}

::MODULE{FILES|title:常改的文件}
  T:src/data/cli.ts（包名、命令、插件命令、主站和案例页地址、安装块）
  T:src/site.config.ts（站名、网址、描述、导航）
  T:src/pages/index.astro（快速上手首页）
  T:src/pages/cli.astro、src/pages/anatomy.astro、src/pages/add-a-template.astro（三页参考）
  T:src/styles/global.css（配色、字体、版式、动效）
  T:scripts/check-site.mjs（成品自检，按 base 检查）
  T:scripts/make-og.mjs（分享图 public/og.png 和触屏图标）
  T:scripts/shoot.mjs（截图，本地静态服务用 127.0.0.1 的 4511 起的端口）
  T:../.github/workflows/pages.yml（推到 main 时构建并发布）

::MODULE{FLOW|title:新模板上到伴生页}
  [STEP] 1 确认新模板已在 templates/<slug> 下、已写进 templates.json，并在它自己的目录跑过 npm run build。
  [STEP] 2 在 src/data/templates.ts 加一条 slug、demoBrand、ground。
  [STEP] 3 在 site 目录运行 npm install（第一次），再运行 npm run shots -- ../templates <slug>，只截新的这一套。
  [STEP] 4 运行 npm run build，再运行 npm run check:site，两个都要 0 错。
  [STEP] 5 运行 npm run preview，把本地地址给主人看；主人确认后等他下令再推送。

::RUBRIC{A1: 构建通过|check:cmd|run:"npm run build"|expect:0}
::RUBRIC{A2: 成品自检通过|check:cmd|run:"npm run check:site"|expect:0}

::FALLBACK{构建报找不到 templates.json then 在 site 目录里运行构建，或设环境变量 TEMPLATECOPY_ROOT 指向仓库根目录|check:site 报没带 /templatecopy 前缀 then 那个地址改用 href() 生成|截图脚本报找不到浏览器 then 设置环境变量 CHROME_PATH 指向 Chrome 或 Edge 的可执行文件|Pages 工作流部署失败 then 让主人在仓库 Settings 的 Pages 里把 Source 设成 GitHub Actions}

::PRIORITY{ owner_decision > BOUNDARY > OBJECTIVE > RUBRIC > RULE }

::ILANG::v5.0::ENGINEERING_BOOK
