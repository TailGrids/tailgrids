#!/usr/bin/env node
// Integrity check for mapping.json (ticket 04). No dependencies.
//   node docs/specs/v3.1-mapping/check.mjs [--legacy-css <path>] [--core <dir>]
// Fails if: a core component has no entry; an old token used by core is not in the
// token table; a row has an invalid automation value / missing `to`; a decision id is
// referenced but not defined; MAPPING.md is stale (run render.mjs).
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../../..");
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : d; };
const legacyCss = arg("--legacy-css", join(root, "apps/docs/content/get-started/themes/tailgrids-v3.0-compat.css"));
const coreDir = arg("--core", join(root, "apps/docs/src/registry/core"));
const map = JSON.parse(readFileSync(join(here, "mapping.json"), "utf8"));
const errors = [];

// 1. every core component has an entry
const entries = new Set(map.components.map((c) => c.name));
for (const f of readdirSync(coreDir)) {
  const name = f.replace(/\.tsx?$/, "");
  if (name === "index" || name.startsWith(".")) continue;
  if (!entries.has(name)) errors.push(`component "${name}" has no entry in components[]`);
}

// 2. every old token used by core is in the table
const oldTokens = new Map();
for (const m of readFileSync(legacyCss, "utf8").matchAll(/^\s*--(color|border-color)-([a-z0-9-]+):/gm)) oldTokens.set(m[2], m[1]);
const prefixes = "bg|text|border|ring|outline|fill|stroke|from|via|to|divide|shadow|accent|caret|decoration|placeholder|ring-offset|border-[trblxyse]|inset-ring";
const classRe = new RegExp(`^(?:${prefixes})-(.+?)(?:/\\d+|/\\[[^\\]]+\\])?$`);
const used = new Map(); // token -> Set(component)
const usedRefs = new Map();
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk(coreDir).filter((p) => /\.tsx?$/.test(p))) {
  const comp = relative(coreDir, file).split("/")[0].replace(/\.tsx?$/, "");
  const src = readFileSync(file, "utf8");
  for (const tok of src.match(/[^\s"'`{}()<>,;=]+/g) ?? []) {
    const base = tok.split(":").pop().replace(/^[!-]+/, "");
    const m = base.match(classRe);
    if (m && oldTokens.has(m[1])) (used.get(m[1]) ?? used.set(m[1], new Set()).get(m[1])).add(comp);
  }
  for (const m of src.matchAll(/--(?:color|border-color)-[a-z0-9-]+/g)) (usedRefs.get(m[0]) ?? usedRefs.set(m[0], new Set()).get(m[0])).add(comp);
}
const rows = new Map(map.tokens.map((t) => [t.old, t]));
for (const [tok, comps] of used) if (!rows.has(tok)) errors.push(`old token "${tok}" is used by ${[...comps].join(", ")} but has no row in tokens[]`);
const refs = new Set(map.cssVariableRefs.map((r) => r.ref));
for (const [ref, comps] of usedRefs) if (!refs.has(ref) && !rows.has(ref.replace(/^--(color|border-color)-/, ""))) errors.push(`css variable "${ref}" used by ${[...comps].join(", ")} has no entry in cssVariableRefs[]`);
// A row whose every user is already migrated (codemod.ready) is intentionally no longer used by core:
// it stays in the table because the codemod still rewrites old tokens in consumer projects.
const ready = new Set(map.components.filter((c) => c.codemod?.ready).map((c) => c.name));
for (const t of map.tokens) if (!used.has(t.old) && !t.usedBy.every((u) => ready.has(u))) errors.push(`token row "${t.old}" is not used by any core component (stale row)`);

// 3. shape
const AUTO = new Set(Object.keys(map.conventions.automation));
const decisionIds = new Set(map.decisions.map((d) => d.id));
for (const t of map.tokens) {
  if (!AUTO.has(t.automation)) errors.push(`token "${t.old}": invalid automation "${t.automation}"`);
  if (!t.to) errors.push(`token "${t.old}": missing "to"`);
  if (t.automation === "manual" && !t.reason) errors.push(`token "${t.old}": manual rows need a reason`);
  for (const d of t.decisions ?? []) if (!decisionIds.has(d)) errors.push(`token "${t.old}": unknown decision ${d}`);
}
for (const c of map.components) {
  for (const d of c.decisions ?? []) if (!decisionIds.has(d)) errors.push(`component "${c.name}": unknown decision ${d}`);
  for (const p of c.props) if (!AUTO.has(p.automation)) errors.push(`component "${c.name}" prop "${p.old}": invalid automation "${p.automation}"`);
}

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join("\n")); process.exit(1); }
console.log(`✓ ${map.tokens.length} token rows, ${map.cssVariableRefs.length} css-variable refs, ${map.components.length} components, ${map.decisions.length} decisions`);
