---
name: templatecopy
description: "建站：用户说「建站」「建站：<要什么站>」「做个网站」，或说 build a site、make me a website 时加载。从四十一套原创 Astro 模板里按一句话挑一套（导航、深浅色 SaaS 与金融 API、博客杂志与行业早报、网课与高校实验室、产品文档与品牌 VI 手册、实物电商与数字字体素材店、工作室、招聘榜单、诊所康养与律所财税、大会活动、App 下载、酒店民宿、餐饮、房产、播客、测评比价、开源 CLI、AI 技能与 MCP 仓库、状态页信任中心、零知识协议、健身运动馆、租车游艇租赁、装修木作、汽修门店、旅行社徒步、美术馆画廊、独立游戏、公益基金会、个人主页简历、药房电商、宠物鲜粮洗护、运营看板后台、包机航线预订、架构图谱 ADR 地图集），说清选哪套和理由，用户点头才取模板，照那套的 AGENTS.md 改成用户的站、自检、本机预览；用户说上线并自己设好 Cloudflare 令牌后才部署。Build a site from forty-one original Astro templates: pick one from the user's one line, copy it only after they agree, edit, check and preview it locally, and deploy to their own Cloudflare when they say go."
whenToUse: "用户说建站、建站：<要什么站>、做个网站、搭个站、要个网站模板，或说 build a site、make me a website、I need a site template 时；涵盖导航、SaaS、博客早报、网课高校、文档与设计系统、实物与数字商品电商、工作室、律所财税、外贸制造工厂、招聘、诊所康养、活动峰会、App 下载、酒店、餐饮、房产、健身房、租车游艇、装修木作、汽修、旅行社、美术馆、播客、测评比价、开源工具、AI 技能市场、状态页、密码学协议、独立游戏、公益基金会、个人简历主页、药房电商、宠物鲜粮洗护、运营看板后台、包机航线预订、架构图谱 ADR 地图集等四十一类站型。"
license: MIT
metadata:
  author: Eastsoft Inc.
  version: "1.3.1"
  homepage: https://templatecopy.com
  repository: https://github.com/adsorgcn/templatecopy
---

# templatecopy · 建站

用户说「建站」或 build a site 时，你照工程书 TEMPLATECOPY 做：从四十一套原创 Astro 模板里挑一套、用户点头、取下来、照那套自己的 AGENTS.md 改成用户的站、本机预览、用户说上线后部署到他自己的 Cloudflare。挑法、点头、取模板、部署、出错怎么办都在书里，这里不复述；书里的规矩高于这里的话。

## 书在哪

按顺序找，找到第一处就从那里读：

1. 在 DeepSeek Harness 里（装了插件 tplcopy）：调用工具 `templatecopy_book`，先 `part=toc` 看目录，再按目录一段一段取：`head` → 各模块（`FLOW`，取不到模板时 `GET`）→ `tail`。一段分了多页就按提示接着取 `段名#2`。目录最后几行列出四十一套模板和随插件带的本机命令 `node "<包目录>/bin/templatecopy.mjs" <模板名> <目录>`，取模板用它，不联网。
2. 本文件往上两级目录里的 `books/BOOK.md`，读全文（在 templatecopy 仓库或别的插件目录里时就在那里）。
3. 运行 `npx tplcopy book`，它把整本书打印出来。
4. 读 https://github.com/adsorgcn/templatecopy/blob/main/books/BOOK.md 。

都取不到：把报错或工具返回的那句话原样告诉用户，别自己编一套步骤。

## 怎么走

1. 按用户那一句话挑一套，告诉他选了哪套、为什么（站型、赚钱方式、那套独有的交互），附上演示地址。
2. 一次只问一件事，等他答了再往下：先问这套行不行，再问站放哪个目录，再照那套 AGENTS.md 一件一件问。
3. 他点头才取模板：`npx tplcopy <模板名> <目录>`；在 DSH 里用目录给的本机命令。
4. 进目录 `npm install`，读那套的 `AGENTS.md` 全文，从它的第一步做起，build 和 check:site 都过，再 `npm run preview` 把本机地址给他看。
5. 他看过说上线：请他自己建 Cloudflare 令牌，自己设成环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`；他说设好了你才运行 `npm run deploy`。令牌和账号 ID 不进聊天、不进文件。

## 分工

挑模板、取下来、改成用户的站，归这个技能。站做出来以后要把某一页打磨到获奖站的水准，再加载你环境里的网页设计技能（DSH 里是 site-design-engine），它在已经取下来的站上改，不另起一套。

## 模板清单

`templates.json`（仓库根目录）、`npx tplcopy --json`，或 DSH 里 `templatecopy_book` 的目录。以后加的新模板都会出现在这里，挑模板以它为准。

## 技能清单

```ilang
::ILANG::v5.0
::GENE{templatecopy|v:1.0|spec:ilang-v5.0}
  T:read_the_book_before_acting_in_dsh_call_templatecopy_book_with_part_toc_then_part_by_part
  T:pick_one_template_from_templates_json_by_the_user_s_one_line
  T:say_which_template_and_why_with_its_demo_then_wait_for_a_yes
  T:ask_the_user_one_thing_at_a_time
  T:copy_with_npm_create_templatecopy_or_npx_create_templatecopy_into_an_empty_folder
  T:follow_that_template_s_own_AGENTS_md_from_its_first_step
  T:real_content_only_replace_or_delete_every_fictional_sample
  T:preview_locally_then_deploy_only_after_the_user_said_go_and_set_the_token_themselves
  T:suggest_an_seo_checkup_after_launch
  A:copy_or_edit_before_the_user_agrees⇒unauthorized_work
  A:ship_sample_names_numbers_or_reviews⇒misleading_visitors
  A:write_a_token_or_account_id_into_a_file_or_the_chat⇒leaked_key
  A:load_fonts_scripts_or_images_from_a_third_party⇒broken_privacy_promise
  A:invent_steps_when_the_book_is_unreachable⇒say_the_error_verbatim
```
