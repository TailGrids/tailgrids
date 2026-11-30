import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { copyTemplates } from "../scripts/copy-templates.ts";
import { migrate, type Item, type MigrateReport } from "../src/migrate/index.ts";
import { getMapping } from "../src/migrate/mapping.ts";

// The project-token check reads the v3.1 Theme stylesheet from the CLI
// templates: a fake dist/ built the way tsup builds it.
const dist = await vi.hoisted(async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  return { dir: fs.mkdtempSync(path.join(os.tmpdir(), "cli-dist-")) };
});
vi.mock("../src/utils/get-dirname.ts", () => ({
  getDirname: () => dist.dir
}));

beforeAll(async () => {
  await copyTemplates(
    path.resolve(__dirname, "../src/templates"),
    path.join(dist.dir, "templates")
  );
});

const FIXTURES = path.resolve(__dirname, "fixtures/migrate");
const PACKAGE_ROOT = path.resolve(__dirname, "..");

interface ExpectedReport {
  replaced: string[];
  renamed?: Array<{ from: string; to: string }>;
  review: Array<{ file: string; line: number; messageSubstring: string }>;
  unresolved: Array<{ file: string; line: number; messageSubstring: string }>;
}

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

function tempProject(fixture: string, side = "before"): string {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-migrate-"));
  copyDir(path.join(FIXTURES, fixture, side), project);
  return project;
}

/**
 * Fixture cases, discovered from disk: `fixtures/migrate/<component>/<case>/`
 * with `before/`, `after/` and `expected-report.json`. Adding a component to
 * the codemod means adding a `<component>/` folder here, no test code.
 */
function fixtureCases(): Array<{ component: string; name: string; dir: string }> {
  const cases = [];
  for (const component of fs.readdirSync(FIXTURES).sort()) {
    const componentDir = path.join(FIXTURES, component);
    if (!fs.statSync(componentDir).isDirectory()) continue;
    for (const name of fs.readdirSync(componentDir).sort()) {
      const dir = path.join(componentDir, name);
      if (fs.existsSync(path.join(dir, "expected-report.json"))) {
        cases.push({ component, name, dir: `${component}/${name}` });
      }
    }
  }
  return cases;
}

function expectTree(project: string, fixture: string): void {
  const after = readTree(path.join(FIXTURES, fixture, "after"));
  const actualFiles = [...readTree(project).keys()]
    .filter((file) => file !== "tailgrids.config.json")
    .sort();
  expect(actualFiles, `unexpected file set in ${fixture}`).toEqual(
    [...after.keys()].sort()
  );
  for (const [file, expected] of after) {
    expect(
      fs.readFileSync(path.join(project, file), "utf8"),
      `unexpected content in ${fixture}: ${file}`
    ).toBe(expected);
  }
}

function expectItems(
  actual: Item[],
  expected: ExpectedReport["review"]
): void {
  expect(actual.map(({ file, line }) => ({ file, line }))).toEqual(
    expected.map(({ file, line }) => ({ file, line }))
  );
  for (const [index, item] of expected.entries()) {
    expect(actual[index]?.message).toContain(item.messageSubstring);
  }
}

function expectReport(actual: MigrateReport, fixture: string): void {
  const expected = JSON.parse(
    fs.readFileSync(path.join(FIXTURES, fixture, "expected-report.json"), "utf8")
  ) as ExpectedReport;

  expect(actual.replaced).toEqual(expected.replaced);
  expect(actual.renamed).toEqual(expected.renamed ?? []);
  expectItems(actual.review, expected.review);
  expectItems(actual.unresolved, expected.unresolved);
}

