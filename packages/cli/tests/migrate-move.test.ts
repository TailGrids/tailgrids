import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { migrate } from "../src/migrate/index.ts";
import { REGISTRY_OVERRIDE_ENV } from "../src/registry-source/index.ts";

const FIXTURES = path.resolve(__dirname, "fixtures/migrate");
const PRISTINE_BUTTON = path.join(
  FIXTURES,
  "button/pristine/before/src/components/tailgrids/core/button.tsx"
);
const UI_BUTTON = path.resolve(
  __dirname,
  "../../../apps/docs/src/registry/ui/button.tsx"
);

const created: string[] = [];
afterEach(() => {
  for (const directory of created.splice(0)) {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

function project(files: Record<string, string>): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-move-"));
  created.push(root);
  for (const [file, content] of Object.entries(files)) {
    const full = path.join(root, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content);
  }
  return root;
}

const read = (root: string, file: string) =>
  fs.readFileSync(path.join(root, file), "utf8");
const exists = (root: string, file: string) =>
  fs.existsSync(path.join(root, file));

function readTree(root: string): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else out[path.relative(root, full)] = fs.readFileSync(full, "utf8");
    }
  };
  walk(root);
  return out;
}

const CUSTOM = `export const Thing = () => <div className="p-2" />;\n`;
const CONFIG = JSON.stringify({ style: "x", registryVersion: "3.0" }, null, 2);

describe("migrate: pristine copy source", () => {
  it("replaces a pristine v3.0 copy with the file from the override folder", async () => {
    const root = project({
      "src/components/tailgrids/core/button.tsx": fs.readFileSync(PRISTINE_BUTTON, "utf8")
    });
    const result = await migrate({ cwd: root });
    expect(result.report.replaced).toEqual(["src/components/tailgrids/button.tsx"]);
    expect(read(root, "src/components/tailgrids/button.tsx")).toBe(
      fs.readFileSync(UI_BUTTON, "utf8")
    );
  });

  it("fails with a clear error and writes nothing when the source cannot be read", async () => {
    const root = project({
      "tailgrids.config.json": CONFIG,
      "src/components/tailgrids/core/button.tsx": fs.readFileSync(PRISTINE_BUTTON, "utf8"),
      "src/components/tailgrids/core/other.tsx": CUSTOM
    });
    const before = readTree(root);
    const previous = process.env[REGISTRY_OVERRIDE_ENV];
    process.env[REGISTRY_OVERRIDE_ENV] = path.join(root, "does-not-exist");
    try {
      await expect(migrate({ cwd: root })).rejects.toThrow(/v3\.1/);
    } finally {
      process.env[REGISTRY_OVERRIDE_ENV] = previous;
    }
    expect(readTree(root)).toEqual(before);
  });
});

describe("migrate: registryVersion", () => {
  it("records 3.1 after a non-dry-run, also with unresolved items", async () => {
    const root = project({
      "tailgrids.config.json": CONFIG,
      "src/components/tailgrids/core/other.tsx": CUSTOM,
      "src/components/tailgrids/core/button.tsx": `${fs.readFileSync(PRISTINE_BUTTON, "utf8")}\n// edit\nexport const x = 1;\n`
    });
    const result = await migrate({ cwd: root });
    expect(result.report.unresolved.length).toBeGreaterThan(0);
    expect(JSON.parse(read(root, "tailgrids.config.json"))).toEqual({
      style: "x",
      registryVersion: "3.1"
    });
    expect(result.output).toContain("registryVersion");
  });

  it("dry run changes no files, imports or config, and lists the moves", async () => {
    const root = project({
      "tailgrids.config.json": CONFIG,
      "src/components/tailgrids/core/other.tsx": CUSTOM,
      "src/app/page.tsx": `import { Thing } from "@/components/tailgrids/core/other";\nexport default Thing;\n`
    });
    const before = readTree(root);
    const result = await migrate({ cwd: root, dryRun: true });
    expect(readTree(root)).toEqual(before);
    expect(result.output).toContain("Moved files");
    expect(result.output).toContain("src/components/tailgrids/other.tsx");
    expect(result.diff).toContain("@/components/tailgrids/other");
  });
});

