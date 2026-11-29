import { defineConfig } from "tsup";

export default defineConfig({
  clean: true,
  entry: ["src/index.ts"],
  format: ["esm"],
  sourcemap: false,
  minify: true,
  target: "esnext",
  outDir: "dist",
  treeshake: true,
  onSuccess: async () => {
    const path = await import("path");
    const { copyTemplates } = await import(
      "./scripts/copy-templates.ts"
    );

    await copyTemplates(
      path.resolve("src/templates"),
      path.resolve("dist/templates")
    );
    console.log("✓ Templates copied to dist/");
  }
});
