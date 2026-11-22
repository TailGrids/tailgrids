import { compile } from "@tailwindcss/node";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_COMPAT_PATH,
  DEFAULT_THEME_PATH
} from "../scripts/token-contract.ts";

const repoRoot = path.resolve(__dirname, "../../..");

async function css(source: string, classes: string[], base: string) {
  const compiler = await compile(source, { base, onDependency: () => {} });
  return compiler.build(classes);
}

const theme = fs.readFileSync(DEFAULT_THEME_PATH, "utf-8");
const compat = fs.readFileSync(DEFAULT_COMPAT_PATH, "utf-8");
const base = path.dirname(DEFAULT_THEME_PATH);

const SEMANTIC = [
  "background",
  "foreground",
  "title",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "destructive",
  "destructive-foreground",
  "success",
  "success-foreground",
  "warning",
  "warning-foreground",
  "info",
  "info-foreground",
  "border",
  "input",
  "ring"
];

describe("theme stylesheet", () => {
  it("exposes every semantic token as a color utility", async () => {
    const out = await css(
      theme,
      SEMANTIC.map(t => `bg-${t}`),
      base
    );
    for (const token of SEMANTIC) {
      expect(out, token).toContain(`.bg-${token} {`);
    }
  });

  it("defines separate light (:root) and dark (.dark) values", async () => {
    expect(theme).toMatch(/:root\s*{[^}]*--primary:/);
    expect(theme).toMatch(/\.dark\s*{[^}]*--primary:/);
    // input is white at 15% in dark mode, per spec
    expect(theme).toMatch(/\.dark\s*{[^}]*--input:\s*oklch\(1 0 0 \/ 15%\)/);
  });

  it("activates the dark variant from the .dark class", async () => {
    const out = await css(theme, ["dark:bg-card"], base);
    expect(out).toMatch(/\.dark\b/);
    expect(out).not.toContain("prefers-color-scheme");
  });

  it("does not ship a brand scale, component tokens, sidebar or chart vars", async () => {
    const out = await css(
      theme,
      [
        "bg-primary-500",
        "bg-button-primary-background",
        "bg-sidebar",
        "bg-chart-1"
      ],
      base
    );
    expect(out).not.toContain(".bg-primary-500");
    expect(out).not.toContain(".bg-button-primary-background");
    expect(out).not.toContain(".bg-sidebar");
    expect(out).not.toContain(".bg-chart-1");
  });

  it("sets DM Sans as the default sans font", async () => {
    const out = await css(theme, ["font-sans"], base);
    expect(out).toContain("DM Sans");
  });

  it("overrides shadows xs-2xl, adds 3xl, and overrides blurs md/lg/xl", async () => {
    const out = await css(
      theme,
      [
        "shadow-xs",
        "shadow-2xl",
        "shadow-3xl",
        "blur-md",
        "blur-lg",
        "blur-xl",
        "blur-sm"
      ],
      base
    );
    expect(out).toContain("--tw-shadow-color");
    expect(theme).toContain("--shadow-3xl:");
    expect(theme).toMatch(/--blur-md:\s*16px/);
    expect(theme).toMatch(/--blur-lg:\s*24px/);
    expect(theme).toMatch(/--blur-xl:\s*40px/);
    expect(theme).not.toMatch(/--blur-sm:/);
  });
});

describe("compatibility stylesheet", () => {
  it("keeps old v3 token classes resolving on top of the theme stylesheet", async () => {
    const out = await css(
      `${theme}\n${compat}`,
      [
        "bg-button-primary-background",
        "text-badge-error-text",
        "bg-primary-500"
      ],
      base
    );
    expect(out).toContain(".bg-button-primary-background {");
    expect(out).toContain(".text-badge-error-text {");
    expect(out).toContain(".bg-primary-500 {");
  });

  it("flips old tokens with the .dark class instead of a separate file", async () => {
    const out = await css(
      `${theme}\n${compat}`,
      ["bg-button-outline-background"],
      base
    );
    expect(out).toContain("var(--");
    expect(compat).toMatch(/\.dark\s*{/);
  });

  it("does not carry Pro block tokens", async () => {
    const out = await css(
      `${theme}\n${compat}`,
      [
        "bg-hero-background",
        "bg-pricing-button-background",
        "bg-ai-hero-blend-1"
      ],
      base
    );
    expect(out).not.toContain(".bg-hero-background");
    expect(out).not.toContain(".bg-pricing-button-background");
    expect(out).not.toContain(".bg-ai-hero-blend-1");
  });
});

describe("Pro block reference stylesheet", () => {
  it("is kept at the repo root and not shipped with the CLI", () => {
    const ref = path.join(repoRoot, "pro-blocks.reference.css");
    expect(fs.readFileSync(ref, "utf-8")).toContain("--color-hero-background");
    const files = fs.readdirSync(
      path.join(repoRoot, "packages/cli/src/templates/themes")
    );
    expect(files).not.toContain("pro-blocks.reference.css");
    const registries = fs.readFileSync(
      path.join(repoRoot, "packages/cli/registries.json"),
      "utf-8"
    );
    expect(registries).not.toContain("hero-background");
  });
});
