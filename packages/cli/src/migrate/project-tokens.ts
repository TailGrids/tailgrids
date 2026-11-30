import fs from "node:fs";
import path from "node:path";
import { getThemeTemplatePath } from "../actions/init/helpers.ts";
import { getThemeTokenNames } from "./mapping.ts";
import { parseCss, type CssNode } from "./theme.ts";
import { COLOR_PREFIXES } from "./tokens.ts";

/** A custom property the project defined itself (neither v3.0 nor v3.1 Tailgrids). */
export interface ProjectToken {
  /** name without `--` and without a `--color-` namespace: `text-primary` */
  name: string;
  /** class uses (`text-text-primary`, `@apply …`) plus `var()` references */
  uses: number;
  /** a project token is left as it is unless the developer decides otherwise */
  label: "decide";
}

/**
 * `@theme` namespaces whose variables generate utilities: namespace →
 * utility prefixes (`--shadow-card` → `shadow-card`).
 */
const NAMESPACE_UTILITIES: Record<string, string[]> = {
  color: COLOR_PREFIXES,
  shadow: ["shadow"],
  "inset-shadow": ["inset-shadow"],
  "drop-shadow": ["drop-shadow"],
  font: ["font"],
  text: ["text"],
  animate: ["animate"],
  radius: [
    "rounded",
    ...["t", "r", "b", "l", "s", "e", "tl", "tr", "br", "bl", "ss", "se", "es", "ee"].map(
      (side) => `rounded-${side}`
    )
  ]
};

/** Every custom property the v3.0 or the v3.1 Tailgrids theme declares, in both forms. */
function tailgridsNames(): Set<string> {
  const names = getThemeTokenNames();
  const theme = fs.readFileSync(getThemeTemplatePath(), "utf8");
  for (const match of theme.matchAll(/(--[\w-]+)\s*:/g)) {
    const name = match[1]!;
    names.add(name);
    if (name.startsWith("--color-")) names.add(`--${name.slice("--color-".length)}`);
  }
  return names;
}

function tokenKey(property: string): string {
  const bare = property.slice(2);
  return bare.startsWith("color-") ? bare.slice("color-".length) : bare;
}

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

interface Declared {
  /** declared property names (`--text-primary`, `--color-text-primary`) */
  properties: Set<string>;
  /** utility classes the `@theme` declarations generate */
  classes: Set<string>;
}

interface DeclarationSpan {
  start: number;
  end: number;
  key: string;
}

function walk(
  nodes: CssNode[],
  inTheme: boolean,
  visit: (node: CssNode, inTheme: boolean) => void
): void {
  for (const node of nodes) {
    visit(node, inTheme);
    if (node.children) {
      walk(node.children, inTheme || /^@theme\b/.test(node.prelude ?? ""), visit);
    }
  }
}

/** Comments blanked to spaces, so offsets still match the parsed nodes. */
function withoutComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "));
}

/**
 * Project tokens: custom properties declared in the project's stylesheets that
 * are neither v3.0 nor v3.1 Tailgrids tokens, with their uses across `files`
 * (absolute path → original content; `.css` files are the stylesheets).
 */
export function findProjectTokens(
  files: Map<string, string>
): ProjectToken[] {
  const stylesheets = [...files].filter(([file]) => path.extname(file) === ".css");
  const declared = new Map<string, Declared>();
  const spans = new Map<string, DeclarationSpan[]>();
  let excluded: Set<string> | undefined;

  for (const [file, css] of stylesheets) {
    const fileSpans: DeclarationSpan[] = [];
    walk(parseCss(css), false, (node, inTheme) => {
      if (node.kind !== "decl" || !node.prop?.startsWith("--")) return;
      const property = node.prop;
      if (property.startsWith("--tw-")) return;
      excluded ??= tailgridsNames();
      if (excluded.has(property)) return;

      const key = tokenKey(property);
      fileSpans.push({ start: node.start, end: node.end, key });
      const entry = declared.get(key) ?? { properties: new Set(), classes: new Set() };
      entry.properties.add(property);
      if (inTheme) {
        for (const [namespace, prefixes] of Object.entries(NAMESPACE_UTILITIES)) {
          if (!property.startsWith(`--${namespace}-`)) continue;
          const value = property.slice(namespace.length + 3);
          for (const prefix of prefixes) entry.classes.add(`${prefix}-${value}`);
        }
      }
      declared.set(key, entry);
    });
    spans.set(file, fileSpans);
  }

  const tokens: ProjectToken[] = [];
  for (const [key, entry] of declared) {
    const classPattern =
      entry.classes.size === 0
        ? null
        : new RegExp(
            `(?<![\\w-])(?:${[...entry.classes].map(escape).join("|")})(?:/(?:\\d+|\\[[^\\]\\s]*\\]))?(?![\\w-])`,
            "g"
          );
    const varPattern = new RegExp(
      `var\\(\\s*(?:${[...entry.properties].map(escape).join("|")})(?![\\w-])`,
      "g"
    );

    let uses = 0;
    for (const [file, original] of files) {
      const isCss = path.extname(file) === ".css";
      const text = isCss ? withoutComments(original) : original;
      if (classPattern) uses += [...text.matchAll(classPattern)].length;
      for (const match of text.matchAll(varPattern)) {
        // `--color-x: var(--x)` maps a token onto itself: a definition, not a use.
        const own = (spans.get(file) ?? []).some(
          (span) => span.key === key && match.index >= span.start && match.index < span.end
        );
        if (!own) uses++;
      }
    }
    tokens.push({ name: key, uses, label: "decide" });
  }

  return tokens.sort((a, b) => b.uses - a.uses || a.name.localeCompare(b.name));
}