describe("migrate: moving files out of core/", () => {
  it("moves all files up one level, including modified ones and subfolders, and removes core/", async () => {
    const root = project({
      "src/components/tailgrids/core/other.tsx": CUSTOM,
      "src/components/tailgrids/core/spinner/spinner.tsx": CUSTOM,
      "components/tailgrids/core/plain.tsx": CUSTOM
    });
    await migrate({ cwd: root });
    expect(read(root, "src/components/tailgrids/other.tsx")).toBe(CUSTOM);
    expect(read(root, "src/components/tailgrids/spinner/spinner.tsx")).toBe(CUSTOM);
    expect(read(root, "components/tailgrids/plain.tsx")).toBe(CUSTOM);
    expect(exists(root, "src/components/tailgrids/core")).toBe(false);
    expect(exists(root, "components/tailgrids/core")).toBe(false);
  });

  it("reports a name collision, does not overwrite, and keeps core/", async () => {
    const root = project({
      "src/components/tailgrids/core/other.tsx": CUSTOM,
      "src/components/tailgrids/core/free.tsx": CUSTOM,
      "src/components/tailgrids/other.tsx": "// mine\n",
      "src/app/page.tsx": `import { Thing } from "@/components/tailgrids/core/other";\nimport { Thing as F } from "@/components/tailgrids/core/free";\n`
    });
    const result = await migrate({ cwd: root });
    expect(read(root, "src/components/tailgrids/other.tsx")).toBe("// mine\n");
    expect(read(root, "src/components/tailgrids/core/other.tsx")).toBe(CUSTOM);
    expect(exists(root, "src/components/tailgrids/free.tsx")).toBe(true);
    expect(
      result.report.unresolved.some(
        (item) =>
          item.file === "src/components/tailgrids/core/other.tsx" &&
          item.message.includes("already exists")
      )
    ).toBe(true);
    const page = read(root, "src/app/page.tsx");
    expect(page).toContain(`"@/components/tailgrids/core/other"`);
    expect(page).toContain(`"@/components/tailgrids/free"`);
  });
});

describe("migrate: import rewrites", () => {
  it("rewrites alias, relative and between-moved-file imports", async () => {
    const root = project({
      "src/components/tailgrids/core/a.tsx": `import { b } from "./b";\nimport { c } from "./sub/c";\nexport const a = 1;\n`,
      "src/components/tailgrids/core/b.tsx": `import { a } from "@/components/tailgrids/core/a";\nexport const b = 1;\n`,
      "src/components/tailgrids/core/sub/c.tsx": `import { a } from "../a";\nexport const c = 1;\n`,
      "src/utils/u.ts": `export const u = 1;\n`,
      "src/app/page.tsx": `import { a } from "@/components/tailgrids/core/a";\nimport { b } from "../components/tailgrids/core/b";\nexport * from "~/components/tailgrids/core/sub/c";\nconst x = import("@/components/tailgrids/core/b");\n`
    });
    await migrate({ cwd: root });
    const dir = "src/components/tailgrids";
    expect(read(root, `${dir}/a.tsx`)).toContain(`from "./b"`);
    expect(read(root, `${dir}/a.tsx`)).toContain(`from "./sub/c"`);
    expect(read(root, `${dir}/b.tsx`)).toContain(`"@/components/tailgrids/a"`);
    expect(read(root, `${dir}/sub/c.tsx`)).toContain(`from "../a"`);
    const page = read(root, "src/app/page.tsx");
    expect(page).toContain(`"@/components/tailgrids/a"`);
    expect(page).toContain(`"../components/tailgrids/b"`);
    expect(page).toContain(`"~/components/tailgrids/sub/c"`);
    expect(page).toContain(`import("@/components/tailgrids/b")`);
    expect(page).not.toContain("/core/");
  });

  it("re-points relative imports of unmoved files from moved files", async () => {
    const root = project({
      "src/components/tailgrids/core/a.tsx": `import { u } from "../../../utils/u";\nexport const a = u;\n`,
      "src/utils/u.ts": `export const u = 1;\n`
    });
    await migrate({ cwd: root });
    expect(read(root, "src/components/tailgrids/a.tsx")).toContain(`from "../../utils/u"`);
  });
});
