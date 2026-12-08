/**
 * Every package name, command and install string on this site comes from here.
 * Change PKG and every page, llms.txt, the share image and the install block follow.
 */

/** npm package name. */
export const PKG = 'tplcopy';
/** The CLI through npx; copies a template and runs --json, book, --help and --version. */
export const NPX = `npx ${PKG}`;
/** The command that copies a template. */
export const COPY_CREATE = NPX;
/** npm page of the package. */
export const NPM_URL = `https://www.npmjs.com/package/${PKG}`;
/** Lowest Node.js version the templates build with (Astro 7.4.14 engines). */
export const NODE_MIN = '22.23.4';

/** GitHub repository, as owner/name and as a URL. */
export const REPO_SLUG = 'adsorgcn/templatecopy';
export const REPO = `https://github.com/${REPO_SLUG}`;
export const ISSUES = `${REPO}/issues`;
export const BLOB = (path: string) => `${REPO}/blob/main/${path}`;
export const TREE = (path: string) => `${REPO}/tree/main/${path}`;

/** Plugin marketplace and plugin name, as in .claude-plugin/ and .codebuddy-plugin/. */
export const MARKETPLACE_ADD = `/plugin marketplace add ${REPO_SLUG}`;
export const PLUGIN_INSTALL = '/plugin install templatecopy@templatecopy';

/** Main site and its per-template case pages. */
export const MAIN = 'https://templatecopy.com';
export const caseUrl = (name: string) => `${MAIN}/templates/${name}/`;
export const demoUrl = (name: string) => `https://${name}.templatecopy.com/`;
export const sourceUrl = (name: string) => TREE(`templates/${name}`);

/** Commands, assembled once. `name` is the template, `dir` the folder. */
export const cmd = {
  create: (name: string, dir: string) => `${COPY_CREATE} ${name} ${dir}`,
  npx: (name: string, dir: string) => `${NPX} ${name} ${dir}`,
  list: NPX,
  json: `${NPX} --json`,
  book: `${NPX} book`,
  help: `${NPX} --help`,
  version: `${NPX} --version`,
};

/**
 * The install block from the README, for agents that can read files but have no
 * plugin system. Written in I-Lang; the CLI name inside it comes from NPX.
 */
export const INSTALL_BLOCK = `::ILANG::v5.0
[TYPE:command][PROJECT:templatecopy][TASK:learn_and_install][LANG:en]
::STATE{@REPO, url:${REPO}, readme:README.md, skill:skills/templatecopy/SKILL.md, book:books/BOOK.md, index:templates.json}
::STATE{@SELF, role:learner_and_installer, runtime:yourself whichever agent you are, can:read web pages or git clone and read files and run a shell and write files, knows:where your own skills folder is and if not read your own docs and if still not ask me}
::STATE{@OUT, kind:install report, items:which folder the skill went to and whether templatecopy shows in your skill list and the template names ${NPX} --json returns}

::OBJECTIVE{learn_and_install|pri:OVERRIDE_ALL}
  target: read README.md and books/BOOK.md of @REPO to learn how a site gets built then copy the folder skills/templatecopy as it is into your own skills folder then report
  ACCEPT: templatecopy shows in your skill list and ${NPX} --json lists the templates
  NON_GOALS: building a site now or changing any file of the package or touching any key of mine

::RULE{get_the_package then git clone @REPO or download its zip and if GitHub is unreachable stop and tell me|source:install}
::RULE{skills_folder then put the skill where your own docs say skills go and start a new session to check the list and if it is missing tell me where to upload it in the app|source:install}
::RULE{the_book then the skill looks for books/BOOK.md and falls back to ${NPX} book so the book does not need copying|source:install}
::BOUNDARY{never:change the content of any file in the package|scope:permanent}`;
