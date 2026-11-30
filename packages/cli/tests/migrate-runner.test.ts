import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { stripVTControlCharacters } from "node:util";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { copyTemplates } from "../scripts/copy-templates.ts";
import {
  PromptCancelled,
  runMigrate,
  type MigrateFlags,
  type MigrateRunnerHooks,
  type Prompter
} from "../src/migrate/runner.ts";
import type { MigrateResult } from "../src/migrate/index.ts";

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
function tempProject(): string {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-runner-"));
  created.push(project);
  copyDir(path.join(FIXTURES, "migrate-plan/components/before"), project);
  copyDir(path.join(FIXTURES, "migrate-theme/single/before"), project);
  return project;
}

interface Asked {
  message: string;
  default?: boolean;
}

/**
 * Answers confirms by matching the message; `"cancel"` throws like Ctrl-C.
 * `onAsk` runs before answering (e.g. to snapshot the project).
 */
function scripted(
  answers: [RegExp, boolean | "cancel"][],
  onAsk?: (message: string) => void
): Prompter & { asked: Asked[] } {
  const asked: Asked[] = [];
  return {
    asked,
    async confirm({ message, default: def }) {
      asked.push({ message, default: def });
      onAsk?.(message);
      const match = answers.find(([pattern]) => pattern.test(message));
      if (!match) throw new Error(`unexpected question: ${message}`);
      if (match[1] === "cancel") throw new PromptCancelled();
      return match[1];
    },
    async select() {
      throw new Error("unexpected select");
    }
  };
}

const START = /^Migrate this project from v3\.0 to v3\.1\?/;
const CSS = /^Replace the Tailgrids theme/;
const COMPAT = /^Add the compatibility stylesheet/;
const FINAL = /^Apply these changes\?/;
const ALL_YES: [RegExp, boolean][] = [
  [START, true],
  [CSS, true],
  [COMPAT, true],
  [FINAL, true]
];

async function run(
  cwd: string,
  options: {
    prompter?: Prompter;
    flags?: MigrateFlags;
    isTTY?: boolean;
    hooks?: MigrateRunnerHooks;
  } = {}
) {
  let text = "";
  const code = await runMigrate({
    cwd,
    flags: options.flags ?? {},
    prompter: options.prompter ?? scripted([]),
    out: { write: (chunk: string) => void (text += chunk) },
    isTTY: options.isTTY ?? true,
    hooks: options.hooks
  });
  return { code, text: stripVTControlCharacters(text) };
}

