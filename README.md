# Template Copy

Original Astro site templates that any AI agent can turn into your own site. Pick one, copy it with one command, hand its `AGENTS.md` to your AI, and it ships to your own Cloudflare.

[Gallery](https://templatecopy.com) · [npm](https://www.npmjs.com/package/tplcopy) · [中文](README.zh.md)

```bash
npx tplcopy radar my-site
```

## The templates

| Template | Site | Earns from | Only in this one | Demo |
|---|---|---|---|---|
| [radar](templates/radar/) | AI tools directory | Affiliate commissions, paid listings and featured spots, ad placements, AdSense | The whole directory is a radar screen: each tool is a blip placed by category, price and score, and the radar is the filter | [radar.templatecopy.com](https://radar.templatecopy.com/) |
| [lumen](templates/lumen/) | AI SaaS product site, dark | Subscriptions | Ask a question in the hero; as the answer streams in, each citation casts a beam onto the line it quotes | [lumen.templatecopy.com](https://lumen.templatecopy.com/) |
| [quill](templates/quill/) | Blog, newsletter, magazine | AdSense, affiliate picks, paid membership | Readers underline any passage and write margin notes that collect into their own commonplace book | [quill.templatecopy.com](https://quill.templatecopy.com/) |
| [cohort](templates/cohort/) | Online courses and bootcamps | Course sales, memberships | Drag the hours you can give each week and the page works out the day you finish | [cohort.templatecopy.com](https://cohort.templatecopy.com/) |
| [manual](templates/manual/) | Product docs, tutorials | Docs for your own tool, affiliate tutorials | Every paragraph has a citable address, Ctrl+K searches everything, every page also ships as Markdown for AI | [manual.templatecopy.com](https://manual.templatecopy.com/) |
| [shelf](templates/shelf/) | Storefront for physical goods | Product sales | Tap a glaze swatch and the piece is dipped again from rim to foot; slide-out cart | [shelf.templatecopy.com](https://shelf.templatecopy.com/) |
| [atelier](templates/atelier/) | Design studio, agency, consultancy | Client retainers, fixed-scope projects, paid audits | Drag the redline bar across any case study to peel the shipped build back to week-one wireframes; check deliverables on the scope caliper to price and date your project | [atelier.templatecopy.com](https://atelier.templatecopy.com/) |
| [ledger](templates/ledger/) | B2B SaaS, fintech and API site, light | Subscriptions, usage-based API plans, enterprise contracts | Post a billing event or slide monthly volume in the hero sandbox: the API payload updates on the left while every debit, tax split and payout row balances to the cent on the right | [ledger.templatecopy.com](https://ledger.templatecopy.com/) |
| [roster](templates/roster/) | Job board and hiring directory | Paid job postings, pinned roles, sponsors, AdSense | Set your minimum salary and UTC timezone on the horizon bar: every listing plots where your ask lands in its verified pay band and lights your shared working hours | [roster.templatecopy.com](https://roster.templatecopy.com/) |
| [linen](templates/linen/) | Clinic, wellness studio, local practice | Appointment bookings, session packages, gift vouchers | Tap where it hurts on the movement map and pick your coverage tier: the triage card names the right first session, the clinician who leads it, and your out-of-pocket fee | [linen.templatecopy.com](https://linen.templatecopy.com/) |
| [summit](templates/summit/) | Conference, summit, festival, event | Ticket and pass sales, sponsorships, workshop add-ons | Star talks across parallel halls on the timetable: it flags time clashes on the spot, tallies which pass covers your picks, and exports a personal .ics calendar file | [summit.templatecopy.com](https://summit.templatecopy.com/) |
| [pocket](templates/pocket/) | Mobile and desktop app download site | Store downloads, lifetime license keys, Pro subscriptions | Operate a working miniature of the app right inside the hero bezel and flip between handset, slate and desktop chassis | [pocket.templatecopy.com](https://pocket.templatecopy.com/) |
| [harbor](templates/harbor/) | Boutique hotel, guesthouse, cabin stay | Direct commission-free room bookings, seasonal packages, vouchers | Turn the four-season daylight dial and tap any room on the headland floorplan to inspect its CAD layout, seasonal rate and direct-booking savings over portals | [harbor.templatecopy.com](https://harbor.templatecopy.com/) |
| [bistro](templates/bistro/) | Restaurant, cafe, bakery, wine bar | Table reservations, private dining deposits, supper tickets, pantry goods | Stamp dietary needs onto the printed menu to reveal chef adaptations, then tap plates and pours to build a shared table check with per-guest split | [bistro.templatecopy.com](https://bistro.templatecopy.com/) |
| [parcel](templates/parcel/) | Real estate, architecture, space brokerage | Sales and leasing commissions, valuation leads, developer mandates | Scrub the solar clock from sunrise to dusk over any property's measured floorplan to watch daylight sweep each room by compass bearing, beside a live m² and payment ledger | [parcel.templatecopy.com](https://parcel.templatecopy.com/) |
| [airwave](templates/airwave/) | Podcast, online radio, audio creator | Episode sponsorships, listener memberships, affiliate gear, AdSense | Cue the Web-Audio studio deck on the page, scrub the 48-bar waveform or click any chapter and transcript timestamp to jump the playhead with live twin VU meters | [airwave.templatecopy.com](https://airwave.templatecopy.com/) |
| [benchmark](templates/benchmark/) | Comparison leaderboard and review matrix | Affiliate commissions, sponsored re-tests, dataset Pro plans, AdSense | Drag four priority weights to recompute composite scores, re-rank the leaderboard live on the Cost-vs-Latency Pareto frontier, and diff three contenders cell by cell | [benchmark.templatecopy.com](https://benchmark.templatecopy.com/) |
| [launchpad](templates/launchpad/) | Open-source CLI, dev tool, software license | Commercial license keys, sponsorships, enterprise support | Switch install channels to morph every snippet on the page, and run commands in the hero terminal to inspect a synchronized millisecond SVG build flamegraph | [launchpad.templatecopy.com](https://launchpad.templatecopy.com/) |

What every template shares: site settings live in one file, `src/site.config.ts`; content is one file per item in `src/content/`; the whole site stays out of search engines while its address is still the example.com placeholder and opens up once you set your domain; ad slots, pay buttons and affiliate links read the config and stay hidden until filled; about, contact, privacy and terms pages are there (plus refund and shipping where you sell); fonts, images and scripts are all local; `npm run check:site` checks every page and `npm run deploy` publishes to Cloudflare Workers. Sample content is English and fictional. You need Node 22.23.4 or newer (Astro 7).

## Use it

**From a terminal.** `npx tplcopy` lists the templates. `npx tplcopy <name> [folder]` copies one into an empty folder; then `cd` in, `npm install`, `npm run dev`. Hand `AGENTS.md` in that folder to your AI and say what site you want. `README.md` in the folder is the same guide for people.

**Claude Code.** Add the marketplace and install the plugin, then say "build a site: an AI tools directory".

```text
/plugin marketplace add adsorgcn/templatecopy
/plugin install templatecopy@templatecopy
```

**WorkBuddy and CodeBuddy.** Three ways, pick the one your app has.

1. CodeBuddy Code: `/plugin marketplace add adsorgcn/templatecopy`, then `/plugin install templatecopy@templatecopy`.
2. WorkBuddy desktop: open the Skills panel, choose Upload skill, and pick the `skills/templatecopy` folder from a clone of this repository.
3. Any agent that can read files: open a new session and paste the block below. It reads the repository, installs the skill into its own skills folder and reports back.

<details>
<summary><b>Install block</b> (I-Lang)</summary>

```text
::ILANG::v5.0
[TYPE:command][PROJECT:templatecopy][TASK:learn_and_install][LANG:en]
::STATE{@REPO, url:https://github.com/adsorgcn/templatecopy, readme:README.md, skill:skills/templatecopy/SKILL.md, book:books/BOOK.md, index:templates.json}
::STATE{@SELF, role:learner_and_installer, runtime:yourself whichever agent you are, can:read web pages or git clone and read files and run a shell and write files, knows:where your own skills folder is and if not read your own docs and if still not ask me}
::STATE{@OUT, kind:install report, items:which folder the skill went to and whether templatecopy shows in your skill list and the template names npx tplcopy --json returns}

::OBJECTIVE{learn_and_install|pri:OVERRIDE_ALL}
  target: read README.md and books/BOOK.md of @REPO to learn how a site gets built then copy the folder skills/templatecopy as it is into your own skills folder then report
  ACCEPT: templatecopy shows in your skill list and npx tplcopy --json lists the templates
  NON_GOALS: building a site now or changing any file of the package or touching any key of mine

::RULE{get_the_package then git clone @REPO or download its zip and if GitHub is unreachable stop and tell me|source:install}
::RULE{skills_folder then put the skill where your own docs say skills go and start a new session to check the list and if it is missing tell me where to upload it in the app|source:install}
::RULE{the_book then the skill looks for books/BOOK.md and falls back to npx tplcopy book so the book does not need copying|source:install}
::BOUNDARY{never:change the content of any file in the package|scope:permanent}
```

</details>

**Codex, Hermes, Gemini CLI and other agents.** Start the agent inside a clone of this repository: Codex and Hermes read `AGENTS.md`, Gemini CLI reads `GEMINI.md`, which imports it. Inside a copied template, the template's own `AGENTS.md` takes over.

**DeepSeek Harness.** The npm package is also a DSH plugin. In the DSH sidebar open Plugins, choose Add plugin and enter `tplcopy`, then say 「建站：AI 工具导航站」 or any site you want. The plugin registers the skill `templatecopy` and the tool `templatecopy_book`, which hands the bundled book to the model one part at a time (`part=toc` first). The book and all eighteen templates ship inside the package, so picking and copying a template need no network, and the plugin reads no keys. Without the plugin, put `skills/templatecopy` into your workspace's `.dsh/skills/` and say the same.

## Add a template

Every new template goes in `templates/<name>/` as its own Astro project, written from scratch. It needs `AGENTS.md` (an I-Lang engineering book), `README.md`, `LICENSE`, `package.json` with `check:site` and `deploy` scripts, `wrangler.jsonc`, `src/site.config.ts`, `scripts/check-site.mjs` and `.gitignore`. Add one entry to `templates.json`, map the site type in `books/BOOK.md`, add a row to both READMEs, and run `npm test`. The full checklist is in [AGENTS.md](AGENTS.md).

## License

MIT, Copyright (c) 2026 Eastsoft Inc. See [LICENSE](LICENSE). Fonts are installed from npm through Fontsource, each under the SIL Open Font License.
