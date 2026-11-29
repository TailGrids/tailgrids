import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { copyTemplates } from "../scripts/copy-templates.ts";
import {
  DEFAULT_COMPAT_PATH,
  DEFAULT_THEME_PATH
} from "../scripts/token-contract.ts";
import { migrate } from "../src/migrate/index.ts";

// Theme replacement (`answers.css`) and the Compatibility stylesheet
// (`answers.compat`) at the `migrate(options)` seam. Templates come from a
// fake dist/ built the way tsup builds it.
// helpers.ts reads getDirname() when it is imported, so the directory has to
// exist before any import; the templates are copied into it in beforeAll.
const dist = await vi.hoisted(async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  return { dir: fs.mkdtempSync(path.join(os.tmpdir(), "cli-dist-")) };
});
vi.mock("../src/utils/get-dirname.ts", () => ({
  getDirname: () => dist.dir
}));

const FIXTURES = path.resolve(__dirname, "fixtures/migrate-theme");
const THEME = fs.readFileSync(DEFAULT_THEME_PATH, "utf8");
const COMPAT = fs.readFileSync(DEFAULT_COMPAT_PATH, "utf8");

beforeAll(async () => {
  await copyTemplates(
    path.resolve(__dirname, "../src/templates"),
    path.join(dist.dir, "templates")
  );
});

function copyDir(from: string, to: string): void {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(source, target);
    else fs.copyFileSync(source, target);
  }
}

function readTree(root: string): Map<string, string> {
  const files = new Map<string, string>();
  const walk = (directory: string) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        files.set(
          path.relative(root, full).split(path.sep).join("/"),
          fs.readFileSync(full, "utf8")
        );
      }
    }
  };
  walk(root);
  return files;
}

