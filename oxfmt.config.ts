import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 80,
  trailingComma: "none",
  experimentalOperatorPosition: "start",

  singleAttributePerLine: true,

  sortTailwindcss: true,
  sortPackageJson: true,

  jsdoc: {
    commentLineStrategy: "multiline"
  }
});
