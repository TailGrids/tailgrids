import fs from "node:fs";
import path from "node:path";
import chalk from "chalk";
import ora from "ora";
import { GUIDE_URL } from "./docs.ts";
import { loadWave1Copies } from "./wave1.ts";
import { HANDOFF_AGENT_FILE, HANDOFF_DIR, HANDOFF_PROMPT } from "./handoff-paths.ts";
import { needsHandoff, writeHandoff } from "./handoff.ts";
import { countLabels, isAlreadyMigrated, migrate, type CssAnswers, type Item, type MigratePlan, type MigrateResult, type ReportItem } from "./index.ts";
import { getRemovedHint } from "./mapping.ts";
import { COMPAT_STYLESHEET, THEME_STYLESHEET } from "./theme.ts";

/**
 * The `migrate` command runner: orders the questions, renders steps and the
 * summary and writes the report. `migrate(options)` does the work; this layer
 * only talks to the developer. Prompts, output and TTY are injected so tests
 * drive it with scripted answers.
 */

export const REPORT_FILE = "tailgrids-migrate-report.md";

/** Thrown by a prompter when the developer cancels (Ctrl-C). */
export class PromptCancelled extends Error {
  constructor() {
    super("cancelled");
    this.name = "PromptCancelled";
  }
}

/** A question asked without a terminal and without an answer. */
export class MissingAnswer extends Error {
  constructor(readonly question: string, readonly flag: string) {
    super(`"${question}" needs an answer, but stdin is not a terminal. Pass ${flag}.`);
    this.name = "MissingAnswer";
  }
}

/** Flags that contradict each other. */
export class InvalidFlags extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidFlags";
  }
}

export interface Choice<T> {
  name: string;
  value: T;
}

export interface Prompter {
  confirm(question: { message: string; default?: boolean }): Promise<boolean>;
  select<T>(question: { message: string; choices: Choice<T>[]; default?: T }): Promise<T>;
}

export interface MigrateFlags {
  yes?: boolean;
  css?: boolean;
  compat?: boolean;
  verbose?: boolean;
  dryRun?: boolean;
  /** agent name, or `false` for `--no-agent` */
  agent?: string | boolean;
}

export interface Output {
  write(chunk: string): unknown;
}

/** A question that follows the runner's rules: flag value, then `--yes` default, then the prompter (TTY only). */
export interface Question<T> {
  message: string;
  /** flag named when the answer is missing without a terminal, e.g. `--css/--no-css` */
  flag: string;
  /** the answer given by a flag, if any */
  value?: T | undefined;
  /** recommended answer; used by `--yes` and preselected in the prompt */
  default: T;
}

export interface QuestionContext {
  cwd: string;
  plan: MigratePlan;
  answers: CssAnswers;
  flags: MigrateFlags;
  confirm(question: Question<boolean>): Promise<boolean>;
  select<T>(question: Question<T> & { choices: Choice<T>[] }): Promise<T>;
}

export interface AfterSummaryContext {
  cwd: string;
  result: MigrateResult;
  answers: CssAnswers;
  /** absolute path of the written report */
  reportPath: string;
  out: Output;
  isTTY: boolean;
}

/** Extension points for the agent hand-off. */
export interface MigrateRunnerHooks {
  /** Extra questions, asked after the theme questions and before the final confirm. Nothing is written yet; cancelling here is a clean exit. */
  ask?(context: QuestionContext): Promise<void | { agent: string | null }>;
  /** Runs last on a non-dry run, after the summary and report. Its outcome does not change the exit code. */
  afterSummary?(context: AfterSummaryContext): Promise<void>;
}

export interface RunMigrateOptions {
  cwd: string;
  flags: MigrateFlags;
  prompter: Prompter;
  out: Output;
  /** stdin is a terminal: questions may be asked */
  isTTY: boolean;
  /** animate steps with spinners (the real terminal); otherwise each step prints one line when done */
  spinner?: boolean;
  hooks?: MigrateRunnerHooks | undefined;
}

const LABEL = 17;
const MAX_ITEMS = 12;
const MAX_FILES = 8;
const WIDTH = 78;
const MAX_TOKENS = 8;

const ok = chalk.green("✔");
const fail = chalk.red("✖");
const skip = chalk.dim("–");

function line(out: Output, text = ""): void {
  out.write(`${text}\n`);
}

