#!/usr/bin/env node
// Renders mapping.json -> MAPPING.md (the reviewable document). Do not edit MAPPING.md by hand.
//   node docs/specs/v3.1-mapping/render.mjs          # write
//   node docs/specs/v3.1-mapping/render.mjs --check  # fail if MAPPING.md is stale
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const map = JSON.parse(readFileSync(join(here, "mapping.json"), "utf8"));
const esc = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const code = (s) => (s ? "`" + String(s).replace(/`/g, "") + "`" : "");
const AUTO = { auto: "auto", "auto-review": "auto + review", manual: "manual" };
const L = [];
const count = (k) => map.tokens.filter((t) => t.automation === k).length;

L.push("# Mapping table — v3 → v3.1 (ticket 04)", "");
L.push("> **Generated from [`mapping.json`](./mapping.json) by [`render.mjs`](./render.mjs). Do not edit by hand.**  ");
L.push(`> Status: **${map.status}** · Spec: [\`v3.1-token-refactor.md\`](../v3.1-token-refactor.md) · Vocabulary: [\`GLOSSARY.md\`](../../../GLOSSARY.md)  `);
L.push(`> Reference: shadcn React Aria base — ${map.reference}`, "");
L.push("`mapping.json` is the single source for the codemod rules, the agent prompt, the migration guide and the codemod fixtures (tickets 05, 06–13, 14). This file is the human review copy.", "");
L.push("## Summary", "");
L.push(`- **${map.tokens.length}** old tokens used by core components → ${count("auto")} auto, ${count("auto-review")} auto + review, ${count("manual")} manual; plus ${map.cssVariableRefs.length} CSS-variable references and ${map.nonColorThemeDeps.length} non-colour theme dependencies.`);
const withAria = map.components.filter((c) => c.shadcn && c.shadcnHasReactAria).length;
L.push(`- **${map.components.length}** core components → ${withAria} with a shadcn React Aria counterpart, ${map.components.length - withAria} Tailgrids-only (no aria counterpart).`);
L.push(`- **${map.decisions.length}** decisions flagged for the maintainer (section 1).`, "");
L.push("### How to read", "");
for (const [k, v] of Object.entries(map.conventions.placeholders)) L.push(`- ${code(k)}: ${v}`);
L.push(`- Variants: ${map.conventions.variantHandling}`, `- Opacity: ${map.conventions.opacity}`);
for (const [k, v] of Object.entries(map.conventions.automation)) L.push(`- **${AUTO[k]}**: ${v}`);
L.push(`- Context overrides: ${map.conventions.contextOverrides}`, "");

L.push("## 1. Decisions for the maintainer", "");
L.push("Each decision lists options, the original recommendation, and the maintainer's answer, which the table encodes.", "");
L.push("| ID | Decision | Recommendation | Affects |", "|---|---|---|---|");
for (const d of map.decisions) L.push(`| ${d.id} | ${esc(d.title)} | ${esc(d.recommendation)} | ${esc(d.affects.join(", "))} |`);
L.push("");
for (const d of map.decisions) {
  L.push(`### ${d.id} — ${d.title}`, "", `**Context.** ${d.context}`, "");
  d.options.forEach((o) => L.push(`- ${o}`));
  L.push("", `**Recommendation.** ${d.recommendation}`, d.answer ? `\n**Answer (maintainer).** ${d.answer}` : "", d.confirmed ? `\n**Confirmed against Figma.** ${d.confirmed}` : "", d.mapping && d.mapping !== "n/a" ? `\n**Encoded as.** ${d.mapping}` : "", "");
}

L.push("## 2. Components", "");
L.push("| Component | shadcn React Aria counterpart | Engine change | Automation | Decisions | Ticket |", "|---|---|---|---|---|---|");
for (const c of map.components) {
  const sc = c.shadcn ? `${code(c.shadcn)}${c.shadcnHasReactAria ? "" : " (no aria)"}` : "none";
  L.push(`| [${c.name}](#c-${c.name}) | ${sc} | ${esc(c.engine ?? "—")} | ${c.automation} | ${c.decisions.join(", ") || "—"} | ${c.ticket ?? "—"} |`);
}
L.push("");
for (const c of map.components) {
  L.push(`<a id="c-${c.name}"></a>`, `### ${c.name}`, "");
  L.push(`File: ${code(c.file)} · shadcn aria: ${c.shadcn ? code(c.shadcn) + (c.shadcnHasReactAria ? "" : " (none in aria base)") : "**none** (Tailgrids-only)"} · Ticket ${c.ticket ?? "—"} · Automation: ${c.automation}${c.decisions.length ? " · Decisions: " + c.decisions.join(", ") : ""}`, "");
  if (c.engine) L.push(`**Engine:** ${c.engine}`, "");
  if (c.parts.length) {
    L.push("| Old part | New part | Note |", "|---|---|---|");
    for (const p of c.parts) L.push(`| ${esc(p.old)} | ${esc(p.new)} | ${esc(p.note)} |`);
    L.push("");
  }
  if (c.props.length) {
    L.push("| Old prop | New prop | Values (old → new) | Auto | Note |", "|---|---|---|---|---|");
    for (const p of c.props) {
      const v = Object.entries(p.values ?? {}).map(([a, b]) => `${a} → ${b}`).join("; ");
      L.push(`| ${esc(p.old)} | ${esc(p.new)} | ${esc(v)} | ${AUTO[p.automation] ?? p.automation} | ${esc(p.note)} |`);
    }
    L.push("");
  }
  if (c.removedProps.length) L.push("**Removed:** " + c.removedProps.map((r) => `${code(r.prop)} (${r.reason})`).join("; "), "");
  if (c.notes) L.push(`**Notes.** ${c.notes}`, "");
}

L.push("## 3. Token mapping", "");
L.push("Every old token referenced by a core component (`apps/docs/src/registry/core`). `{p}` = utility prefix, `{v}` = variant chain (see How to read). Old values are the v3 light/dark values, for traceability only; final new values are fixed by ticket 02.", "");
L.push("| Old token | Old light / dark | New (default) | Per-prefix / per-component overrides | Auto | Used by | Reason |", "|---|---|---|---|---|---|---|");
for (const t of map.tokens) {
  const ov = [
    ...Object.entries(t.byPrefix ?? {}).map(([p, v]) => `${p}: ${code(v)}`),
    ...Object.entries(t.contextOverrides ?? {}).map(([c, o]) => `${c}: ${Object.entries(o).map(([p, v]) => `${p === "*" ? "" : p + " "}${code(v)}`).join(", ")}`),
  ].join("<br>");
  const dec = t.decisions.length ? ` (${t.decisions.join(", ")})` : "";
  L.push(`| ${code(t.old)} | ${esc(t.oldValues.light)} / ${esc(t.oldValues.dark)} | ${code(t.to)} | ${esc(ov)} | ${AUTO[t.automation]} | ${esc(t.usedBy.join(", "))} | ${esc(t.reason)}${dec} |`);
}
L.push("");
L.push("### CSS-variable references", "", "| Reference | New | Auto | Used by | Reason |", "|---|---|---|---|---|");
for (const r of map.cssVariableRefs) L.push(`| ${code(r.ref)} | ${code(r.to)} | ${AUTO[r.automation]} | ${esc(r.usedBy.join(", "))} | ${esc(r.reason)} |`);
L.push("", "### Non-colour theme dependencies and hard-coded values", "", "| Item | New | Auto | Used by | Reason |", "|---|---|---|---|---|");
for (const r of map.nonColorThemeDeps) L.push(`| ${esc(r.item)} | ${esc(r.to)} | ${AUTO[r.automation]} | ${esc(r.usedBy.join(", "))} | ${esc(r.reason)} |`);
L.push("");

const out = L.join("\n").replace(/\n{3,}/g, "\n\n");
const target = join(here, "MAPPING.md");
if (process.argv.includes("--check")) {
  if (!existsSync(target) || readFileSync(target, "utf8") !== out) { console.error("✗ MAPPING.md is stale: run render.mjs"); process.exit(1); }
  console.log("✓ MAPPING.md up to date");
} else { writeFileSync(target, out); console.log(`wrote ${target} (${out.split("\n").length} lines)`); }
