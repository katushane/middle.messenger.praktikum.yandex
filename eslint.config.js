import {defineConfig} from "eslint/config";
import js from "@eslint/js";

export default defineConfig([
  js.configs.recommended,
  {
    rules: {
      "no-unused-vars": 2,
      "max-len": [1, 100],
      "max-params": [2, 3]
    },
  },
  {
    ignores: [
      'dist/*',
      '**/*.min.js',
      'node_modules/*'
    ]
  }
])