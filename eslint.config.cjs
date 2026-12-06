// The shared config comes from the `@md-code/config` devDependency: this repository
// is standalone, there is no sibling `packages/eslint` to require by path.
const { base: baseConfig } = require("@md-code/config/eslint");

// The architecture rule is NOT wired here: it builds one repo-wide state, so it
// runs once, over the whole tree, from the project's own config.

module.exports = [
  ...baseConfig,
  // Not linted here: build output, installed packages, the generated reports, the
  // type-only declaration files and this package's Vite config.
  {
    ignores: ["**/node_modules/**", "**/dist/**", "**/reports/**", "**/*.d.ts", "vite.config.ts"],
  },
  // Type-error PROOF files: `@ts-expect-error` is the point there, so this
  // folder — and only this folder — is exempt. Every other file lints fully.
  {
    ignores: ["**/TestingErrors/**"],
  },
];
