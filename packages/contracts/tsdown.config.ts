import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  outDir: "dist",
  sourcemap: true,
  exports: {
    enabled: true,
    devExports: true,
    packageJson: true
  }
});
