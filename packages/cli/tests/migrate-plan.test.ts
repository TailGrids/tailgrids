import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { copyTemplates } from "../scripts/copy-templates.ts";
import { migrate } from "../src/migrate/index.ts";

// `MigrateResult.plan` at the `migrate(options)` seam: what was found, before
// any change. Templates (the v3.1 Theme stylesheet the project-token check
// reads) come from a fake dist/ built the way tsup builds it.
const dist = await vi.hoisted(async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  return { dir: fs.mkdtempSync(path.join(os.tmpdir(), "cli-dist-")) };
});
vi.mock("../src/utils/get-dirname.ts", () => ({
  getDirname: () => dist.dir
}));

const FIXTURES = path.resolve(__dirname, "fixtures/migrate-plan");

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

const created: string[] = [];
afterEach(() => {
  for (const directory of created.splice(0)) {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

function tempProject(fixture: string): string {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-plan-"));
  created.push(project);
  copyDir(path.join(FIXTURES, fixture, "before"), project);
  return project;
}

describe("migrate: plan", () => {
  it("groups the components found as pristine, customised, renamed and removed", async () => {
    const result = await migrate({ cwd: tempProject("components"), dryRun: true });

    expect(result.plan.components).toEqual({
      pristine: [
        { component: "button", file: "src/components/tailgrids/core/button.tsx" }
      ],
      customised: [
        { component: "badge", file: "src/components/tailgrids/core/badge.tsx" }
      ],
      renamed: [
        {
          component: "toggle",
          file: "src/components/tailgrids/core/toggle.tsx",
          to: "src/components/tailgrids/switch.tsx",
          pristine: true
        }
      ],
      removed: [
        { component: "modal", file: "src/components/tailgrids/core/modal.tsx" }
      ]
    });
    expect(result.plan.mainStylesheet).toBeNull();
    expect(result.plan.hasFollowUp).toBe(true);
    expect(result.plan.recommendCompat).toBe(true);
  });

  it("lists project tokens with their class and var() uses, and no Tailgrids tokens", async () => {
    const result = await migrate({ cwd: tempProject("project-tokens"), dryRun: true });

    expect(result.plan.mainStylesheet).toBe("src/app/globals.css");
    expect(result.plan.projectTokens).toEqual([
      { name: "text-primary", uses: 3, label: "decide" },
      { name: "card-border", uses: 2, label: "decide" },
      { name: "brand-500", uses: 1, label: "decide" },
      { name: "icon-tertiary", uses: 1, label: "decide" },
      { name: "shadow-card", uses: 1, label: "decide" },
      { name: "unused-gap", uses: 0, label: "decide" }
    ]);
    expect(result.plan.components).toEqual({
      pristine: [],
      customised: [],
      renamed: [],
      removed: []
    });
    expect(result.plan.recommendCompat).toBe(false);
    expect(result.plan.hasFollowUp).toBe(true);
  });

  it("never rewrites project tokens", async () => {
    const cwd = tempProject("project-tokens");
    await migrate({ cwd, answers: { css: true, compat: false } });

    const page = fs.readFileSync(path.join(cwd, "src/app/page.tsx"), "utf8");
    expect(page).toContain('"text-text-primary hover:text-text-primary/80"');
    expect(page).toContain("border-card-border bg-[var(--brand-500)]");
    const globals = fs.readFileSync(path.join(cwd, "src/app/globals.css"), "utf8");
    expect(globals).toContain("--color-text-primary: var(--text-primary);");
    expect(globals).toContain("@apply border-card-border text-text-primary;");
    const theme = fs.readFileSync(path.join(cwd, "src/app/css/default.css"), "utf8");
    expect(theme).toContain("--brand-500: #5750f1;");
    expect(theme).not.toContain("--primary-500");
  });

  it("is the same for a dry and a non-dry run", async () => {
    const answers = { css: true, compat: true };
    const dry = await migrate({ cwd: tempProject("components"), dryRun: true, answers });
    const wet = await migrate({ cwd: tempProject("components"), answers });
    expect(wet.plan).toEqual(dry.plan);

    const dryTokens = await migrate({ cwd: tempProject("project-tokens"), dryRun: true, answers });
    const wetTokens = await migrate({ cwd: tempProject("project-tokens"), answers });
    expect(wetTokens.plan).toEqual(dryTokens.plan);
  });

  it("has no follow-up for a clean project", async () => {
    const cwd = tempProject("components");
    for (const name of ["badge.tsx", "modal.tsx", "toggle.tsx"]) {
      fs.rmSync(path.join(cwd, "src/components/tailgrids/core", name));
    }
    const result = await migrate({ cwd, dryRun: true });

    expect(result.plan.components.pristine).toHaveLength(1);
    expect(result.plan.projectTokens).toEqual([]);
    expect(result.plan.recommendCompat).toBe(false);
    expect(result.plan.hasFollowUp).toBe(false);
  });
});
