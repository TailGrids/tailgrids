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

/** Customised badge, Toggle and accordion; pristine button; removed Modal. */
function projectWithCopies(): string {
  const project = tempProject();
  copyDir(path.join(FIXTURES, "migrate/accordion/customised/before"), project);
  copyDir(path.join(FIXTURES, "migrate/toggle/customised/before"), project);
  return project;
}

describe("wave-3 ticket", () => {
  it("is written with the removed components found in the project, the done check and no project tokens unless asked", async () => {
    const cwd = projectWithCopies();
    await run(cwd);
    const ticket = read(cwd, `${FOLDER}/tickets/wave-3-wrap-up.md`);
    expect(ticket).toContain("modal.tsx");
    expect(ticket).toContain("Dialog");
    expect(ticket).toMatch(/only if the developer asks/i);
    expect(ticket).toContain("npx tsc --noEmit");
    expect(ticket).toMatch(/migrate --dry-run/);
    expect(ticket).toMatch(/note/i);
  });

  it("is listed in progress.md next to every wave-1 and wave-2 ticket", async () => {
    const cwd = projectWithCopies();
    fs.mkdirSync(path.join(cwd, "src/app/dash"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, "src/app/dash/page.tsx"),
      `import { Badge } from "@/components/tailgrids/core/badge";\nexport default function P() { return <Badge color="gray">x</Badge>; }\n`
    );
    await run(cwd);
    const progress = read(cwd, `${FOLDER}/progress.md`);
    expect(progress).toContain("[Wave 1: badge](tickets/wave1-badge.md)");
    expect(progress).toMatch(/\[Wave 2[^\]]*\]\(tickets\/wave-2-01-/);
    expect(progress).toContain("[Wave 3");
    expect(progress).toContain("tickets/wave-3-wrap-up.md");
  });
});

describe("complete AGENT.md", () => {
  it("states the answers and the project facts", async () => {
    const cwd = projectWithCopies();
    await run(cwd);
    const agent = read(cwd, `${FOLDER}/AGENT.md`);
    expect(agent).toContain("Theme stylesheet replaced: yes");
    expect(agent).toContain("Compatibility stylesheet: yes");
    expect(agent).toContain("styles/main.css");
    expect(agent).toContain("badge");
  });

  it("carries the rules, the three waves, the fallbacks and the definition of done", async () => {
    const cwd = projectWithCopies();
    await run(cwd);
    const agent = read(cwd, `${FOLDER}/AGENT.md`);
    expect(agent).toMatch(/never write a v3\.1 component from memory/i);
    expect(agent).toContain("`-foreground`");
    expect(agent).toContain("onPress");
    expect(agent).toMatch(/only the files your ticket owns|edit only the files/i);
    expect(agent).toContain(".bak");
    expect(agent).toMatch(/do not run `tailgrids migrate`/i);
    expect(agent).toMatch(/Wave 1/);
    expect(agent).toMatch(/Wave 2/);
    expect(agent).toMatch(/Wave 3/);
    expect(agent).toMatch(/subagent/i);
    expect(agent).toMatch(/dev server/i);
    expect(agent).toMatch(/light and dark/i);
    expect(agent).not.toContain("@latest");
    expect(agent).toMatch(/no `fix`/);
    expect(agent).toMatch(/`decide`/);
  });

  it("uses the semantic token rule of the public guide", async () => {
    const prompt = fs.readFileSync(
      path.resolve(__dirname, "../../../apps/docs/public/migrate/agent-prompt.md"),
      "utf8"
    );
    const cwd = projectWithCopies();
    await run(cwd);
    const agent = read(cwd, `${FOLDER}/AGENT.md`);
    const rule = prompt.split("\n").find((l) => l.startsWith("- Never invent tokens."))!;
    expect(agent).toContain(rule);
  });

  it("stays under the size limit on a project with many copies, removed components and pages", async () => {
    const cwd = projectWithCopies();
    const core = path.join(cwd, "src/components/tailgrids/core");
    for (const name of ["accordion", "alert", "avatar", "breadcrumbs", "card", "checkbox", "dialog", "drawer", "dropdown", "input", "select", "tabs", "tooltip", "popover", "pagination", "progress", "table", "toast"]) {
      fs.writeFileSync(path.join(core, `${name}.tsx`), `// customised\nexport const X = 1;\n`);
    }
    fs.writeFileSync(path.join(core, "overlay.tsx"), "export const O = 1;\n");
    const { code } = await run(cwd);
    expect(code).toBe(0);
    const size = Buffer.byteLength(read(cwd, `${FOLDER}/AGENT.md`));
    expect(size).toBeLessThanOrEqual(5 * 1024);
  });
});

describe("summary wording", () => {
  it("uses fix and decide only, not to fix / to review", async () => {
    const { text } = await run(projectWithCopies());
    expect(text).toMatch(/Needs attention\s+\d+ fix · \d+ decide/);
    expect(text).not.toMatch(/to fix|to review/);
  });
});

