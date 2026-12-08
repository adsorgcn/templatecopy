// The npm name of this package and the commands built from it, in one place.
// To rename the package: change PACKAGE below, run node scripts/sync-names.mjs
// (it rewrites package.json, cordis.patch.yml and every file that shows a command),
// re-pin BOOK_SHA256_LF in test/run.mjs, then npm test.
// MIT, Copyright (c) 2026 Eastsoft Inc.

/** The npm package name. The only place it is written by hand. */
export const PACKAGE = 'create-templatecopy';

/** The short command name the package also installs. */
export const SHORT_BIN = 'templatecopy';

/** The commands and the npm page for a package name. */
export function namesFor(pkg) {
  return {
    PACKAGE: pkg,
    // run the CLI without installing it
    NPX: `npx ${pkg}`,
    // npm create only works when the name starts with create-
    CREATE: pkg.startsWith('create-') ? `npm create ${pkg.slice('create-'.length)}@latest` : `npx ${pkg}@latest`,
    NPM_PAGE: `https://www.npmjs.com/package/${pkg}`,
  };
}

export const { NPX, CREATE, NPM_PAGE } = namesFor(PACKAGE);
