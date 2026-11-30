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

const prompter: Prompter = {
  async confirm({ default: def }) {
    return def ?? true;
  },
  async select() {
    throw new Error("unexpected select");
  }
};

async function run(cwd: string) {
  const code = await runMigrate({
    cwd,
    flags: { yes: true, agent: false },
    prompter,
    out: { write: () => {} },
    isTTY: false,
    hooks: createAgentHooks({
      detect: () => AGENTS.map((a) => a.name),
      launch: async (_launch: AgentLaunch) => {}
    })
  });
  return code;
}

const FOLDER = "tailgrids-migrate";
const REGISTRY = path.resolve(__dirname, "../../../apps/docs/src/registry");
const v30 = (file: string) => fs.readFileSync(path.join(REGISTRY, "core", file), "utf8");
const v31 = (file: string) => fs.readFileSync(path.join(REGISTRY, "ui", file), "utf8");
const read = (cwd: string, file: string) => fs.readFileSync(path.join(cwd, file), "utf8");
const exists = (cwd: string, file: string) => fs.existsSync(path.join(cwd, file));

const SPINNER = ["index.tsx", "default.tsx", "dotted.tsx", "dotted-round.tsx"];
const COMBOBOX = ["combobox.tsx", "multi-combobox.tsx", "index.ts"];

/** A v3.0 project holding the given registry sets under core/, with edits applied. */
function project(
  sets: Record<string, string[]>,
  edits: Record<string, string> = {},
  extra: Record<string, string> = {}
): string {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-multi-"));
  created.push(cwd);
  const write = (file: string, content: string) => {
    fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
    fs.writeFileSync(path.join(cwd, file), content);
  };
  write("package.json", "{}\n");
  write("tailgrids.config.json", JSON.stringify({ registryVersion: "3.0" }));
  for (const [folder, files] of Object.entries(sets)) {
    for (const file of files) {
      const key = `${folder}/${file}`;
      write(`src/components/tailgrids/core/${key}`, edits[key] ?? v30(key));
    }
  }
  for (const [file, content] of Object.entries(extra)) write(file, content);
  return cwd;
}

const wave1Tickets = (cwd: string) =>
  fs.existsSync(path.join(cwd, FOLDER, "tickets"))
    ? fs.readdirSync(path.join(cwd, FOLDER, "tickets")).filter((f) => f.startsWith("wave1-")).sort()
    : [];

describe("multi-file copies: spinner set", () => {
  const customDotted = () => v30("spinner/dotted.tsx") + "\nexport const mine = 1;\n";

  it("yields one ticket owning all four files, with both versions of each file as references", async () => {
    const cwd = project({ spinner: SPINNER }, { "spinner/dotted.tsx": customDotted() });
    expect(await run(cwd)).toBe(0);

    expect(wave1Tickets(cwd)).toEqual(["wave1-spinner.md"]);
    const ticket = read(cwd, `${FOLDER}/tickets/wave1-spinner.md`);
    for (const file of SPINNER) {
      expect(ticket).toContain(`src/components/tailgrids/spinner/${file}`);
      expect(read(cwd, `${FOLDER}/reference/spinner/v3.1/${file}.txt`)).toBe(v31(`spinner/${file}`));
    }
    expect(read(cwd, `${FOLDER}/reference/spinner/v3.0/dotted.tsx.txt`)).toBe(v30("spinner/dotted.tsx"));
    expect(read(cwd, `${FOLDER}/reference/spinner/v3.0/index.tsx.txt`)).toBe(v30("spinner/index.tsx"));
    expect(read(cwd, `${FOLDER}/progress.md`)).toContain("(tickets/wave1-spinner.md)");
  });

  it("names which files differ from v3.0 when only some are customised", async () => {
    const cwd = project({ spinner: SPINNER }, { "spinner/dotted.tsx": customDotted() });
    await run(cwd);
    const ticket = read(cwd, `${FOLDER}/tickets/wave1-spinner.md`);
    const differs = ticket.slice(ticket.indexOf("## Changed files"), ticket.indexOf("## Reference"));
    expect(differs).toContain("spinner/dotted.tsx");
    expect(differs).not.toContain("dotted-round.tsx");
    expect(differs).not.toContain("default.tsx");
    expect(differs).not.toContain("index.tsx");
  });

  it("owns only the files that exist when part of the set is missing", async () => {
    const cwd = project(
      { spinner: ["index.tsx", "dotted.tsx"] },
      { "spinner/dotted.tsx": customDotted() }
    );
    await run(cwd);
    const ticket = read(cwd, `${FOLDER}/tickets/wave1-spinner.md`);
    expect(ticket).toContain("spinner/dotted.tsx");
    expect(ticket).not.toContain("dotted-round.tsx");
    expect(exists(cwd, `${FOLDER}/reference/spinner/v3.0/default.tsx.txt`)).toBe(false);
  });

  it("makes no ticket for an unchanged v3.0 set", async () => {
    const cwd = project({ spinner: SPINNER }, {}, { "src/app/page.tsx": "export const x = 1;\n" });
    await run(cwd);
    expect(wave1Tickets(cwd)).toEqual([]);
  });

  it("keeps the set's files out of wave-2 tickets", async () => {
    const cwd = project(
      { spinner: SPINNER },
      { "spinner/dotted.tsx": customDotted() + `\nexport const c = "bg-primary-500 text-text-50 bg-base-100";\n` },
      { "src/app/page.tsx": `const a = "bg-white";\nexport default a;\nexport const b = "text-text-50";\n` }
    );
    await run(cwd);
    const wave2 = fs
      .readdirSync(path.join(cwd, FOLDER, "tickets"))
      .filter((f) => !f.startsWith("wave1-"));
    for (const name of wave2) {
      const ticket = read(cwd, `${FOLDER}/tickets/${name}`);
      expect(ticket).not.toContain("tailgrids/spinner/");
    }
  });
});