describe("project facts in the hand-off folder", () => {
  const withProject = (cwd: string, lockfile: string, pkg: object) => {
    fs.writeFileSync(path.join(cwd, lockfile), "");
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(pkg));
  };
  afterEach(() => void vi.unstubAllEnvs());

  it("uses the lockfile's package manager, the project's build script and the framework", async () => {
    vi.stubEnv("npm_config_user_agent", "");
    const cwd = projectWithCopies();
    withProject(cwd, "bun.lock", { dependencies: { next: "15.0.0" }, scripts: { build: "next build" } });
    await run(cwd);
    const agent = read(cwd, `${FOLDER}/AGENT.md`);
    expect(agent).toContain("Framework: Next.js");
    expect(agent).toContain("Package manager: bun");
    expect(agent).toContain("Component folder: src/components/tailgrids");
    expect(agent).toContain("`bun run build`");
    expect(agent).toContain("`bunx @tailgrids/cli migrate --dry-run`");
    expect(agent).not.toContain("npm run build");
    expect(agent).not.toContain("@latest");
    const wrapUp = read(cwd, `${FOLDER}/tickets/wave-3-wrap-up.md`);
    expect(wrapUp).toContain("`bun run build`");
    expect(wrapUp).toContain("`bunx @tailgrids/cli migrate --dry-run`");
    expect(wrapUp).not.toContain("@latest");
  });

  it("follows the package manager that ran migrate, and skips the build without a build script", async () => {
    vi.stubEnv("npm_config_user_agent", "pnpm/9.0.0 npm/? node/v22.0.0 darwin arm64");
    const cwd = projectWithCopies();
    withProject(cwd, "package-lock.json", { devDependencies: { vite: "6.0.0" } });
    await run(cwd);
    const agent = read(cwd, `${FOLDER}/AGENT.md`);
    expect(agent).toContain("Framework: Vite");
    expect(agent).toContain("Package manager: npm");
    expect(agent).toContain("`pnpm dlx @tailgrids/cli migrate --dry-run`");
    expect(agent).toContain("no `build` script");
  });

  it("names the ticket files exactly as they are written, and says references end in .txt", async () => {
    const cwd = projectWithCopies();
    fs.mkdirSync(path.join(cwd, "src/app/dash"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, "src/app/dash/page.tsx"),
      `import { Badge } from "@/components/tailgrids/core/badge";\nexport default function P() { return <Badge color="gray">x</Badge>; }\n`
    );
    await run(cwd);
    const agent = read(cwd, `${FOLDER}/AGENT.md`);
    const tickets = fs.readdirSync(path.join(cwd, FOLDER, "tickets"));
    for (const prefix of ["wave1-", "wave-2-", "wave-3-wrap-up"]) {
      expect(agent).toContain(prefix);
      expect(tickets.some((name) => name.startsWith(prefix))).toBe(true);
    }
    expect(agent).toMatch(/end in `\.txt` on purpose/);
  });
});

describe("label counts", () => {
  it("are the same in the summary, the next steps, the report and the dry run, project tokens included", async () => {
    const cwd = projectWithCopies();
    fs.appendFileSync(path.join(cwd, "styles/main.css"), ":root { --my-brand: red; }\n.x { color: var(--my-brand); }\n");
    const { text } = await run(cwd);
    const report = read(cwd, "tailgrids-migrate-report.md");
    const found = [
      ...text.matchAll(/(\d+) fix · (\d+) decide/g),
      ...text.matchAll(/Resolve (\d+) fix and (\d+) decide/g),
      ...report.matchAll(/Items: (\d+) fix · (\d+) decide/g)
    ].map((m) => `${m[1]} fix ${m[2]} decide`);
    expect(found.length).toBeGreaterThanOrEqual(4);
    expect(new Set(found).size).toBe(1);
    const decide = Number(/(\d+) decide/.exec(found[0]!)![1]);
    const reviewLines = report.match(/\*\*decide\*\*/g)?.length ?? 0;
    expect(decide).toBeGreaterThan(reviewLines);
    const dry = await run(projectWithCopies(), { flags: { dryRun: true, yes: true } });
    expect(dry.text).toMatch(/Needs attention\s+\d+ fix · \d+ decide/);
  });

  it("no longer point at an embedded agent prompt, and the launch refers to AGENT.md", async () => {
    const cwd = projectWithCopies();
    const { text } = await run(cwd, { flags: { yes: true, agent: "claude" } });
    const tickets = fs.readdirSync(path.join(cwd, FOLDER, "tickets")).map((f) => read(cwd, `${FOLDER}/tickets/${f}`));
    const everything = [text, read(cwd, "tailgrids-migrate-report.md"), ...tickets].join("\n");
    expect(everything).not.toMatch(/use the agent prompt/);
    expect(everything).toContain("or follow `tailgrids-migrate/AGENT.md`");
    expect(text).toMatch(/Starting claude to finish it[^\n]*tailgrids-migrate\/AGENT\.md/);
  });
});