describe("tailgrids migrate", () => {
  const created: string[] = [];

  afterEach(() => {
    for (const directory of created.splice(0)) {
      fs.rmSync(directory, { recursive: true, force: true });
    }
  });

  describe.each(fixtureCases())("$dir", ({ dir }) => {
    it("rewrites the project to match the saved `after` snapshot", async () => {
      const project = tempProject(dir);
      created.push(project);

      await migrate({ cwd: project });
      expectTree(project, dir);
    });

    it("reports exactly the expected replaced, review and unresolved cases", async () => {
      const project = tempProject(dir);
      created.push(project);

      const result = await migrate({ cwd: project });
      expectReport(result.report, dir);
    });

    it("changes nothing when run again on the `after` snapshot", async () => {
      const project = tempProject(dir, "after");
      created.push(project);

      const result = await migrate({ cwd: project });
      expect(result.changedFiles).toEqual([]);
      expect(result.report.replaced).toEqual([]);
    });
  });

  it("leaves files byte-identical with --dry-run and prints the diff", async () => {
    const project = tempProject("button/pristine");
    created.push(project);

    const before = readTree(project);
    const result = await migrate({ cwd: project, dryRun: true });

    expect(readTree(project)).toEqual(before);
    expect(result.changedFiles).toContain("src/app/page.tsx");
    expect(result.diff).toContain("a/src/app/page.tsx");
    expect(result.diff).toContain("b/src/app/page.tsx");
    expect(result.diff).toContain("-      <Button variant=\"primary\">Save</Button>");
    expect(result.diff).toContain("+      <Button variant=\"default\">Save</Button>");
    expect(result.output).toContain("Unresolved cases (5)");
    expect(result.output).toContain("Needs visual review");
    expect(result.output).toContain("https://tailgrids.com/docs/migrate/agent-prompt.md");
  });

  it("rewrites user CSS only in the diff with --dry-run", async () => {
    const project = tempProject("css-tokens/user-css");
    created.push(project);

    const before = readTree(project);
    const result = await migrate({ cwd: project, dryRun: true });

    expect(readTree(project)).toEqual(before);
    expect(result.changedFiles).toEqual(["src/app/globals.css"]);
    expect(result.diff).toContain("-  @apply bg-primary-500 text-white hover:bg-primary-500/90;");
    expect(result.diff).toContain("+  @apply bg-primary text-white hover:bg-primary/90;");
    expect(result.diff).toContain("+  --brand: var(--color-primary);");
  });

  it.each(["toggle/pristine", "toggle/customised"])(
    "renames %s to Switch in a dry run without writing anything",
    async (fixture) => {
      const project = tempProject(fixture);
      created.push(project);

      const before = readTree(project);
      const result = await migrate({ cwd: project, dryRun: true });

      expect(readTree(project)).toEqual(before);
      expect(result.report.renamed).toEqual([
        {
          from: "src/components/tailgrids/core/toggle.tsx",
          to: "src/components/tailgrids/switch.tsx"
        }
      ]);
      expect(result.changedFiles).toContain("src/components/tailgrids/switch.tsx");
      expect(result.diff).toContain("b/src/components/tailgrids/switch.tsx");
      expect(result.diff).toContain('+import { Switch } from "@/components/tailgrids/switch";');
      expect(result.output).toContain(
        "Renamed components\n  src/components/tailgrids/core/toggle.tsx -> src/components/tailgrids/switch.tsx"
      );
    }
  );

  it("leaves call sites of a kept customised copy at the v3.0 API and reports them", async () => {
    const project = tempProject("table/customised");
    created.push(project);

    const page = fs.readFileSync(path.join(project, "src/app/page.tsx"), "utf8");
    const result = await migrate({ cwd: project });

    expect(fs.readFileSync(path.join(project, "src/app/page.tsx"), "utf8")).toBe(
      page.replace("/tailgrids/core/table", "/tailgrids/table")
    );
    expect(page).toContain("<TableRoot");
    expect(
      result.report.unresolved.some(
        (item) =>
          item.file === "src/app/page.tsx" &&
          item.message.includes("`TableRoot` (`Table` in v3.1) comes from your customised table copy")
      )
    ).toBe(true);
  });

  it("flags a customised copy instead of replacing it", async () => {
    const project = tempProject("button/customised");
    created.push(project);

    const result = await migrate({ cwd: project });
    expect(result.report.replaced).toEqual([]);
    expect(
      result.report.unresolved.some((item) =>
        item.message.includes("customized copy of button")
      )
    ).toBe(true);
  });

  // Every ready component's mapping rows must be exercised by its fixtures,
  // so the fixtures stay derived from the mapping table as rows are added.
  const ready = getMapping().components.filter((entry) => entry.codemod?.ready);
  it.each(ready.map((entry) => entry.name))(
    "fixtures cover every mapping row of %s",
    (name) => {
      const mapping = getMapping();
      const component = mapping.components.find((entry) => entry.name === name)!;
      const componentDir = path.join(FIXTURES, name);
      expect(fs.existsSync(componentDir), `missing fixtures/migrate/${name}/`).toBe(true);

      const fixture = fs
        .readdirSync(componentDir)
        .filter((entry) => fs.existsSync(path.join(componentDir, entry, "before")))
        .flatMap((entry) => [...readTree(path.join(componentDir, entry, "before")).values()])
        .join("\n");

      for (const token of mapping.tokens) {
        if (!token.usedBy.includes(name)) continue;
        expect(fixture, `token ${token.old} is not used by a ${name} fixture`).toContain(
          token.old
        );
      }

      const ignored = new Set(["none", "new", "any", "unchanged"]);
      for (const prop of component.props) {
        if (prop.automation === "manual" && Object.keys(prop.values).length === 0) {
          expect(fixture, `manual prop ${prop.old} is not exercised`).toContain(
            prop.old.split(/[^a-zA-Z0-9-]+/)[0]!
          );
        }
        for (const key of Object.keys(prop.values)) {
          const words = key
            .split(/[^a-zA-Z0-9-]+/)
            .filter((word) => word.length > 1 && !ignored.has(word));
          for (const word of words) {
            expect(fixture, `value ${key} (${word}) is not exercised by a ${name} fixture`).toContain(
              word
            );
          }
        }
      }
    }
  );

  it("works through the real CLI with --dry-run --verbose", () => {
    const project = tempProject("button/pristine");
    created.push(project);
    const before = readTree(project);

    const stdout = execFileSync(
      "npx",
      ["tsx", "src/index.ts", "migrate", project, "--dry-run", "--verbose"],
      { cwd: PACKAGE_ROOT, encoding: "utf8", timeout: 120_000 }
    );

    expect(stdout).toContain("a/src/app/page.tsx");
    expect(stdout).toContain("Needs attention");
    expect(stdout).toContain("dynamic value for `variant`");
    expect(readTree(project)).toEqual(before);
  });
});
