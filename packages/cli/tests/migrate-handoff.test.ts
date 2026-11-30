import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { stripVTControlCharacters } from "node:util";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { copyTemplates } from "../scripts/copy-templates.ts";
import { AGENTS, createAgentHooks, type AgentLaunch } from "../src/migrate/agent.ts";
import { runMigrate, type MigrateFlags, type Prompter } from "../src/migrate/runner.ts";

// The `migrate` command runner, driven with a scripted prompter and a fake
// output stream against a real project on disk.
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

function snapshot(dir: string): Record<string, string> {
  const files: Record<string, string> = {};
  const walk = (current: string) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else files[path.relative(dir, full)] = fs.readFileSync(full, "utf8");
    }
  };
  walk(dir);
  return files;
}

const created: string[] = [];
afterEach(() => {
  for (const directory of created.splice(0)) {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

/** Components (pristine button, customised badge, Toggle, Modal) plus a main stylesheet. */
function tempProject(options: { clean?: boolean } = {}): string {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-handoff-"));
  created.push(project);
  copyDir(path.join(FIXTURES, "migrate-plan/components/before"), project);
  if (options.clean) {
    for (const name of ["badge.tsx", "modal.tsx", "toggle.tsx"]) {
      fs.rmSync(path.join(project, "src/components/tailgrids/core", name));
    }
  } else {
    copyDir(path.join(FIXTURES, "migrate-theme/single/before"), project);
  }
  return project;
}

const prompter: Prompter = {
  async confirm({ default: def }) {
    return def ?? true;
  },
  async select() {
    throw new Error("unexpected select");
  }
};

async function run(
  cwd: string,
  options: { flags?: MigrateFlags; isTTY?: boolean; launches?: AgentLaunch[]; detected?: string[] } = {}
) {
  let text = "";
  const launches = options.launches ?? [];
  const code = await runMigrate({
    cwd,
    flags: options.flags ?? { yes: true },
    prompter,
    out: { write: (chunk: string) => void (text += chunk) },
    isTTY: options.isTTY ?? false,
    hooks: createAgentHooks({
      detect: () => options.detected ?? AGENTS.map((a) => a.name),
      launch: async (launch) => void launches.push(launch)
    })
  });
  return { code, text: stripVTControlCharacters(text) };
}

const FOLDER = "tailgrids-migrate";
const read = (cwd: string, file: string) => fs.readFileSync(path.join(cwd, file), "utf8");

describe("hand-off folder", () => {
  it("is written after a real --yes run with follow-up work, with AGENT.md and progress.md", async () => {
    const cwd = tempProject();
    const { code } = await run(cwd);

    expect(code).toBe(0);
    const agent = read(cwd, `${FOLDER}/AGENT.md`);
    expect(Buffer.byteLength(agent)).toBeLessThanOrEqual(5 * 1024);
    expect(agent).toContain("styles/main.css");
    expect(agent).toContain("tailgrids-migrate-report.md");
    expect(read(cwd, `${FOLDER}/progress.md`)).toContain("- [ ]");
  });

  it("is written when the agent question was declined", async () => {
    const cwd = tempProject();
    await run(cwd, { flags: { yes: true, agent: false } });
    expect(fs.existsSync(path.join(cwd, FOLDER, "AGENT.md"))).toBe(true);
  });

  it("is not written on --dry-run", async () => {
    const cwd = tempProject();
    await run(cwd, { flags: { dryRun: true } });
    expect(fs.existsSync(path.join(cwd, FOLDER))).toBe(false);
  });

  it("is not written when nothing needs follow-up", async () => {
    const cwd = tempProject({ clean: true });
    const { code, text } = await run(cwd);
    expect(code).toBe(0);
    expect(fs.existsSync(path.join(cwd, FOLDER))).toBe(false);
    expect(text).not.toContain(`${FOLDER}/`);
    expect(read(cwd, "tailgrids-migrate-report.md")).not.toContain("AGENT.md");
  });

  it("replaces an existing folder", async () => {
    const cwd = tempProject();
    fs.mkdirSync(path.join(cwd, FOLDER));
    fs.writeFileSync(path.join(cwd, FOLDER, "stale.md"), "old");
    await run(cwd);
    expect(fs.existsSync(path.join(cwd, FOLDER, "stale.md"))).toBe(false);
    expect(fs.existsSync(path.join(cwd, FOLDER, "AGENT.md"))).toBe(true);
  });

  it("is mentioned in the summary as deletable", async () => {
    const { text } = await run(tempProject());
    expect(text).toMatch(/tailgrids-migrate\/[\s\S]*delete/i);
  });

  it("links the report to AGENT.md and no longer embeds the agent prompt", async () => {
    const cwd = tempProject();
    await run(cwd);
    const report = read(cwd, "tailgrids-migrate-report.md");
    expect(report).not.toContain("## Agent prompt");
    expect(report).not.toContain("Migration guide: agent prompt");
    expect(report).toContain("](tailgrids-migrate/AGENT.md)");
  });
});

describe("agent launch", () => {
  for (const agent of AGENTS) {
    it(`starts ${agent.name} with the one-line pointer prompt`, async () => {
      const launches: AgentLaunch[] = [];
      const cwd = tempProject();
      await run(cwd, { flags: { yes: true, agent: agent.name }, isTTY: true, launches });
      expect(launches).toEqual([
        {
          command: agent.command,
          args: agent.args("Read `tailgrids-migrate/AGENT.md` and follow it."),
          cwd
        }
      ]);
      expect(fs.existsSync(path.join(cwd, FOLDER, "AGENT.md"))).toBe(true);
    });
  }
});

const REGISTRY = path.resolve(__dirname, "../../../apps/docs/src/registry");
const v30 = (file: string) => fs.readFileSync(path.join(REGISTRY, "core", file), "utf8");
const v31 = (file: string) => fs.readFileSync(path.join(REGISTRY, "ui", file), "utf8");

/** Customised badge, Toggle and accordion; pristine button; removed Modal. */
function projectWithCopies(): string {
  const project = tempProject();
  copyDir(path.join(FIXTURES, "migrate/accordion/customised/before"), project);
  copyDir(path.join(FIXTURES, "migrate/toggle/customised/before"), project);
  return project;
}

describe("wave-1 tickets and references", () => {
  it("writes one ticket and a reference with both sources per customised copy", async () => {
    const cwd = projectWithCopies();
    await run(cwd);

    const tickets = fs.readdirSync(path.join(cwd, FOLDER, "tickets")).filter((f) => f.startsWith("wave1-")).sort();
    expect(tickets).toEqual(["wave1-accordion.md", "wave1-badge.md", "wave1-toggle.md"]);

    expect(read(cwd, `${FOLDER}/reference/badge/v3.0.tsx.txt`)).toBe(v30("badge.tsx"));
    expect(read(cwd, `${FOLDER}/reference/badge/v3.1.tsx.txt`)).toBe(v31("badge.tsx"));
    expect(read(cwd, `${FOLDER}/reference/accordion/v3.0.tsx.txt`)).toBe(v30("accordion.tsx"));
    expect(read(cwd, `${FOLDER}/reference/accordion/v3.1.tsx.txt`)).toBe(v31("accordion.tsx"));
    // Toggle continues as Switch in v3.1
    expect(read(cwd, `${FOLDER}/reference/toggle/v3.0.tsx.txt`)).toBe(v30("toggle.tsx"));
    expect(read(cwd, `${FOLDER}/reference/toggle/v3.1.tsx.txt`)).toBe(v31("switch.tsx"));
  });

  it("produces no ticket or reference for pristine or removed copies", async () => {
    const cwd = projectWithCopies();
    await run(cwd);
    const files = fs.readdirSync(path.join(cwd, FOLDER, "reference"));
    expect(files.sort()).toEqual(["accordion", "badge", "toggle"]);
    expect(fs.readdirSync(path.join(cwd, FOLDER, "tickets")).filter((f) => f.startsWith("wave1-")).join()).not.toMatch(/button|modal/);
  });

  it("each ticket names its owned file, its own rows, the check and the references", async () => {
    const cwd = projectWithCopies();
    await run(cwd);
    const badge = read(cwd, `${FOLDER}/tickets/wave1-badge.md`);
    expect(badge).toContain("src/components/tailgrids/badge.tsx");
    expect(badge).toContain("reference/badge/v3.0.tsx.txt");
    expect(badge).toContain("reference/badge/v3.1.tsx.txt");
    expect(badge).toContain("npx tsc --noEmit");
    // API note for badge, but not another component's
    expect(badge).toContain("prefixIcon / suffixIcon");
    expect(badge).not.toContain("accordion");
    expect(badge).toMatch(/customized copy of badge/);
    const accordion = read(cwd, `${FOLDER}/tickets/wave1-accordion.md`);
    expect(accordion).not.toContain("prefixIcon");
    expect(Buffer.byteLength(badge)).toBeLessThan(Buffer.byteLength(read(cwd, "tailgrids-migrate-report.md")));
  });

  it("lists the tickets in progress.md", async () => {
    const cwd = projectWithCopies();
    await run(cwd);
    const progress = read(cwd, `${FOLDER}/progress.md`);
    for (const name of ["accordion", "badge", "toggle"]) {
      expect(progress).toContain(`- [ ] [Wave 1: ${name}](tickets/wave1-${name}.md)`);
    }
    expect(progress).not.toContain("wave1-button");
  });
});
