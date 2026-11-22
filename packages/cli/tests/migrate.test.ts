import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { migrate, type Item, type MigrateReport } from "../src/migrate/index.ts";
import { getMapping } from "../src/migrate/mapping.ts";

const FIXTURES = path.resolve(__dirname, "fixtures/migrate");
const PACKAGE_ROOT = path.resolve(__dirname, "..");

interface ExpectedReport {
  replaced: string[];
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

function tempProject(fixture: string): string {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-migrate-"));
  copyDir(path.join(FIXTURES, fixture, "before"), project);
  return project;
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

  it("replaces a pristine v3 component copy and rewrites its call sites", async () => {
    const project = tempProject("pristine");
    created.push(project);

    const result = await migrate({ cwd: project });
    expect(result.report.replaced).toEqual([
      "src/components/tailgrids/core/button.tsx"
    ]);

    const after = readTree(path.join(FIXTURES, "pristine", "after"));
    for (const [file, expected] of after) {
      expect(
        fs.readFileSync(path.join(project, file), "utf8"),
        `unexpected content in ${file}`
      ).toBe(expected);
    }

    expectReport(result.report, "pristine");
  });

  it("treats a copy that only a formatter changed as pristine", async () => {
    // Single quotes, 4-space indent, trailing commas and `import { type X }`:
    // the shape a consumer's Prettier/ESLint leaves a pristine copy in.
    const project = tempProject("reformatted");
    created.push(project);

    const result = await migrate({ cwd: project });
    expect(result.report.replaced).toEqual([
      "src/components/tailgrids/core/button.tsx"
    ]);
    expect(result.report.unresolved).toEqual([]);

    for (const [file, expected] of readTree(
      path.join(FIXTURES, "reformatted", "after")
    )) {
      expect(fs.readFileSync(path.join(project, file), "utf8"), file).toBe(
        expected
      );
    }
  });

  it("reports exactly the unresolved cases", async () => {
    const project = tempProject("pristine");
    created.push(project);

    const result = await migrate({ cwd: project });
    expectReport(result.report, "pristine");
    expect(result.output).toContain("Unresolved cases (4)");
    expect(result.output).toContain("Needs visual review");
    expect(result.output).toContain("generated from the mapping table");
  });

  it("leaves files byte-identical with --dry-run and prints the diff", async () => {
    const project = tempProject("pristine");
    created.push(project);

    const before = readTree(project);
    const result = await migrate({ cwd: project, dryRun: true });

    expect(readTree(project)).toEqual(before);
    expect(result.changedFiles).toContain("src/app/page.tsx");
    expect(result.diff).toContain("a/src/app/page.tsx");
    expect(result.diff).toContain("b/src/app/page.tsx");
    expect(result.diff).toContain("-      <Button variant=\"primary\">Save</Button>");
    expect(result.diff).toContain("+      <Button variant=\"default\">Save</Button>");
  });

  it("token-rewrites a customised copy without replacing it", async () => {
    const project = tempProject("customised");
    created.push(project);

    const result = await migrate({ cwd: project });
    expect(result.report.replaced).toEqual([]);

    const after = readTree(path.join(FIXTURES, "customised", "after"));
    for (const [file, expected] of after) {
      expect(
        fs.readFileSync(path.join(project, file), "utf8"),
        `unexpected content in ${file}`
      ).toBe(expected);
    }

    expectReport(result.report, "customised");
    expect(
      result.report.unresolved.some((item) =>
        item.message.includes("customised copy of button")
      )
    ).toBe(true);
  });

  it("is idempotent on already-migrated output", async () => {
    const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-after-"));
    created.push(project);
    copyDir(path.join(FIXTURES, "pristine", "after"), project);

    const result = await migrate({ cwd: project });
    expect(result.changedFiles).toEqual([]);
    expect(result.report.replaced).toEqual([]);
    expect(result.report.unresolved).toEqual([]);
    expect(result.report.review).toEqual([]);
  });

  it("fixtures cover every Button mapping row", () => {
    const mapping = getMapping();
    const component = mapping.components.find((entry) => entry.name === "button");
    expect(component).toBeDefined();

    const fixture = [
      ...readTree(path.join(FIXTURES, "customised", "before")).values()
    ].join("\n");

    for (const token of mapping.tokens) {
      if (!token.usedBy.includes("button")) continue;
      expect(fixture, `token ${token.old} is not used by a fixture`).toContain(
        token.old
      );
    }

    const ignored = new Set(["none", "new", "any", "unchanged"]);
    for (const prop of component!.props) {
      for (const key of Object.keys(prop.values)) {
        const words = key
          .split(/[^a-zA-Z0-9-]+/)
          .filter((word) => word.length > 1 && !ignored.has(word));
        for (const word of words) {
          expect(
            fixture,
            `value ${key} (${word}) is not exercised by a fixture`
          ).toContain(word);
        }
      }
    }
  });

  it("works through the real CLI with --dry-run", () => {
    const project = tempProject("pristine");
    created.push(project);
    const before = readTree(project);

    const stdout = execFileSync(
      "npx",
      ["tsx", "src/index.ts", "migrate", project, "--dry-run"],
      { cwd: PACKAGE_ROOT, encoding: "utf8", timeout: 120_000 }
    );

    expect(stdout).toContain("a/src/app/page.tsx");
    expect(stdout).toContain("Unresolved cases (");
    expect(stdout).toContain("dynamic value for `variant`");
    expect(readTree(project)).toEqual(before);
  });
});
