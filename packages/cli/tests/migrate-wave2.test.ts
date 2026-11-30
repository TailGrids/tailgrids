import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { copyTemplates } from "../scripts/copy-templates.ts";
import { AGENTS, createAgentHooks } from "../src/migrate/agent.ts";
import { runMigrate, type Prompter } from "../src/migrate/runner.ts";

// Wave-2 tickets (call sites and review items outside the component copies),
// observed through the files `runMigrate` writes into a project shaped like
// an admin app: many pages in nested folders.
const dist = await vi.hoisted(async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  return { dir: fs.mkdtempSync(path.join(os.tmpdir(), "cli-dist-")) };
});
vi.mock("../src/utils/get-dirname.ts", () => ({
  getDirname: () => dist.dir
}));

const FIXTURES = path.resolve(__dirname, "fixtures");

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

const prompter: Prompter = {
  async confirm({ default: def }) {
    return def ?? true;
  },
  async select() {
    throw new Error("unexpected select");
  }
};

async function run(cwd: string): Promise<number> {
  return runMigrate({
    cwd,
    flags: { yes: true, agent: false },
    prompter,
    out: { write: () => undefined },
    isTTY: false,
    hooks: createAgentHooks({ detect: () => AGENTS.map((a) => a.name), launch: async () => undefined })
  });
}

const FOLDER = "tailgrids-migrate";
const TICKETS = `${FOLDER}/tickets`;

/** Components fixture (customised badge) plus pages that call the badge. */
function projectWithPages(pages: string[]): string {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-wave2-"));
  created.push(project);
  copyDir(path.join(FIXTURES, "migrate-plan/components/before"), project);
  for (const page of pages) {
    const file = path.join(project, page);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      `import { Badge } from "@/components/tailgrids/core/badge";\n\nexport default function Page() {\n  return <><Badge color="gray">x</Badge><Badge color="gray">y</Badge></>;\n}\n`
    );
  }
  return project;
}

function wave2Tickets(cwd: string): { name: string; text: string; files: string[] }[] {
  const dir = path.join(cwd, TICKETS);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.startsWith("wave-2-"))
    .sort()
    .map((name) => {
      const text = fs.readFileSync(path.join(dir, name), "utf8");
      const owned = text.split("## Files you own")[1]?.split("\n## ")[0] ?? "";
      const files = [...owned.matchAll(/^- `([^`]+)`/gm)].map((m) => m[1]!);
      return { name, text, files };
    });
}

const adminPages = (): string[] => {
  const pages: string[] = [];
  for (const section of ["users", "orders", "products", "billing", "settings", "reports", "teams", "audit"]) {
    for (const sub of ["list", "detail", "edit"]) {
      for (const leaf of ["page", "loading", "error"]) {
        pages.push(`src/app/(admin)/${section}/${sub}/${leaf}.tsx`);
      }
    }
  }
  return pages;
};

describe("wave-2 tickets", () => {
  it("puts a single page's call-site item in one ticket carrying its label, owned file and check", async () => {
    const cwd = projectWithPages(["src/app/dashboard/page.tsx"]);
    expect(await run(cwd)).toBe(0);

    const [ticket, ...rest] = wave2Tickets(cwd);
    expect(rest).toEqual([]);
    expect(ticket!.files).toEqual(["src/app/dashboard/page.tsx"]);
    expect(ticket!.text).toMatch(/\bfix\b/);
    expect(ticket!.text).toContain("customised badge copy");
    expect(ticket!.text).toContain("tsc");
    expect(ticket!.text).toMatch(/edit only the files/i);
  });

  it("owns every item's file exactly once, in a reasonable number of tickets, for many nested pages", async () => {
    const pages = adminPages();
    const cwd = projectWithPages(pages);
    await run(cwd);

    const tickets = wave2Tickets(cwd);
    const owned = tickets.flatMap((t) => t.files);
    expect(new Set(owned).size).toBe(owned.length);
    expect([...owned].sort()).toEqual([...pages].sort());
    expect(tickets.length).toBeGreaterThan(1);
    expect(tickets.length).toBeLessThanOrEqual(12);
  });

  it("does not take a customised copy's own file", async () => {
    const cwd = projectWithPages(["src/app/dashboard/page.tsx"]);
    await run(cwd);
    const owned = wave2Tickets(cwd).flatMap((t) => t.files);
    expect(owned).not.toContain("src/components/tailgrids/core/badge.tsx");
  });

  it("writes no wave-2 ticket when no item lies outside the copies", async () => {
    const cwd = projectWithPages([]);
    await run(cwd);
    expect(wave2Tickets(cwd)).toEqual([]);
  });
});
