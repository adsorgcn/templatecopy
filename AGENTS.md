::ILANG::v5.0
[TYPE:agents_entry]
[ID:TEMPLATECOPY-REPO]
[VERSION:1.0]
[DATE:2026-12-08]
[LANG:zh]

::STATE{@REPO, name:templatecopy, what:原创 Astro 建站模板库 每套一个独立的静态站项目, npm:tplcopy, index:templates.json, book:books/BOOK.md, templates:templates/<模板名>/, cli:bin/templatecopy.mjs, skill:skills/templatecopy/SKILL.md, dsh_plugin:lib/index.js 和 cordis.patch.yml, names:lib/names.js 是包名和命令唯一手写的地方, companion:site/ 是 GitHub Pages 伴生页 https://adsorgcn.github.io/templatecopy/ 主站 templatecopy.com 另行私有维护, license:MIT Eastsoft Inc.}

::FACT{context|conf:confirmed}
  T:这是一个模板库，不是一个站。用户要建站时，模板复制到用户自己的目录里再改；这个仓库里的模板保持原样。
  T:建站怎么做全在 books/BOOK.md；每套模板目录里的 AGENTS.md 只管那一套怎么改、怎么上线。

::RULE{build_a_site then 用户说「建站」并说要什么站，或说 build a site 时，读 books/BOOK.md 全文照做|source:本仓库}
::RULE{keep_templates_pristine then 不在 templates/ 里改用户的站；用 npx tplcopy <模板名> <目录> 或 node bin/templatecopy.mjs <模板名> <目录> 复制出去再改|source:本仓库}
::RULE{one_place_for_the_npm_name then 改包名只改 lib/names.js 的 PACKAGE，再运行 node scripts/sync-names.mjs，它改 package.json、cordis.patch.yml 和所有写了命令的文件；书变了就重钉 test/run.mjs 的 BOOK_SHA256_LF，再 npm test|source:本仓库}

::BOUNDARY{never:把密钥、令牌或私人邮箱写进仓库|scope:permanent}
::BOUNDARY{never:让模板从第三方加载字体、脚本、图片|scope:permanent}
::BOUNDARY{never:在模板里用真实公司、真实产品、真实人物的名字和商标|scope:permanent}

::MODULE{ADD_TEMPLATE|title:给仓库加一套模板}
  [STEP] 1 新建 templates/<名字>；名字用小写字母和连字符，不跟已有的重名；它是一个独立的 Astro 静态站项目，代码、文案、配色、插图全部原创。
  [STEP] 2 放齐必备文件：AGENTS.md（I-Lang 工程书，首尾两行都是 ::ILANG::v5.0::ENGINEERING_BOOK）、README.md、LICENSE（MIT，Copyright (c) 2026 Eastsoft Inc.）、package.json（scripts 有 dev、build、preview、check:site、deploy）、wrangler.jsonc、src/site.config.ts、scripts/check-site.mjs、.gitignore。
  [STEP] 3 守六套共同的做法：站点信息集中在 src/site.config.ts；内容一条一个文件放 src/content；网址还是 https://example.com 时整站 noindex；广告位和收款按钮读配置，不填不显示；有 about、contact、privacy、terms 和 404；外链新窗口打开；示例内容英文、虚构。
  [STEP] 4 在 templates.json 加一条：name、title、kind、earns、signature（都有 en 和 zh）、demo（https://<名字>.templatecopy.com/）、path（templates/<名字>）、version。
  [STEP] 5 在 books/BOOK.md 的 @PICK 和 RULE{pick_by_one_line} 里写上这套对应什么站；改完用 I-Lang 校验器校验，0 错 0 警告。
  [STEP] 6 README.md 和 README.zh.md 的模板表各加一行。
  [STEP] 7 在模板目录里 npm install、npm run build、npm run check:site 全过；回到仓库根目录 npm test 全过；node_modules、dist、.astro、.wrangler 不提交。