describe("multi-file copies: combobox/ folder", () => {
  const customMulti = () => v30("combobox/multi-combobox.tsx") + "\nexport const mine = 1;\n";

  it("yields one ticket owning the whole folder, with both versions of each file", async () => {
    const cwd = project({ combobox: COMBOBOX }, { "combobox/multi-combobox.tsx": customMulti() });
    await run(cwd);

    expect(wave1Tickets(cwd)).toEqual(["wave1-combobox.md"]);
    const ticket = read(cwd, `${FOLDER}/tickets/wave1-combobox.md`);
    for (const file of COMBOBOX) {
      expect(ticket).toContain(`src/components/tailgrids/combobox/${file}`);
      expect(read(cwd, `${FOLDER}/reference/combobox/v3.0/${file}.txt`)).toBe(v30(`combobox/${file}`));
      expect(read(cwd, `${FOLDER}/reference/combobox/v3.1/${file}.txt`)).toBe(v31(`combobox/${file}`));
    }
    const differs = ticket.slice(ticket.indexOf("## Changed files"), ticket.indexOf("## Reference"));
    expect(differs).toContain("multi-combobox.tsx");
    expect(differs).not.toContain("index.ts");
  });

  it("keeps the folder's files out of wave-2 tickets", async () => {
    const cwd = project(
      { combobox: COMBOBOX },
      { "combobox/multi-combobox.tsx": customMulti() + `\nexport const c = "text-text-50";\n` },
      { "src/app/page.tsx": `export const b = "text-text-50";\n` }
    );
    await run(cwd);
    for (const name of fs.readdirSync(path.join(cwd, FOLDER, "tickets")).filter((f) => !f.startsWith("wave1-"))) {
      expect(read(cwd, `${FOLDER}/tickets/${name}`)).not.toContain("tailgrids/combobox/");
    }
  });
});

describe("multi-file copies: single-file behaviour", () => {
  it("still makes one single-file ticket and reference for a customised badge", async () => {
    const cwd = project({}, {}, {
      "src/components/tailgrids/core/badge.tsx": v30("badge.tsx") + "\nexport const mine = 1;\n"
    });
    await run(cwd);
    expect(wave1Tickets(cwd)).toEqual(["wave1-badge.md"]);
    expect(read(cwd, `${FOLDER}/reference/badge/v3.0.tsx.txt`)).toBe(v30("badge.tsx"));
  });
});
