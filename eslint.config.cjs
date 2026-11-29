// The shared config comes from the `@md-code/config` devDependency: this repository
// is standalone, there is no sibling `packages/eslint` to require by path.
const { base: baseConfig } = require("@md-code/config/eslint");
// The architecture rule is NOT wired here: it builds one repo-wide state, so it
// runs once, over the whole tree, from the project's own products pass. Wiring
// it per file meant one full scan per file.

module.exports = [
  ...baseConfig,
  {
    ignores: ["**/*.d.ts", "vite.config.ts"],
  },
  // Type-error PROOF files: `@ts-expect-error` is the point there, so this
  // folder — and only this folder — is exempt. Every other file lints fully.
  {
    ignores: ["**/TestingErrors/**"],
  },
];