const created: string[] = [];
afterEach(() => {
  for (const directory of created.splice(0)) {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

function tempProject(fixture: string, side = "before"): string {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-theme-"));
  created.push(project);
  copyDir(path.join(FIXTURES, fixture, side), project);
  return project;
}

/** Every file of `after/` matches; the written stylesheets are checked apart. */
function expectTree(project: string, fixture: string, written: string[]): void {
  const after = readTree(path.join(FIXTURES, fixture, "after"));
  const actual = readTree(project);
  actual.delete("tailgrids.config.json");
  for (const file of written) actual.delete(file);
  expect([...actual.keys()].sort()).toEqual([...after.keys()].sort());
  for (const [file, content] of after) {
    expect(actual.get(file), file).toBe(content);
  }
}

function registryVersion(project: string): unknown {
  return JSON.parse(
    fs.readFileSync(path.join(project, "tailgrids.config.json"), "utf8")
  ).registryVersion;
}

describe("migrate: theme replacement and compatibility", () => {
  it("replaces a single-file theme from config mainCssFile and adds both stylesheets", async () => {
    const project = tempProject("single");

    const result = await migrate({
      cwd: project,
      answers: { css: true, compat: true }
    });

    expectTree(project, "single", [
      "styles/tailgrids.css",
      "styles/tailgrids-v3.0-compat.css"
    ]);
    expect(result.css).toEqual({
      mainStylesheet: "styles/main.css",
      skipped: null,
      changedFiles: ["styles/main.css"],
      backups: ["styles/main.css.bak"],
      written: ["styles/tailgrids-v3.0-compat.css", "styles/tailgrids.css"],
      emptied: []
    });

    // The main stylesheet already imports Tailwind, so the written theme does
    // not import it a second time; everything else is the shipped stylesheet.
    const theme = fs.readFileSync(path.join(project, "styles/tailgrids.css"), "utf8");
    expect(theme).not.toContain('@import "tailwindcss"');
    expect(theme).toContain("--primary: oklch(0.544 0.241 267.876);");
    expect(THEME.startsWith('@import "tailwindcss";\n')).toBe(true);
    expect(theme).toBe(THEME.slice('@import "tailwindcss";\n'.length));
    expect(
      fs.readFileSync(path.join(project, "styles/tailgrids-v3.0-compat.css"), "utf8")
    ).toBe(COMPAT);
    expect(result.changedFiles).toEqual(
      expect.arrayContaining([
        "styles/main.css",
        "styles/tailgrids.css",
        "styles/tailgrids-v3.0-compat.css"
      ])
    );
    expect(registryVersion(project)).toBe("3.1");
  });

  it("removes Tailgrids tokens from a split theme and keeps project tokens and rules", async () => {
    const project = tempProject("split");

    const result = await migrate({
      cwd: project,
      answers: { css: true, compat: false }
    });

    expectTree(project, "split", ["src/app/tailgrids.css"]);
    expect(result.css).toEqual({
      mainStylesheet: "src/app/globals.css",
      skipped: null,
      changedFiles: [
        "src/app/css/dark.css",
        "src/app/css/default.css",
        "src/app/globals.css"
      ],
      backups: [
        "src/app/css/dark.css.bak",
        "src/app/css/default.css.bak",
        "src/app/globals.css.1.bak"
      ],
      written: ["src/app/tailgrids.css"],
      emptied: ["src/app/css/dark.css"]
    });
    expect(fs.existsSync(path.join(project, "src/app/tailgrids-v3.0-compat.css"))).toBe(false);
    expect(result.output).toContain("src/app/css/dark.css has no rules left (kept)");
    expect(registryVersion(project)).toBe("3.1");
  });

  it("changes nothing when run again on the result", async () => {
    const project = tempProject("split");
    await migrate({ cwd: project, answers: { css: true, compat: true } });
    const before = readTree(project);

    const result = await migrate({
      cwd: project,
      answers: { css: true, compat: true }
    });

    expect(result.css.changedFiles).toEqual([]);
    expect(result.css.written).toEqual([]);
    expect(result.css.backups).toEqual([]);
    expect(readTree(project)).toEqual(before);
  });

  it("puts the compatibility import after the theme import and writes nothing in a dry run", async () => {
    const project = tempProject("split");
    const before = readTree(project);

    const result = await migrate({
      cwd: project,
      dryRun: true,
      answers: { css: true, compat: true }
    });

    expect(readTree(project)).toEqual(before);
    expect(result.css.written).toEqual([
      "src/app/tailgrids-v3.0-compat.css",
      "src/app/tailgrids.css"
    ]);
    expect(result.css.backups).toContain("src/app/globals.css.1.bak");
    expect(result.diff).toContain(
      '+@import "./tailgrids.css";\n+@import "./tailgrids-v3.0-compat.css";'
    );
    expect(result.diff).toContain("-  --primary-500: #3758f9;");
  });

  it("adds only the compatibility stylesheet when the theme is kept", async () => {
    const project = tempProject("single");

    const result = await migrate({
      cwd: project,
      answers: { css: false, compat: true }
    });

    expect(fs.readFileSync(path.join(project, "styles/main.css"), "utf8")).toBe(
      fs
        .readFileSync(path.join(FIXTURES, "single/before/styles/main.css"), "utf8")
        .replace(
          '@import "tailwindcss";\n',
          '@import "tailwindcss";\n@import "./tailgrids-v3.0-compat.css";\n'
        )
    );
    expect(result.css.written).toEqual(["styles/tailgrids-v3.0-compat.css"]);
    expect(fs.existsSync(path.join(project, "styles/tailgrids.css"))).toBe(false);
  });

  it("leaves stylesheets alone when neither answer is given", async () => {
    const project = tempProject("split");
    const before = readTree(project);

    const result = await migrate({ cwd: project });

    const after = readTree(project);
    after.delete("tailgrids.config.json");
    expect(after).toEqual(before);
    expect(result.css.mainStylesheet).toBe("src/app/globals.css");
    expect(result.css.skipped).toMatch(/not requested/);
  });

  it("skips and reports the CSS steps when there is no main stylesheet", async () => {
    const project = tempProject("no-stylesheet");
    const before = readTree(project);

    const result = await migrate({
      cwd: project,
      answers: { css: true, compat: true }
    });

    const after = readTree(project);
    after.delete("tailgrids.config.json");
    expect(after).toEqual(before);
    expect(result.css).toEqual({
      mainStylesheet: null,
      skipped: expect.stringContaining("no main stylesheet found"),
      changedFiles: [],
      backups: [],
      written: [],
      emptied: []
    });
    expect(result.output).toContain("Theme\n  skipped: no main stylesheet found");
    expect(registryVersion(project)).toBe("3.1");
  });
  it("removes theme declarations and rewrites token references in the same stylesheet", async () => {
    const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-theme-"));
    created.push(project);
    const main = [
      '@import "tailwindcss";',
      "",
      "@theme {",
      "  --color-primary-500: #3758f9;",
      "  --color-text-50: #374151;",
      "  --font-display: var(--color-primary-500);",
      "}",
      "",
      ":root {",
      "  --brand: var(--color-primary-500);",
      "}",
      "",
      ".btn-brand {",
      "  @apply bg-primary-500 text-white hover:bg-primary-500/90;",
      "}",
      "",
      ".divider {",
      "  border-color: var(--border-color-base-50);",
      "  fill: theme(--color-primary-500);",
      "}",
      ""
    ].join("\n");
    fs.writeFileSync(
      path.join(project, "package.json"),
      '{ "dependencies": { "vite": "1.0.0" } }\n'
    );
    fs.writeFileSync(
      path.join(project, "tailgrids.config.json"),
      '{ "mainCssFile": "styles/main.css" }\n'
    );
    fs.mkdirSync(path.join(project, "styles"));
    fs.writeFileSync(path.join(project, "styles/main.css"), main);

    const result = await migrate({
      cwd: project,
      answers: { css: true, compat: true }
    });

    expect(fs.readFileSync(path.join(project, "styles/main.css"), "utf8")).toBe(
      [
        '@import "tailwindcss";',
        '@import "./tailgrids.css";',
        '@import "./tailgrids-v3.0-compat.css";',
        "",
        "@theme {",
        "  --font-display: var(--color-primary);",
        "}",
        "",
        ":root {",
        "  --brand: var(--color-primary);",
        "}",
        "",
        ".btn-brand {",
        "  @apply bg-primary text-white hover:bg-primary/90;",
        "}",
        "",
        ".divider {",
        "  border-color: var(--muted);",
        "  fill: theme(--color-primary);",
        "}",
        ""
      ].join("\n")
    );
    // The backup and the diff start from the file on disk, before either step.
    expect(fs.readFileSync(path.join(project, "styles/main.css.bak"), "utf8")).toBe(main);
    expect(result.diff.match(/^\+\+\+ b\/styles\/main\.css$/gm)).toHaveLength(1);
    // The written stylesheets are the shipped ones, not token-rewritten.
    expect(fs.readFileSync(path.join(project, "styles/tailgrids.css"), "utf8")).toBe(
      THEME.slice('@import "tailwindcss";\n'.length)
    );
    expect(
      fs.readFileSync(path.join(project, "styles/tailgrids-v3.0-compat.css"), "utf8")
    ).toBe(COMPAT);
    expect(result.css.changedFiles).toEqual(["styles/main.css"]);
    expect(result.changedFiles).toEqual([
      "styles/main.css",
      "styles/tailgrids-v3.0-compat.css",
      "styles/tailgrids.css"
    ]);
  });
});