function row(label: string, value: string): string {
  return `  ${chalk.bold(label.padEnd(LABEL))}${value}`;
}

function plural(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

const yesNo = (value: boolean) => (value ? "yes" : "no");

function componentName(file: string): string {
  return path.basename(file).replace(/\.[^.]+$/, "");
}

/** Joins names with ", ", wrapping under the value column. */
function wrap(names: string[]): string {
  const lines: string[] = [];
  let current = "";
  for (const name of names) {
    const next = current ? `${current}, ${name}` : name;
    if (current && LABEL + 2 + next.length > WIDTH) {
      lines.push(`${current},`);
      current = name;
    } else current = next;
  }
  lines.push(current);
  return lines.join(`\n${" ".repeat(LABEL + 2)}`);
}

/**
 * Runs a step with a spinner on a real terminal. Prints `✔ done` (or nothing
 * when `done` is null) on success and `✖ label` on failure.
 */
async function step<T>(
  out: Output,
  spinner: boolean,
  label: string,
  done: string | null,
  run: () => Promise<T>
): Promise<T> {
  const indicator = spinner
    ? ora({ text: label, stream: out as NodeJS.WritableStream, isEnabled: true }).start()
    : null;
  try {
    const value = await run();
    if (indicator && done === null) indicator.stop();
    else if (indicator) indicator.stopAndPersist({ symbol: ok, text: done! });
    else if (done !== null) line(out, `${ok} ${done}`);
    return value;
  } catch (error) {
    if (indicator) indicator.stopAndPersist({ symbol: fail, text: label });
    else line(out, `${fail} ${label}`);
    throw error;
  }
}

function detailText(label: string, detail: string): string {
  if (!detail) return "";
  return `${" ".repeat(Math.max(1, LABEL - label.length))}${chalk.dim(detail)}`;
}

function printStep(out: Output, done: boolean, label: string, detail: string): void {
  line(out, `${done ? ok : skip} ${label}${detailText(label, detail)}`);
}

function renderPlan(out: Output, plan: MigratePlan): void {
  const { pristine, customised, renamed, removed } = plan.components;
  const found = pristine.length + customised.length + renamed.length + removed.length;
  line(out);
  line(out, chalk.bold("Plan"));
  line(
    out,
    row(
      "Components",
      found === 0
        ? chalk.dim("no Tailgrids v3.0 components found")
        : `${found} found ${chalk.dim(
            `· ${pristine.length} pristine · ${customised.length} customised · ${renamed.length} renamed · ${removed.length} removed`
          )}`
    )
  );
  line(
    out,
    row(
      "Stylesheet",
      plan.mainStylesheet
        ? chalk.cyan(plan.mainStylesheet)
        : chalk.yellow("none found — theme steps skipped")
    )
  );
  line(out, row("Project tokens", `${plan.projectTokens.length} ${chalk.dim("(left unchanged)")}`));
  line(out);
}

function renderSteps(out: Output, result: MigrateResult, answers: CssAnswers): void {
  const { plan, report, css } = result;
  const { pristine, customised, renamed } = plan.components;

  const components = [
    pristine.length > 0 ? `${pristine.length} replaced with v3.1` : "",
    customised.length > 0 ? `${customised.length} customised kept` : ""
  ]
    .filter(Boolean)
    .join(" · ");
  printStep(out, true, "Components", components || "nothing to replace");

  printStep(
    out,
    true,
    "Renames",
    renamed.length > 0
      ? renamed.map((r) => `${r.component} → ${componentName(r.to)}`).join(", ")
      : "none"
  );

  const structural = new Set([
    ...report.replaced,
    ...report.renamed.map((r) => r.to),
    ...css.changedFiles,
    ...css.written
  ]);
  const rewritten = result.changedFiles.filter((file) => !structural.has(file)).length;
  printStep(out, true, "Tokens", `${plural(rewritten, "file")} updated`);

  printStep(
    out,
    true,
    "Imports & moves",
    result.moved.length > 0
      ? `${plural(result.moved.length, "file")} moved out of core/`
      : "nothing to move"
  );

  const theme = css.written.find((file) => path.basename(file) === THEME_STYLESHEET);
  if (!answers.css) printStep(out, false, "Theme", "skipped (not requested)");
  else if (css.skipped) printStep(out, false, "Theme", `skipped: ${css.skipped}`);
  else
    printStep(
      out,
      true,
      "Theme",
      [
        theme ? `wrote ${theme}` : `${THEME_STYLESHEET} already present`,
        css.backups.length === 1
          ? `backup ${css.backups[0]}`
          : css.backups.length > 1
            ? `${css.backups.length} stylesheets backed up (.bak)`
            : ""
      ]
        .filter(Boolean)
        .join(" · ")
    );

  const compat = css.written.find((file) => path.basename(file) === COMPAT_STYLESHEET);
  if (!answers.compat) printStep(out, false, "Compatibility", "skipped (not requested)");
  else if (css.skipped) printStep(out, false, "Compatibility", `skipped: ${css.skipped}`);
  else printStep(out, true, "Compatibility", compat ? `wrote ${compat}` : `${COMPAT_STYLESHEET} already present`);

  printStep(out, true, "Config", "registryVersion → 3.1");
}

type Tagged = Item & { kind: "unresolved" | "review" };

/** The one place label totals are formatted; project tokens count as `decide` (see `countLabels`). */
function labelCounts(result: MigrateResult): string {
  const { fix, decide } = countLabels(result);
  return `${fix} fix · ${decide} decide`;
}

function renderSummary(
  out: Output,
  result: MigrateResult,
  answers: CssAnswers,
  options: { verbose: boolean; dryRun: boolean; agent?: string | null }
): void {
  const { plan, report, css } = result;
  const { pristine, customised, renamed, removed } = plan.components;
  const finalPath = (file: string) => result.moved.find((m) => m.from === file)?.to ?? file;

  line(out);
  line(out, chalk.bold("Summary"));
  if (pristine.length > 0) {
    line(out, row("Replaced", wrap(pristine.map((c) => c.component))));
  }
  for (const r of renamed) {
    line(
      out,
      row(
        "Renamed",
        `${r.component} → ${componentName(r.to)}  ${chalk.dim(
          r.pristine
            ? `now ${r.to}`
            : `${path.basename(r.to)} installed; your ${path.basename(finalPath(r.file))} kept`
        )}`
      )
    );
  }
  if (customised.length > 0) {
    line(
      out,
      row(
        "Customised",
        `${customised.length} kept with your edits ${chalk.dim("— merge v3.1 changes by hand")}`
      )
    );
    line(out, `${" ".repeat(LABEL + 2)}${chalk.dim(wrap(customised.map((c) => c.component)))}`);
  }
  for (const c of removed) {
    line(out, row("Removed", `${c.component}  ${chalk.dim(`${getRemovedHint(c.component)} by hand`)}`));
  }
  if (pristine.length + renamed.length + customised.length + removed.length === 0) {
    line(out, row("Components", chalk.dim("none found")));
  }
  for (const file of css.emptied) {
    line(out, row("Stylesheet", `${file} ${chalk.dim("has no rules left (kept)")}`));
  }

  const items: Tagged[] = [
    ...report.unresolved.map((item) => ({ ...item, kind: "unresolved" as const })),
    ...report.review.map((item) => ({ ...item, kind: "review" as const }))
  ];
  if (items.length > 0) {
    const byFile = new Map<string, Tagged[]>();
    for (const item of items) {
      const list = byFile.get(item.file) ?? [];
      list.push(item);
      byFile.set(item.file, list);
    }
    const files = [...byFile].sort(([a], [b]) => a.localeCompare(b));
    line(out);
    line(
      out,
      `${chalk.bold("Needs attention")}  ${chalk.dim(
        `${labelCounts(result)} · ${plural(byFile.size, "file")}`
      )}`
    );
    if (options.verbose || items.length <= MAX_ITEMS) {
      const width = String(Math.max(...items.map((i) => i.line))).length;
      for (const [file, list] of files) {
        line(out, `  ${chalk.cyan(file)}`);
        for (const item of list.sort((a, b) => a.line - b.line)) {
          const tag = item.kind === "review" ? chalk.yellow("decide") : chalk.red("fix   ");
          line(out, `    ${chalk.dim(String(item.line).padStart(width))}  ${tag}  ${item.message}`);
        }
      }
    } else {
      // Too many to list: the files with the most items, counts only.
      const counted = files
        .map(([file, list]) => ({
          file,
          fix: list.filter((i) => i.kind === "unresolved").length,
          review: list.filter((i) => i.kind === "review").length
        }))
        .sort((a, b) => b.fix + b.review - (a.fix + a.review) || a.file.localeCompare(b.file));
      const top = counted.slice(0, MAX_FILES);
      const fixWidth = Math.max(...top.map((c) => String(c.fix).length));
      const reviewWidth = Math.max(...top.map((c) => String(c.review).length));
      for (const c of top) {
        const fix = c.fix > 0 ? chalk.red(`${String(c.fix).padStart(fixWidth)} fix`) : " ".repeat(fixWidth + 4);
        const review =
          c.review > 0 ? chalk.yellow(`${String(c.review).padStart(reviewWidth)} decide`) : " ".repeat(reviewWidth + 7);
        line(out, `  ${fix}  ${review}  ${chalk.cyan(c.file)}`);
      }
      if (counted.length > top.length) {
        line(out, chalk.dim(`  … ${plural(counted.length - top.length, "more file")}`));
      }
      line(
        out,
        chalk.dim(
          options.dryRun
            ? "  --verbose lists every item"
            : `  Every item, with its line and message, is in ${REPORT_FILE} (--verbose prints them)`
        )
      );
    }
  }

  line(out);
  line(out, row("Labels", labelCounts(result)));

  if (plan.projectTokens.length > 0) {
    line(out);
    line(
      out,
      `${chalk.bold("Project tokens left unchanged")}  ${chalk.dim(
        `${plan.projectTokens.length} defined by this project, not Tailgrids`
      )}`
    );
    const tokens = options.verbose ? plan.projectTokens : plan.projectTokens.slice(0, MAX_TOKENS);
    const nameWidth = Math.max(...tokens.map((t) => t.name.length));
    const usesWidth = Math.max(...tokens.map((t) => String(t.uses).length));
    for (let i = 0; i < tokens.length; i += 2) {
      const cells = tokens
        .slice(i, i + 2)
        .map(
          (t) =>
            `${t.name.padEnd(nameWidth)}  ${chalk.dim(`${String(t.uses).padStart(usesWidth)} uses`)}`
        );
      line(out, `  ${cells.join("    ")}`);
    }
    if (tokens.length < plan.projectTokens.length) {
      line(
        out,
        chalk.dim(
          `  … ${plan.projectTokens.length - tokens.length} more${options.dryRun ? "" : ` in ${REPORT_FILE}`}`
        )
      );
    }
  }

  const steps: string[] = [];
  const counts = countLabels(result);
  if (counts.fix + counts.decide > 0) {
    steps.push(
      `Resolve ${counts.fix} fix and ${counts.decide} decide items ${chalk.dim(`(listed in ${REPORT_FILE})`)}`
    );
  }
  if (!answers.css || css.skipped) {
    steps.push(`Apply the v3.1 theme by hand ${chalk.dim(GUIDE_URL)}`);
  }
  if (answers.compat && !css.skipped) {
    steps.push(
      `${COMPAT_STYLESHEET} is temporary: remove its @import once nothing uses v3.0 tokens`
    );
  }
  if (options.agent) {
    steps.push(`Starting ${options.agent} to finish it ${chalk.dim(`(it follows ${HANDOFF_AGENT_FILE})`)}`);
  } else if (plan.hasFollowUp) {
    steps.push(`Or let your coding agent finish it: ${chalk.cyan(HANDOFF_PROMPT)}`);
  }
  if (plan.hasFollowUp && !options.dryRun) {
    steps.push(
      `${chalk.cyan(`${HANDOFF_DIR}/`)} holds the agent hand-off ${chalk.dim("(delete it when you are done, like the .bak files)")}`
    );
  }
  if (steps.length > 0 && !options.dryRun) {
    line(out);
    line(out, chalk.bold("Next steps"));
    steps.forEach((text, i) => line(out, `  ${i + 1}. ${text}`));
  }
}

export function renderReport(result: MigrateResult, answers: CssAnswers): string {
  const { plan, report, css } = result;
  const L: string[] = [];
  const list = (title: string, entries: string[]) => {
    L.push(`## ${title}`, "");
    if (entries.length === 0) L.push("_None._");
    else for (const entry of entries) L.push(`- ${entry}`);
    L.push("");
  };
  const items = (entries: ReportItem[]) =>
    entries.map((item) => `**${item.label}** \`${item.file}:${item.line}\` ${item.message}`);
  const group = (entries: { component: string; file: string }[]) =>
    entries.map((c) => c.component).join(", ") || "none";

  L.push("# Tailgrids migration report", "");
  L.push("Generated by `tailgrids migrate` (v3.0 → v3.1).", "");
  L.push("## Plan", "");
  L.push(`- Pristine (replaced with v3.1): ${group(plan.components.pristine)}`);
  L.push(`- Customised (kept, token-rewritten): ${group(plan.components.customised)}`);
  L.push(
    `- Renamed: ${
      plan.components.renamed.map((r) => `${r.component} → ${componentName(r.to)}`).join(", ") || "none"
    }`
  );
  L.push(`- Removed (report only): ${group(plan.components.removed)}`);
  L.push(`- Main stylesheet: ${plan.mainStylesheet ?? "none found"}`);
  L.push(`- Project tokens: ${plan.projectTokens.length}`);
  L.push(`- Items: ${labelCounts(result)}`, "");
  L.push("## Answers", "");
  L.push(`- Replace theme: ${yesNo(answers.css)}`);
  L.push(`- Compatibility stylesheet: ${yesNo(answers.compat)}`);
  if (css.skipped && (answers.css || answers.compat)) L.push(`- Theme steps skipped: ${css.skipped}`);
  L.push("");
  list("Changed files", result.changedFiles);
  list("Moved files", result.moved.map((m) => `${m.from} → ${m.to}`));
  list("Backups", css.backups);
  list("Replaced with v3.1 source", report.replaced);
  list("Renamed components", report.renamed.map((r) => `${r.from} → ${r.to}`));
  if (css.emptied.length > 0) list("Stylesheets left without rules (kept)", css.emptied);
  list(`Unresolved (${report.unresolved.length})`, items(report.unresolved));
  list(`Needs visual review (${report.review.length})`, items(report.review));
  L.push("## Project tokens", "");
  if (plan.projectTokens.length === 0) L.push("_None._");
  else {
    L.push(
      "Defined by this project, not by Tailgrids. Left unchanged; map them onto v3.1 tokens if you want. Each counts as a `decide` item in the totals.",
      "",
      "| Token | Uses |",
      "|---|---|"
    );
    for (const token of plan.projectTokens) L.push(`| ${token.name} | ${token.uses} |`);
  }
  L.push("");
  if (needsHandoff(result)) {
    L.push("## Agent hand-off", "", `Give your coding agent [${HANDOFF_AGENT_FILE}](${HANDOFF_AGENT_FILE}).`, "");
  }
  L.push("## Diff", "", "```diff", result.diff.trimEnd(), "```", "");
  return L.join("\n");
}

/**
 * The theme and compatibility answers, shared by the dry run and the real run.
 * `ask` answers a question (the flag, then the default, then the prompt). The
 * Compatibility stylesheet imports on top of the v3.1 theme, so it is only
 * asked, and only defaults to yes, when the theme is replaced.
 */
async function resolveAnswers(
  plan: MigratePlan,
  flags: MigrateFlags,
  ask: (question: Question<boolean>) => Promise<boolean>
): Promise<CssAnswers> {
  if (plan.mainStylesheet === null) return { css: false, compat: false };
  const css = await ask({
    message: `Replace the Tailgrids theme in ${plan.mainStylesheet} with the v3.1 Theme stylesheet?`,
    flag: "--css/--no-css",
    value: flags.css,
    default: true
  });
  if (!css) return { css, compat: false };
  const compat = await ask({
    message: `Add the Compatibility stylesheet (${COMPAT_STYLESHEET}) so unmigrated code keeps rendering?`,
    flag: "--compat/--no-compat",
    value: flags.compat,
    default: plan.recommendCompat
  });
  return { css, compat };
}

function isCancel(error: unknown): boolean {
  return (
    error instanceof PromptCancelled ||
    (error instanceof Error &&
      (error.name === "ExitPromptError" || error.message.includes("User force closed")))
  );
}

/** Runs `tailgrids migrate`. Returns the exit code. */
export async function runMigrate(options: RunMigrateOptions): Promise<number> {
  const { cwd, flags, prompter, out, isTTY, hooks } = options;
  const spinner = options.spinner === true;
  const dryRun = flags.dryRun === true;
  const verbose = flags.verbose === true;

  const ask = async <T>(
    question: Question<T>,
    prompt: (q: Question<T>) => Promise<T>
  ): Promise<T> => {
    if (question.value !== undefined) return question.value;
    if (flags.yes) return question.default;
    if (!isTTY) throw new MissingAnswer(question.message, question.flag);
    return prompt(question);
  };
  const confirm = (question: Question<boolean>) =>
    ask(question, (q) => prompter.confirm({ message: q.message, default: q.default }));
  const select = <T>(question: Question<T> & { choices: Choice<T>[] }) =>
    ask(question, (q) =>
      prompter.select({ message: q.message, choices: question.choices, default: q.default })
    );

  line(out);
  line(out, `${chalk.bold.cyan("Tailgrids migrate")} ${chalk.dim("v3.0 → v3.1")}${dryRun ? chalk.yellow("  (dry run)") : ""}`);
  line(out);

  try {
    if (flags.compat === true && flags.css === false) {
      throw new InvalidFlags(
        "--compat needs the v3.1 theme: the Compatibility stylesheet is imported after it. Drop --no-css, or drop --compat."
      );
    }
    if (await isAlreadyMigrated(cwd)) {
      line(out, `${ok} Already on v3.1: nothing to migrate.`);
      line(out);
      return 0;
    }

    if (dryRun) {
      const scan = await step(out, spinner, "Scanning project", "Scanned project", () =>
        migrate({ cwd, dryRun: true })
      );
      const plan = scan.plan;
      renderPlan(out, plan);
      const answers = await resolveAnswers(plan, flags, async (q) => q.value ?? q.default);
      const result =
        answers.css || answers.compat ? await migrate({ cwd, dryRun: true, answers }) : scan;
      line(out, chalk.bold("Answers"));
      line(out, row("Replace theme", yesNo(answers.css)));
      line(out, row("Compatibility", yesNo(answers.compat)));
      if (verbose) {
        line(out);
        out.write(result.diff);
      }
      renderSummary(out, result, answers, { verbose, dryRun: true });
      line(out);
      line(
        out,
        chalk.yellow(
          `Dry run: nothing was written. ${plural(result.changedFiles.length, "file")} would change.`
        )
      );
      return 0;
    }

    const start = await confirm({
      message: "Migrate this project from v3.0 to v3.1?",
      flag: "--yes",
      default: true
    });
    if (!start) return cancelled(out);

    const scan = await step(out, spinner, "Scanning project", "Scanned project", () =>
      migrate({ cwd, dryRun: true })
    );
    const plan = scan.plan;
    renderPlan(out, plan);

    const answers = await resolveAnswers(plan, flags, confirm);

    const asked = await hooks?.ask?.({ cwd, plan, answers: { ...answers }, flags, confirm, select });

    const go = await confirm({
      message: "Apply these changes?",
      flag: "--yes",
      default: true
    });
    if (!go) return cancelled(out);

    const result = await step(out, spinner, "Applying changes", null, () => migrate({ cwd, answers }));
    renderSteps(out, result, answers);

    const reportPath = path.join(cwd, REPORT_FILE);
    fs.writeFileSync(reportPath, renderReport(result, answers));
    writeHandoff(cwd, {
      result,
      answers,
      reportFile: REPORT_FILE,
      wave1: needsHandoff(result) ? await loadWave1Copies(result) : []
    });

    if (verbose) {
      line(out);
      out.write(result.diff);
    }
    renderSummary(out, result, answers, { verbose, dryRun: false, agent: asked?.agent ?? null });
    line(out);
    line(out, `${ok} ${chalk.green("Done.")} ${chalk.dim(`Full report: ${REPORT_FILE}`)}`);
    line(out);

    if (hooks?.afterSummary) {
      try {
        await hooks.afterSummary({ cwd, result, answers, reportPath, out, isTTY });
      } catch (error) {
        if (!isCancel(error)) {
          line(out, chalk.yellow(error instanceof Error ? error.message : String(error)));
        }
      }
    }
    return 0;
  } catch (error) {
    if (isCancel(error)) return cancelled(out);
    if (error instanceof MissingAnswer || error instanceof InvalidFlags) {
      line(out, `${fail} ${chalk.red(error.message)}`);
      return 1;
    }
    line(out);
    line(out, chalk.red(error instanceof Error ? error.message : String(error)));
    return 1;
  }
}

function cancelled(out: Output): number {
  line(out);
  line(out, chalk.dim("Migration cancelled. Nothing was changed."));
  return 0;
}
