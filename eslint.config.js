const js = require("@eslint/js");
const typescript = require("@typescript-eslint/eslint-plugin");
const sonarjs = require("eslint-plugin-sonarjs");
const globals = require("globals");
const { defineConfig, globalIgnores } = require("eslint/config");

module.exports = defineConfig([
  globalIgnores(["**/dist/", "**/node_modules/", "**/.github/", "**/reports/"]),
  {
    files: ["**/*.{js,cjs,mjs,ts,tsx,mts,cts}"],
    extends: [
      js.configs.recommended,
      ...typescript.configs["flat/recommended"],
      sonarjs.configs.recommended,
    ],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: ["**/*.{js,cjs}"],
    languageOptions: {
      sourceType: "commonjs",
    },
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
]);
