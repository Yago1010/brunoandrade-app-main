module.exports = {
  extends: ["expo", "prettier"],
  parser: "@typescript-eslint/parser",
  plugins: ["react-hooks", "import", "@typescript-eslint", "prettier"],
  rules: {
    quotes: ["error", "double"],
    "jsx-quotes": ["error", "prefer-double"],
    "spaced-comment": ["error", "never"],
    "no-inline-comments": "error",
    "import/order": [
      "error",
      {
        groups: [
          "builtin",
          "external",
          "internal",
          "parent",
          "sibling",
          "index",
        ],
        "newlines-between": "always",
        alphabetize: {
          order: "asc",
          caseInsensitive: true,
        },
      },
    ],
    "no-console": "warn",
    "react-hooks/rules-of-hooks": "error",
    "react-hooks/exhaustive-deps": "warn",
    "react/jsx-uses-react": "off",
    "react/react-in-jsx-scope": "off",
    "@typescript-eslint/no-unused-vars": "warn",
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/no-empty-object-type": "off",
    "@typescript-eslint/no-wrapper-object-types": "off",
    "prettier/prettier": "error",
  },
};
