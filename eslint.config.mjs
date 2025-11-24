import { FlatCompat } from "@eslint/eslintrc"
import js from "@eslint/js"
import tsParser from "@typescript-eslint/parser"
import { defineConfig } from "eslint/config"
import globals from "globals"

export default defineConfig([
    ...new FlatCompat({
        recommendedConfig: js.configs.recommended,
        allConfig: js.configs.all,
    }).extends(
        "eslint:recommended",
        "plugin:@typescript-eslint/recommended",
        "plugin:@typescript-eslint/eslint-recommended"
    ),
    {
        ignores: ["config/*", "dist/*"],
    },
    {
        files: ["**/*.ts", "**/*.tsx"],
        languageOptions: {
            globals: {
                ...globals.node,
            },
            parser: tsParser,
            ecmaVersion: "latest",
            sourceType: "module",
            parserOptions: {
                project: "./tsconfig.json",
            },
        },
    },
    {
        rules: {
            "@typescript-eslint/no-unused-expressions": "off",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-unused-vars": "off",
            "no-explicit-any": "off",
            "no-unused-vars": "off",
        },
    },
])
