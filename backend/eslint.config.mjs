import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default tseslint.config([
  ...tseslint.configs.recommended,
  prettier, // must be last — disables conflicting rules
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
]);
