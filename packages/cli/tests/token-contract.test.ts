import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  checkTokenContract,
  DEFAULT_BASELINE_PATH,
  DEFAULT_COMPAT_PATH,
  DEFAULT_COMPONENTS_DIR,
  DEFAULT_LEGACY_TOKENS_PATH,
  DEFAULT_THEME_PATH
} from "../scripts/token-contract.ts";

function fixture(files: Record<string, string>) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "token-contract-"));
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), content);
  }
  return dir;
}

const THEME = `@import "tailwindcss";
@theme { --color-brand-500: #3758f9; --color-surface: #fff; }`;

describe("token contract check", () => {
  it("passes against the shipped theme stylesheet and core components", async () => {
    const result = await checkTokenContract({
      themePath: DEFAULT_THEME_PATH,
      compatPath: DEFAULT_COMPAT_PATH,
      legacyTokensPath: DEFAULT_LEGACY_TOKENS_PATH,
      componentsDir: DEFAULT_COMPONENTS_DIR,
      baseline: JSON.parse(fs.readFileSync(DEFAULT_BASELINE_PATH, "utf-8"))
    });
    expect(result.report).toBe("Token contract passed.");
  });

  it("passes when every token class resolves", async () => {
    const dir = fixture({
      "ok.tsx": `export const A = () => <div className="bg-brand-500 text-surface hover:bg-brand-500 p-4 flex" />;`
    });
    const result = await checkTokenContract({
      themeCss: THEME,
      componentsDir: dir
    });
    expect(result.violations).toEqual([]);
  });

  it("names the component and class when a token class does not exist", async () => {
    const dir = fixture({
      "widget.tsx": `export const A = () => <div className="bg-brand-500 dark:bg-nonexistent-500 p-4" />;`
    });
    const result = await checkTokenContract({
      themeCss: THEME,
      componentsDir: dir
    });
    expect(result.violations).toEqual([
      { component: "widget.tsx", className: "dark:bg-nonexistent-500" }
    ]);
    expect(result.report).toContain("widget.tsx");
    expect(result.report).toContain("dark:bg-nonexistent-500");
  });

  it("can be pointed at a different theme stylesheet", async () => {
    const dir = fixture({
      "widget.tsx": `export const A = () => <div className="bg-brand-500" />;`
    });
    const other = `@import "tailwindcss";\n@theme { --color-accent: red; }`;
    const result = await checkTokenContract({
      themeCss: other,
      componentsDir: dir
    });
    expect(result.violations).toEqual([
      { component: "widget.tsx", className: "bg-brand-500" }
    ]);
  });
});

describe("baseline", () => {
  it("reports a baseline entry that no longer violates", async () => {
    const dir = fixture({
      "ok.tsx": `export const A = () => <div className="bg-brand-500" />;`
    });
    const result = await checkTokenContract({
      themeCss: THEME,
      componentsDir: dir,
      baseline: [{ component: "ok.tsx", className: "bg-gone-500" }]
    });
    expect(result.report).toContain("stale");
    expect(result.report).toContain("bg-gone-500");
  });
});

describe("compatibility coverage", () => {
  const LEGACY = [
    "--color-button-primary-background",
    "--color-badge-error-text"
  ];

  it("passes when the compatibility stylesheet defines every legacy token", async () => {
    const dir = fixture({
      "ok.tsx": `export const A = () => <div className="p-4" />;`
    });
    const result = await checkTokenContract({
      themeCss: THEME,
      compatCss: `@theme inline { --color-button-primary-background: red; --color-badge-error-text: blue; }`,
      legacyTokens: LEGACY,
      componentsDir: dir
    });
    expect(result.report).toBe("Token contract passed.");
  });

  it("names every legacy token the compatibility stylesheet leaves out", async () => {
    const dir = fixture({
      "ok.tsx": `export const A = () => <div className="p-4" />;`
    });
    const result = await checkTokenContract({
      themeCss: THEME,
      compatCss: `@theme inline { --color-button-primary-background: red; }`,
      legacyTokens: LEGACY,
      componentsDir: dir
    });
    expect(result.report).toContain("Compatibility stylesheet is missing");
    expect(result.report).toContain("--color-badge-error-text");
    expect(result.report).not.toContain("--color-button-primary-background");
  });

  it("fails a core component that uses an old token even when the compatibility stylesheet defines it", async () => {
    const dir = fixture({
      "old.tsx": `export const A = () => <div className="bg-button-primary-background" />;`
    });
    const result = await checkTokenContract({
      themeCss: THEME,
      compatCss: `@theme inline { --color-button-primary-background: red; }`,
      legacyTokens: [],
      componentsDir: dir
    });
    expect(result.violations).toEqual([
      { component: "old.tsx", className: "bg-button-primary-background" }
    ]);
  });
});
