# Changelog

Every release is published to npm as `create-templatecopy` and tagged `v<version>` on the same commit.
每次发包都打 tag `v<版本>`，tag 和发包是同一个提交。

## 1.0.0 (2026-12-08)

- Six original Astro templates, each its own static site project with an `AGENTS.md` engineering book, a README, `npm run check:site` and `npm run deploy` to Cloudflare Workers: radar (AI tools directory), lumen (AI SaaS product site), quill (blog, newsletter, magazine), cohort (online courses), manual (product docs), shelf (storefront for physical goods). Node 22.23.4 or newer.
- One command to copy a template: `npm create templatecopy@latest <name> <folder>` or `npx create-templatecopy <name> <folder>`. `--json` lists the templates, `book` prints the build book. No dependencies.
- The build book TEMPLATECOPY 1.0 (`books/BOOK.md`, I-Lang): pick a template from one line, copy it only after the user agrees, follow that template's book, preview locally, and deploy with the user's own Cloudflare token only after they say go.
- A skill `templatecopy` for Claude Code, CodeBuddy, WorkBuddy and any agent that reads skills, with plugin manifests for Claude Code and CodeBuddy.
- A DeepSeek Harness plugin: the skill `templatecopy` (say 建站 or build a site) and the tool `templatecopy_book`, which hands the bundled book to the model one part at a time, each under 8000 characters, `part=toc` first. The book and the templates ship inside the package; the plugin makes no network request and reads no key.

- 六套原创 Astro 模板，每套是独立的静态站项目，带 `AGENTS.md` 工程书、README、`npm run check:site` 和发到 Cloudflare Workers 的 `npm run deploy`：radar 导航目录站、lumen AI SaaS 官网、quill 博客杂志、cohort 网课、manual 产品文档、shelf 卖货独立站。需要 Node 22.23.4 或更新。
- 一条命令取模板：`npm create templatecopy@latest <模板名> <目录>` 或 `npx create-templatecopy <模板名> <目录>`；`--json` 列出模板，`book` 打印建站工程书。零依赖。
- 建站工程书 TEMPLATECOPY 1.0（`books/BOOK.md`，I-Lang）：按一句话挑模板，用户点头才取，照那套的工程书改，本机预览，用户说上线并用自己的 Cloudflare 令牌后才部署。
- 技能 `templatecopy`，给 Claude Code、CodeBuddy、WorkBuddy 和任何读技能的 Agent；带 Claude Code 和 CodeBuddy 的插件清单。
- DeepSeek Harness 插件：技能 `templatecopy`（说「建站」或 build a site）和取书工具 `templatecopy_book`，把随包带的工程书一段一段交给模型，每段不超过 8000 字符，先取 `part=toc`。书和模板随包带着，插件不联网、不读钥匙。