describe("migrate command runner", () => {
  it("asks start, theme, compatibility and final questions in order, writing nothing before the final confirm", async () => {
    const cwd = tempProject();
    const before = snapshot(cwd);
    const prompter = scripted(ALL_YES, () => {
      expect(snapshot(cwd)).toEqual(before);
    });

    const { code } = await run(cwd, { prompter });

    expect(code).toBe(0);
    expect(prompter.asked.map((q) => q.message)).toEqual([
      expect.stringMatching(START),
      expect.stringMatching(CSS),
      expect.stringMatching(COMPAT),
      expect.stringMatching(FINAL)
    ]);
    expect(snapshot(cwd)).not.toEqual(before);
    expect(fs.existsSync(path.join(cwd, "styles/tailgrids-v3.0-compat.css"))).toBe(true);
    expect(fs.existsSync(path.join(cwd, "styles/main.css.bak"))).toBe(true);
    expect(fs.existsSync(path.join(cwd, "tailgrids-migrate-report.md"))).toBe(true);
  });

  for (const [label, at] of [
    ["start", START],
    ["theme", CSS],
    ["compatibility", COMPAT],
    ["final", FINAL]
  ] as const) {
    it(`cancelling at the ${label} question exits 0 and writes nothing`, async () => {
      const cwd = tempProject();
      const before = snapshot(cwd);
      const prompter = scripted([
        ...ALL_YES.filter(([pattern]) => pattern !== at),
        [at, "cancel"]
      ]);

      const { code, text } = await run(cwd, { prompter });

      expect(code).toBe(0);
      expect(snapshot(cwd)).toEqual(before);
      expect(text).toContain("Nothing was changed");
    });
  }

  it("answering No to the start or final confirm exits 0 and writes nothing", async () => {
    for (const at of [START, FINAL]) {
      const cwd = tempProject();
      const before = snapshot(cwd);
      const prompter = scripted([
        ...ALL_YES.filter(([pattern]) => pattern !== at),
        [at, false]
      ]);
      const { code } = await run(cwd, { prompter });
      expect(code).toBe(0);
      expect(snapshot(cwd)).toEqual(before);
    }
  });

  it("shows the plan before the theme question", async () => {
    const cwd = tempProject();
    let shown = "";
    let text = "";
    await runMigrate({
      cwd,
      flags: {},
      isTTY: true,
      out: { write: (chunk: string) => void (text += chunk) },
      prompter: scripted([[START, true], [CSS, "cancel"]], (message) => {
        if (CSS.test(message)) shown = stripVTControlCharacters(text);
      })
    });

    expect(shown).toMatch(/Components\s+4 found · 1 pristine · 1 customised · 1 renamed · 1 removed/);
    expect(shown).toMatch(/Stylesheet\s+styles\/main\.css/);
    expect(shown).toMatch(/Project tokens\s+1 \(left unchanged\)/);
  });

  it("defaults the compatibility question to Yes when customised or removed copies remain", async () => {
    const cwd = tempProject();
    const prompter = scripted([[START, true], [CSS, true], [COMPAT, "cancel"]]);
    await run(cwd, { prompter });
    expect(prompter.asked.find((q) => COMPAT.test(q.message))?.default).toBe(true);
  });

  it("defaults the compatibility question to No for a clean project", async () => {
    const cwd = tempProject();
    for (const name of ["badge.tsx", "modal.tsx", "toggle.tsx"]) {
      fs.rmSync(path.join(cwd, "src/components/tailgrids/core", name));
    }
    // brand-500 is a project token, not a reason for compatibility
    const prompter = scripted([[START, true], [CSS, true], [COMPAT, "cancel"]]);
    await run(cwd, { prompter });
    expect(prompter.asked.find((q) => COMPAT.test(q.message))?.default).toBe(false);
  });

  it("does not ask the theme questions without a main stylesheet", async () => {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-runner-"));
    created.push(cwd);
    copyDir(path.join(FIXTURES, "migrate-plan/components/before"), cwd);
    const prompter = scripted([[START, true], [FINAL, true]]);

    const { code, text } = await run(cwd, { prompter });

    expect(code).toBe(0);
    expect(prompter.asked).toHaveLength(2);
    expect(text).toMatch(/Stylesheet\s+none found — theme steps skipped/);
  });

  it("flags answer their questions; --yes accepts the confirms and defaults", async () => {
    const cwd = tempProject();
    const prompter = scripted([]);

    const { code } = await run(cwd, {
      prompter,
      flags: { yes: true, css: true, compat: false },
      isTTY: false
    });

    expect(code).toBe(0);
    expect(prompter.asked).toEqual([]);
    expect(fs.existsSync(path.join(cwd, "styles/tailgrids.css"))).toBe(true);
    expect(fs.existsSync(path.join(cwd, "styles/tailgrids-v3.0-compat.css"))).toBe(false);
  });

  it("--yes uses the recommended defaults for questions without a flag", async () => {
    const cwd = tempProject();
    const { code } = await run(cwd, { flags: { yes: true }, isTTY: false });
    expect(code).toBe(0);
    expect(fs.existsSync(path.join(cwd, "styles/tailgrids.css"))).toBe(true);
    expect(fs.existsSync(path.join(cwd, "styles/tailgrids-v3.0-compat.css"))).toBe(true);
  });

  it("asks only the questions without a flag", async () => {
    const cwd = tempProject();
    const prompter = scripted([[START, true], [FINAL, true]]);
    await run(cwd, { prompter, flags: { css: false } });
    expect(prompter.asked.map((q) => q.message)).toEqual([
      expect.stringMatching(START),
      expect.stringMatching(FINAL)
    ]);
    expect(fs.existsSync(path.join(cwd, "styles/tailgrids.css"))).toBe(false);
  });

  it("fails without a terminal when an answer is missing, naming the flag", async () => {
    const cwd = tempProject();
    const before = snapshot(cwd);

    const { code, text } = await run(cwd, { isTTY: false, flags: { css: true, compat: true } });

    expect(code).not.toBe(0);
    expect(text).toContain("--yes");
    expect(snapshot(cwd)).toEqual(before);
  });

  it("prints steps and a short summary without diffs", async () => {
    const cwd = tempProject();
    const { text } = await run(cwd, { flags: { yes: true }, isTTY: false });

    expect(text).toMatch(/✔ Scanned project/);
    for (const step of [
      "Components",
      "Renames",
      "Tokens",
      "Imports & moves",
      "Theme",
      "Compatibility",
      "Config"
    ]) {
      expect(text).toMatch(new RegExp(`✔ ${step}`));
    }
    expect(text).toMatch(/Renamed\s+toggle → switch/);
    expect(text).toMatch(/Removed\s+modal/);
    expect(text).toContain("src/components/tailgrids/badge.tsx");
    expect(text).toContain("Project tokens left unchanged");
    expect(text).toMatch(/brand-500\s+0 uses/);
    expect(text).toContain("Next steps");
    expect(text).toContain("tailgrids-migrate-report.md");
    expect(text).not.toContain("@@");
    expect(text).not.toContain("+++");
  });

  it("--verbose prints the diff", async () => {
    const cwd = tempProject();
    const { text } = await run(cwd, { flags: { yes: true, verbose: true }, isTTY: false });
    expect(text).toContain("+++ b/src/app/page.tsx");
  });

  it("writes a report with plan, answers, changes, items, project tokens, agent prompt and diff", async () => {
    const cwd = tempProject();
    await run(cwd, { flags: { yes: true, compat: false }, isTTY: false });

    const report = fs.readFileSync(path.join(cwd, "tailgrids-migrate-report.md"), "utf8");
    expect(report).toMatch(/^# Tailgrids migration report/);
    expect(report).toContain("## Plan");
    expect(report).toContain("## Answers");
    expect(report).toContain("- Replace theme: yes");
    expect(report).toContain("- Compatibility stylesheet: no");
    expect(report).toContain("## Changed files");
    expect(report).toContain("- styles/main.css");
    expect(report).toContain("## Moved files");
    expect(report).toContain(
      "- src/components/tailgrids/core/button.tsx → src/components/tailgrids/button.tsx"
    );
    expect(report).toContain("## Backups");
    expect(report).toContain("- styles/main.css.bak");
    expect(report).toContain("## Renamed components");
    expect(report).toContain("## Unresolved");
    expect(report).toMatch(/src\/components\/tailgrids\/badge\.tsx:1/);
    expect(report).toContain("## Project tokens");
    expect(report).toContain("| brand-500 | 0 |");
    expect(report).toContain("## Agent hand-off");
    expect(report).toContain("## Diff");
    expect(report).toContain("```diff");
    expect(report).toContain("+++ b/src/app/page.tsx");
  });

  it("--dry-run shows the plan and answers and writes nothing, without asking", async () => {
    const cwd = tempProject();
    const before = snapshot(cwd);
    const prompter = scripted([]);

    const { code, text } = await run(cwd, { prompter, flags: { dryRun: true }, isTTY: false });

    expect(code).toBe(0);
    expect(prompter.asked).toEqual([]);
    expect(snapshot(cwd)).toEqual(before);
    expect(text).toMatch(/Replace theme\s+yes/);
    expect(text).toMatch(/Compatibility\s+yes/);
    expect(text).toContain("Dry run");
  });

  it("runs the hand-off hooks: questions before the final confirm, after-summary last", async () => {
    const cwd = tempProject();
    const order: string[] = [];
    const prompter = scripted([...ALL_YES, [/^Hand off/, true]], (message) =>
      order.push(message.split(" ")[0]!)
    );

    await run(cwd, {
      prompter,
      hooks: {
        async ask(context) {
          expect(context.plan.hasFollowUp).toBe(true);
          expect(context.answers).toEqual({ css: true, compat: true });
          const yes = await context.confirm({
            message: "Hand off to an agent?",
            flag: "--agent",
            default: true
          });
          order.push(`asked:${yes}`);
        },
        async afterSummary(context) {
          expect(context.reportPath).toBe(path.join(cwd, "tailgrids-migrate-report.md"));
          expect(context.result.plan.components.pristine).toHaveLength(1);
          order.push("after");
        }
      }
    });

    expect(order).toEqual(["Migrate", "Replace", "Add", "Hand", "asked:true", "Apply", "after"]);
  });

  describe("fix / decide labels", () => {
    async function labelled(cwd: string, flags: MigrateFlags) {
      let result: MigrateResult | undefined;
      const { text } = await run(cwd, {
        flags,
        isTTY: false,
        hooks: {
          async afterSummary(context) {
            result = context.result;
          }
        }
      });
      return { text, result };
    }

    it("gives every report item exactly one label as data: unresolved are fix, review are decide", async () => {
      const { result } = await labelled(tempProject(), { yes: true });
      const { unresolved, review } = result!.report;

      expect(unresolved.length).toBeGreaterThan(0);
      for (const item of unresolved) expect(item.label).toBe("fix");
      for (const item of review) expect(item.label).toBe("decide");
      // a customised copy and a removed component are must-change items
      const messages = unresolved.map((i) => `${i.file} ${i.message}`).join("\n");
      expect(messages).toMatch(/badge\.tsx[^\n]*customized copy/);
      expect(messages).toMatch(/modal\.tsx[^\n]*removed in v3\.1/);
      // project tokens are decisions too
      expect(result!.plan.projectTokens.length).toBeGreaterThan(0);
      for (const token of result!.plan.projectTokens) expect(token.label).toBe("decide");
    });

    it("the dry run prints the fix and decide counts, matching the report", async () => {
      const cwd = tempProject();
      const dry = await labelled(cwd, { dryRun: true, yes: true });
      const real = await labelled(tempProject(), { yes: true });
      const { unresolved, review } = real.result!.report;
      const decide = review.length + real.result!.plan.projectTokens.length;

      expect(dry.text).toContain(`${unresolved.length} fix · ${decide} decide`);
      expect(real.text).toContain(`${unresolved.length} fix · ${decide} decide`);
    });

    it("lists the label on every item and in the report file", async () => {
      const cwd = tempProject();
      const { text } = await labelled(cwd, { yes: true, verbose: true });
      expect(text).toMatch(/fix\s+customized copy of badge/);
      const report = fs.readFileSync(path.join(cwd, "tailgrids-migrate-report.md"), "utf8");
      expect(report).toMatch(/- \*\*fix\*\* `src\/components\/tailgrids\/badge\.tsx:1`/);
      expect(report).toMatch(/^- Items: \d+ fix · \d+ decide$/m);
    });

    it("a dry run after the items are fixed shows 0 fix", async () => {
      const cwd = tempProject();
      for (const name of ["badge.tsx", "modal.tsx", "toggle.tsx"]) {
        fs.rmSync(path.join(cwd, "src/components/tailgrids/core", name));
      }
      const { text, result } = await labelled(cwd, { dryRun: true, yes: true });
      expect(result).toBeUndefined(); // hooks never run on a dry run
      expect(text).toContain("0 fix · 1 decide");
    });
  });

  it("names the failing step and exits non-zero", async () => {
    const cwd = tempProject();
    const previous = process.env.TAILGRIDS_REGISTRY_V3_1;
    process.env.TAILGRIDS_REGISTRY_V3_1 = path.join(cwd, "missing-registry");
    try {
      const { code, text } = await run(cwd, { flags: { yes: true }, isTTY: false });
      expect(code).toBe(1);
      expect(text).toMatch(/✖ Scanning project/);
      expect(text).toContain("Could not download");
    } finally {
      process.env.TAILGRIDS_REGISTRY_V3_1 = previous;
    }
  });
});

describe("agent hand-off in the runner", () => {
  it("says the agent is starting when one is chosen, and keeps the fallback line otherwise", async () => {
    const chosen = await run(tempProject(), {
      flags: { yes: true },
      isTTY: false,
      hooks: { ask: async () => ({ agent: "claude" }) }
    });
    expect(chosen.text).toMatch(/Starting claude to finish it/);
    expect(chosen.text).not.toContain("Or let your coding agent finish it");

    const none = await run(tempProject(), { flags: { yes: true }, isTTY: false });
    expect(none.text).toContain("Or let your coding agent finish it");
  });

  it("never calls the agent hooks on a dry run", async () => {
    const calls: string[] = [];
    await run(tempProject(), {
      flags: { dryRun: true },
      isTTY: false,
      hooks: {
        ask: async () => void calls.push("ask"),
        afterSummary: async () => void calls.push("after")
      }
    });
    expect(calls).toEqual([]);
  });
});

describe("already migrated projects", () => {
  it.each([{ yes: true }, { yes: true, dryRun: true }])(
    "is a no-op that says so, with %o",
    async (flags) => {
      const cwd = tempProject();
      const first = await run(cwd, { flags: { yes: true }, isTTY: false });
      expect(first.code).toBe(0);
      const before = snapshot(cwd);

      const { code, text } = await run(cwd, { flags, isTTY: false });

      expect(code).toBe(0);
      expect(text).toContain("Already on v3.1");
      expect(snapshot(cwd)).toEqual(before);
    }
  );

  it("still runs when v3.1 is configured but a core/ folder is left", async () => {
    const cwd = tempProject();
    fs.writeFileSync(path.join(cwd, "tailgrids.config.json"), JSON.stringify({ registryVersion: "3.1" }));
    const { text } = await run(cwd, { flags: { yes: true, dryRun: true }, isTTY: false });
    expect(text).not.toContain("Already on v3.1");
  });
});

describe("the compatibility stylesheet needs the theme", () => {
  it("does not default compat to yes or write it when the theme is declined", async () => {
    const cwd = tempProject();
    const { code } = await run(cwd, { flags: { yes: true, css: false }, isTTY: false });
    expect(code).toBe(0);
    expect(fs.existsSync(path.join(cwd, "styles/tailgrids-v3.0-compat.css"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, "styles/main.css"), "utf8")).not.toContain("compat");
  });

  it("does not ask about compat when the theme question is answered No", async () => {
    const cwd = tempProject();
    const prompter = scripted([[START, true], [CSS, false], [FINAL, true]]);
    const { code } = await run(cwd, { prompter });
    expect(code).toBe(0);
    expect(prompter.asked.map((q) => q.message)).not.toContainEqual(expect.stringMatching(COMPAT));
    expect(fs.existsSync(path.join(cwd, "styles/tailgrids-v3.0-compat.css"))).toBe(false);
  });

  it.each([{}, { dryRun: true }])("--compat with --no-css fails early and writes nothing (%o)", async (extra) => {
    const cwd = tempProject();
    const before = snapshot(cwd);
    const { code, text } = await run(cwd, {
      flags: { yes: true, css: false, compat: true, ...extra },
      isTTY: false
    });
    expect(code).toBe(1);
    expect(text).toContain("--compat needs the v3.1 theme");
    expect(snapshot(cwd)).toEqual(before);
  });

  it("a dry run with --no-css reports compat as no", async () => {
    const { text } = await run(tempProject(), { flags: { dryRun: true, css: false }, isTTY: false });
    expect(text).toMatch(/Compatibility\s+no/);
  });
});
