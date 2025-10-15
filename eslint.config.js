import {defineConfig} from "eslint/config";
import js from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import globals from "globals";

export default defineConfig([
  js.configs.recommended,
  {
    plugins: { tsPlugin },
    languageOptions: {
      "parser": tsParser,
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      "no-unused-vars": 2,
      "max-len": [1, 100],
      "max-params": [2, 3]
    },
    files: ["**/*.ts", "**/*.js"],
  },
  {
    ignores: [
      'dist/*',
      '**/*.min.js',
      'node_modules/*'
    ]
  }
])