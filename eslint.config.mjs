import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import vue from "eslint-plugin-vue";

export default [
    {
        ignores: ["dist/**", "public/**", "node_modules/**", "generated/**", "migrations/snapshots/**"],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    ...vue.configs["flat/essential"],
    {
        files: ["**/*.{ts,vue}"],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
            parserOptions: {
                parser: tseslint.parser,
                sourceType: "module",
            },
        },
        rules: {
            "vue/multi-word-component-names": "off",
        },
    },
];
