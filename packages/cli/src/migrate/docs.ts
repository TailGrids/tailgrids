import { getMapping, getRemovedComponents, getRenamedComponents } from "./mapping.ts";
import type { ComponentRow } from "./mapping.ts";

/**
 * Generator for the agent prompt (`docs/specs/v3.1-mapping/mapping.json`).
 */

export const AGENT_PROMPT_URL =
  "https://tailgrids.com/docs/migrate/agent-prompt.md";
export const GUIDE_URL = "https://tailgrids.com/docs/get-started/migration-guide";

const cell = (value: unknown): string =>
  String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");

type Esc = (value: unknown) => string;

function tokenTable(esc: Esc): string[] {
  const lines = [
    "| Old token | Replacement | Context overrides | Automation | Notes |",
    "|---|---|---|---|---|"
  ];
  for (const t of getMapping().tokens) {
    const overrides = Object.entries(t.contextOverrides ?? {})
      .map(
        ([component, byPrefix]) =>
          `${component}: ${Object.values(byPrefix).map((v) => `\`${v}\``).join(", ")}`
      )
      .join("; ");
    const byPrefix = Object.entries(t.byPrefix ?? {})
      .map(([prefix, to]) => `${prefix}: \`${to}\``)
      .join("; ");
    const replacement =
      t.automation === "manual" ? "**manual**" : `\`${t.to}\``;
    lines.push(
      `| \`${t.old}\` | ${replacement}${byPrefix ? ` (by prefix — ${esc(byPrefix)})` : ""} | ${esc(overrides)} | ${esc(t.automation)} | ${esc(t.reason)} |`
    );
  }
  return lines;
}

function variableTable(esc: Esc): string[] {
  const m = getMapping();
  const lines = [
    "| CSS variable reference | Replacement | Automation | Notes |",
    "|---|---|---|---|"
  ];
  for (const r of m.cssVariableRefs) {
    lines.push(
      `| \`${r.ref}\` | \`${r.to}\` | ${esc(r.automation)} | ${esc(r.reason)} |`
    );
  }
  lines.push("", "| Other theme dependency | Replacement | Automation | Notes |", "|---|---|---|---|");
  for (const r of m.nonColorThemeDeps) {
    lines.push(
      `| \`${r.item}\` | ${esc(r.to)} | ${esc(r.automation)} | ${esc(r.reason)} |`
    );
  }
  return lines;
}

function componentSection(c: ComponentRow, esc: Esc, heading: string): string[] {
  const lines = [`${heading} \`${c.name}\``, ""];
  const status = c.codemod?.removed
    ? "removed in v3.1"
    : c.codemod?.renamed
      ? `renamed \`${c.codemod.renamed.component}\` in v3.1 (codemod: ${c.automation})`
      : c.codemod?.ready
      ? `codemod: ${c.automation}`
      : "not codemod-ready — re-add with `--overwrite`";
  lines.push(`Automation: ${esc(status)}.${c.notes ? ` ${esc(c.notes)}` : ""}`, "");
  if (c.parts?.length) {
    lines.push("| Old part | New part | Note |", "|---|---|---|");
    for (const p of c.parts) {
      lines.push(`| \`${p.old}\` | ${esc(p.new)} | ${esc(p.note)} |`);
    }
    lines.push("");
  }
  if (c.props?.length) {
    lines.push("| Old prop | New prop | Value mapping | Automation | Note |", "|---|---|---|---|---|");
    for (const p of c.props) {
      const values = Object.entries(p.values ?? {})
        .map(([from, to]) => `${from} → ${to}`)
        .join("; ");
      lines.push(
        `| \`${p.old}\` | ${esc(p.new)} | ${esc(values)} | ${p.automation === "manual" ? "**manual**" : esc(p.automation)} | ${esc(p.note)} |`
      );
    }
    lines.push("");
  }
  if (c.removedProps?.length) {
    lines.push(
      `Removed props: ${c.removedProps.map((r) => `\`${r.prop}\` (${esc(r.reason)})`).join("; ")}.`,
      ""
    );
  }
  return lines;
}

function caveats(esc: Esc, heading: string): string[] {
  const lines: string[] = [];
  for (const c of getMapping().migrationCaveats) {
    lines.push(`${heading} ${c.title}`, "");
    lines.push(
      `How \`migrate\` reports it: ${esc(c.report)}.${
        c.components.length
          ? ` Components: ${c.components.map((n) => `\`${n}\``).join(", ")}.`
          : ""
      }`,
      ""
    );
    lines.push(esc(c.text), "");
  }
  return lines;
}

function decisions(esc: Esc): string[] {
  const lines = ["| ID | Decision | Answer |", "|---|---|---|"];
  for (const d of getMapping().decisions) {
    lines.push(`| ${d.id} | ${esc(d.title)} | ${esc(d.answer)} |`);
  }
  return lines;
}

const joinNames = (names: string[]): string =>
  names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;

/** "the Core component Toggle is now Switch (note)." from the mapping's renamed components. */
function renamedSentence(prefix: string, note: string): string {
  const renamed = getRenamedComponents();
  const parts = renamed.map((r) => `${r.from} is now ${r.to}`);
  return `${prefix}${joinNames(parts)} (${note}).`;
}

/** "Modal and Overlay no longer exist. <tail>" from the mapping's removed components; `{replace}` is the replacement list. */
export function removedSentence(tail: string): string {
  const removed = getRemovedComponents();
  const replacements = [...new Set(removed.flatMap((r) => (r.replaceWith ? [r.replaceWith] : [])))];
  return `${joinNames(removed.map((r) => r.name))} no longer exist${removed.length === 1 ? "s" : ""}${tail.replace("{replace}", joinNames(replacements))}`;
}

