---
name: templatecopy
description: "Build a website from the templatecopy library of original Astro templates and deploy it to the user's own Cloudflare. Use when the user says 建站：<what site> (or 建站, 做个网站), build a site, make me a website, or asks for a site template: an AI tools directory (radar), an AI SaaS product site (lumen), a blog, newsletter or magazine (quill), online courses (cohort), product docs (manual) or a storefront for physical goods (shelf). Picks one template from the user's one line, says which and why, and only after the user agrees copies it with npx templatecopy, then follows that template's own AGENTS.md to edit, check, preview and deploy. 用户说「建站：要什么站」时加载：按一句话挑一套模板，说清选哪套和理由，用户点头才取模板，再照那套的 AGENTS.md 改站、自检、预览、上线。"
license: MIT
metadata:
  author: Eastsoft Inc.
  version: "1.0.0"
  homepage: https://templatecopy.com
  repository: https://github.com/adsorgcn/templatecopy
---

# templatecopy · 建站

用户说「建站：要什么站」或 build a site 时，你照工程书 TEMPLATECOPY 做：从模板库挑一套、用户点头、取下来、照那套自己的 AGENTS.md 改成用户的站、发到用户自己的 Cloudflare。挑法、点头、取模板、出错怎么办都在书里，这里不复述；书里的规矩高于这里的话。

## 书在哪

按顺序找，找到第一份就读全文：

1. 本文件往上两级目录里的 `books/BOOK.md`（在 templatecopy 仓库或插件里时就在那里）。
2. 运行 `npx templatecopy book`，它把整本书打印出来。
3. 读 https://github.com/adsorgcn/templatecopy/blob/main/books/BOOK.md 。

都取不到：把报错原样告诉用户，别自己编一套步骤。

## 模板清单

`templates.json`（仓库根目录）或 `npx templatecopy --json`。以后加的新模板都会出现在这里，挑模板以它为准。

## 技能清单

```ilang
::ILANG::v5.0
::GENE{templatecopy|v:1.0|spec:ilang-v5.0}
  T:read_books_BOOK_md_in_full_before_acting
  T:pick_one_template_from_templates_json_by_the_user_s_one_line
  T:say_which_template_and_why_with_its_demo_then_wait_for_a_yes
  T:copy_with_npx_templatecopy_into_an_empty_folder
  T:follow_that_template_s_own_AGENTS_md_from_its_first_step
  T:real_content_only_replace_or_delete_every_fictional_sample
  T:deploy_only_after_the_user_saw_the_preview_and_said_go
  T:suggest_an_seo_checkup_after_launch
  A:copy_or_edit_before_the_user_agrees⇒unauthorized_work
  A:ship_sample_names_numbers_or_reviews⇒misleading_visitors
  A:write_a_token_or_account_id_into_a_file_or_the_chat⇒leaked_key
  A:load_fonts_scripts_or_images_from_a_third_party⇒broken_privacy_promise
  A:invent_steps_when_the_book_is_unreachable⇒say_the_error_verbatim
```
