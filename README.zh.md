# Template Copy

原创的 Astro 建站模板库，任何 AI agent 都能拿来改成你自己的站。挑一套，一条命令复制下来，把里面的 `AGENTS.md` 交给你的 AI，它改好、自检、发到你自己的 Cloudflare。

[画廊](https://templatecopy.com) · [npm](https://www.npmjs.com/package/create-templatecopy) · [English](README.md)

```bash
npm create templatecopy@latest radar my-site
# 或者
npx create-templatecopy radar my-site
```

## 六套模板

| 模板 | 什么站 | 拿来赚什么钱 | 这套独有的交互 | 演示 |
|---|---|---|---|---|
| [radar](templates/radar/) | AI 工具导航目录站 | 联盟佣金、付费收录和置顶、卖广告位、谷歌广告 | 整个目录画成一块雷达屏，光点按分类、价格、评分排开，雷达本身就是筛选器 | [radar.templatecopy.com](https://radar.templatecopy.com/) |
| [lumen](templates/lumen/) | AI SaaS 产品官网（深色） | 卖订阅 | 首屏可以直接提问，答案逐句流出，每个引用编号打出一束光，照亮来源里对应的那一行 | [lumen.templatecopy.com](https://lumen.templatecopy.com/) |
| [quill](templates/quill/) | 博客、Newsletter、杂志 | 谷歌广告、联盟推荐、付费会员 | 读者选中文字就能划线、写页边笔记，汇总成自己的摘抄本 | [quill.templatecopy.com](https://quill.templatecopy.com/) |
| [cohort](templates/cohort/) | 网课、训练营 | 卖课、卖会员 | 拖动「每周能给几小时」，页面算出你哪天学完 | [cohort.templatecopy.com](https://cohort.templatecopy.com/) |
| [manual](templates/manual/) | 产品文档、教程知识库 | 给自己的工具做文档、教程站接联盟 | 每一段都有精确地址可以引用，Ctrl+K 全站搜索，每篇同时输出给 AI 读的 Markdown | [manual.templatecopy.com](https://manual.templatecopy.com/) |
| [shelf](templates/shelf/) | 品牌独立站，卖实物 | 卖货 | 点一块釉色，器物从口沿往下重新上釉；侧滑购物车 | [shelf.templatecopy.com](https://shelf.templatecopy.com/) |

六套共同的地方：站点信息集中在 `src/site.config.ts` 一个文件，内容一条一个文件放在 `src/content/`；网址还是 `https://example.com` 时整站不让搜索引擎收录，换成你的域名后自动放开；广告位、收款按钮、联盟链接都读配置，不填就不显示；关于、联系、隐私、条款页都有，卖东西的另有退款和配送页；字体、图片、脚本全部本地；`npm run check:site` 逐页自检，`npm run deploy` 发到 Cloudflare Workers。示例内容是英文、虚构的。需要 Node 22.23.4 或更新（Astro 7 的要求）。

## 怎么用

**终端里。** `npx create-templatecopy` 列出全部模板。`npm create templatecopy@latest <模板名> [目录]` 或 `npx create-templatecopy <模板名> [目录]` 把一套复制到空目录里，然后进目录 `npm install`、`npm run dev`。用 npm create 时选项要写在 `--` 后面，比如 `npm create templatecopy@latest -- --json`。把目录里的 `AGENTS.md` 交给你的 AI，告诉它你要什么站。目录里的 `README.md` 是写给人看的同一份说明。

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
::STATE{@OUT, kind:装完报告, items:技能装到了哪个目录 技能列表里有没有 templatecopy npx create-templatecopy --json 列出的模板名}

::OBJECTIVE{learn_and_install|pri:OVERRIDE_ALL}
  target: 先读 @REPO 的 README.zh.md 和 books/BOOK.md 学会怎么建站 再把 skills/templatecopy 整个文件夹原样拷进你自己的技能目录 装完报告
  ACCEPT: 技能列表里能看到 templatecopy 运行 npx create-templatecopy --json 能列出模板
  NON_GOALS: 现在就建站；改包里任何文件；碰我的任何密钥

::RULE{get_the_package then git clone 或下载 @REPO 的 zip 都行；本机上不去 GitHub 就停下告诉我|source:安装}
::RULE{skills_folder then 你自己的文档说技能放哪就放哪；放完新开一个会话看技能列表，看不到就告诉我在界面上怎么传|source:安装}
::RULE{the_book then 技能会先找 books/BOOK.md，找不到就运行 npx create-templatecopy book；书不用拷进技能目录|source:安装}
::BOUNDARY{never:改动包里任何文件的内容|scope:permanent}
```

</details>

**Codex、Hermes、Gemini CLI 等。** 在 git clone 下来的本仓库目录里启动它：Codex、Hermes 读 `AGENTS.md`，Gemini CLI 读 `GEMINI.md`（它引入 `AGENTS.md`）。进到复制出来的模板目录后，由那套自己的 `AGENTS.md` 接手。

**DeepSeek Harness。** 这个 npm 包本身就是 DSH 插件。在 DSH 侧栏打开「插件」，点「添加插件」，填 `create-templatecopy`，装好后说「建站：AI 工具导航站」或你要的任何站。插件注册一个技能 `templatecopy` 和一个取书工具 `templatecopy_book`，工具把随包带的工程书一段一段交给模型（先取 `part=toc`）。书和六套模板都随包带着，挑模板、取模板都不联网，插件也不读你的任何钥匙。不装插件的话，把 `skills/templatecopy` 放进工作区的 `.dsh/skills/`，说同样的话。

## 怎么加新模板

新模板放 `templates/<名字>/`，是一个从零写的独立 Astro 项目，必备 `AGENTS.md`（I-Lang 工程书）、`README.md`、`LICENSE`、带 `check:site` 和 `deploy` 的 `package.json`、`wrangler.jsonc`、`src/site.config.ts`、`scripts/check-site.mjs`、`.gitignore`。在 `templates.json` 加一条，在 `books/BOOK.md` 写上它对应什么站，两份 README 的表各加一行，跑 `npm test`。完整清单见 [AGENTS.md](AGENTS.md)。

## 许可证

MIT，版权 Eastsoft Inc.，见 [LICENSE](LICENSE)。字体通过 npm 从 Fontsource 安装，各自遵循 SIL Open Font License。