/**
 * Rules shared by the public agent prompt and the generated `AGENT.md`
 * (handoff.ts), so the two cannot drift.
 */
export const RULE_TOKENS =
  "Never invent tokens. Only the semantic tokens in the mapping exist: `background`, `foreground` (body text), `title` (headings and other strong text), `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `success`, `warning`, `info` (each with a `-foreground` pair), `border`, `input`, `ring`. Everything else comes from the Tailwind default palette.";
export const RULE_FOREGROUND =
  "`-foreground` always means text/icon on a **solid fill** of that color. Text on a tinted surface uses the main color (`text-destructive` on `bg-destructive/10`).";
export const RULE_ARIA =
  "Keep React Aria behavior props (`onPress`, `isDisabled`, `isInvalid`, `isRequired`, `isReadOnly`); the DOM-style `onClick`/`disabled`/`invalid`/`required`/`readOnly` equivalents are removed.";

export function renderAgentPrompt(): string {
  const m = getMapping();
  const c = m.conventions;
  const L: string[] = [];
  const e = cell;

  L.push(
    "<!-- Generated from docs/specs/v3.1-mapping/mapping.json by packages/cli/scripts/build-migration-docs.ts. Do not edit by hand. -->",
    "",
    "# Tailgrids v3 → v3.1 migration: agent prompt",
    "",
    "You are migrating a project that uses Tailgrids Core components (copied into the project's source) from v3 to v3.1. v3.1 replaces the ~320 component-specific color tokens with ~31 shadcn-style semantic tokens (light values under `:root`, dark values under `.dark`) and reworks every component to the shadcn React Aria structure and API. This prompt is self-contained: the full mapping is below.",
    "",
    "## Workflow",
    "",
    "1. Make sure the project is committed to git, then run `npx @tailgrids/cli@latest migrate --dry-run` and read the plan. Run `npx @tailgrids/cli@latest migrate` without `--dry-run` (the user normally already did). It handles the theme stylesheet (`tailgrids.css`) and the temporary compatibility stylesheet (`tailgrids-v3.0-compat.css`) itself, so do not add or edit them by hand, and writes `tailgrids-migrate-report.md` in the project root.",
    "2. Read `tailgrids-migrate-report.md`. Its sections are the work list; the rules and mapping you need are below.",
    "3. Resolve every entry under **Unresolved cases** in the report, file by file, using the tables below. Each line is `file:line  message`. Prefer the smallest edit; do not restyle anything the mapping does not mention.",
    "4. Visit every entry under **Needs visual review**: the codemod applied a derived value (not a 1:1 Figma token). Check the result against the surrounding design in both light and dark mode, adjust with the semantic token / tint listed in the table if needed, and leave it otherwise.",
    "5. **Project tokens left unchanged** lists custom properties the project defined itself. `migrate` never rewrites them. Only if the user asks, map them onto the v3.1 semantic tokens; otherwise leave them.",
    "6. Handle the caveats in the *Not rewritten by `migrate`* section even when the report does not list them: `migrate` cannot see all of them (e.g. default imports, raw `<button>` children, tabs layout).",
    `7. Renames and removals: ${renamedSentence("the Core component ", "`migrate` renames the file and call sites")} ${removedSentence(": move their usages to {replace} by hand.")}`,
    "8. Re-run `npx @tailgrids/cli@latest migrate --dry-run`: it must report no diff and no unresolved cases that you have not deliberately kept. Then run the project's type-check, lint and tests, and look at the pages in the browser in both modes. `.bak` files next to changed stylesheets are backups of the originals; leave them for the user to delete.",
    "",
    "## Rules",
    "",
    `- ${RULE_TOKENS}`,
    `- ${RULE_FOREGROUND}`,
    "- Headings use `text-title`; body text uses `text-foreground`. Components copied from the shadcn ecosystem use `text-foreground` for headings: change those to `text-title` where they are titles.",
    "- Dark mode is the `.dark` class, not a separate stylesheet. Do not add `dark:` variants that a semantic token already covers.",
    `- ${RULE_ARIA}`,
    "- Customized component copies: re-add the component with `npx @tailgrids/cli@latest add <name> --overwrite` and port the customization onto the new source instead of patching the old structure. Call sites of a customised copy are left at the v3.0 API on purpose: update them once the copy is ported.",
    "",
    "## How the token mapping works",
    ""
  );
  for (const [k, v] of Object.entries(c.placeholders)) L.push(`- \`${k}\`: ${v}`);
  L.push(`- Variants: ${c.variantHandling}`, `- Opacity: ${c.opacity}`);
  for (const [k, v] of Object.entries(c.automation)) L.push(`- \`${k}\`: ${v}`);
  L.push(`- Context overrides: ${c.contextOverrides}`, "");

  L.push(
    "## Token mapping (old class → new class)",
    "",
    "The class is `{prefix}-{old}` (e.g. `bg-button-primary-background`); apply the replacement with the same prefix and variant chain. `manual` rows have no mechanical replacement: read the reason and decide from context.",
    "",
    ...tokenTable(e),
    "",
    "## CSS variable references and other theme dependencies",
    "",
    ...variableTable(e),
    "",
    "## Component API mapping",
    "",
    "Parts and props per component. Rows marked **manual** are never rewritten by the codemod: resolve them yourself.",
    ""
  );
  for (const comp of m.components) L.push(...componentSection(comp, e, "###"));

  L.push("## Not rewritten by `migrate`", "", ...caveats(e, "###"));
  L.push("## Maintainer decisions", "", ...decisions(e), "");

  return `${L.join("\n").trimEnd()}\n`;
}
