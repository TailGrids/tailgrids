import fs from "node:fs";
import path from "node:path";
import {
  getCompatStylesheetPath,
  getProjectInfo,
  getThemeTemplatePath
} from "../actions/init/helpers.ts";
import { readProjectConfig } from "../utils/project-config.ts";
import { relativeFile, toPosix } from "./discover.ts";
import { getThemeTokenNames } from "./mapping.ts";

/** File names written next to the main stylesheet. */
export const THEME_STYLESHEET = "tailgrids.css";
export const COMPAT_STYLESHEET = "tailgrids-v3.0-compat.css";

export interface CssAnswers {
  /** Replace the v3.0 Tailgrids theme with the v3.1 Theme stylesheet. */
  css: boolean;
  /** Add the Compatibility stylesheet. */
  compat: boolean;
}

/** What the CSS steps did (or would do, in a dry run). Paths are relative and sorted. */
export interface CssOutcome {
  /** The main stylesheet, from config `mainCssFile` or `init`'s detection. */
  mainStylesheet: string | null;
  /** Why the CSS steps were skipped, or `null` when they ran. */
  skipped: string | null;
  /** Existing stylesheets that were changed (Tailgrids declarations removed, imports added). */
  changedFiles: string[];
  /** `.bak` copies written before a change. */
  backups: string[];
  /** Theme / Compatibility stylesheets written. */
  written: string[];
  /** Stylesheets left with no rules. Reported, never deleted. */
  emptied: string[];
}

export interface CssPlan {
  outcome: CssOutcome;
  /** absolute path -> original content of a file before it changes */
  originals: Map<string, string>;
  /** absolute path -> new content */
  writes: Map<string, string>;
  /** absolute `.bak` path -> content */
  backups: Map<string, string>;
}

export interface PlanCssOptions {
  cwd: string;
  answers: CssAnswers;
  /** Current content of a project file (sees earlier, unwritten migrate edits). */
  read?: (file: string) => string;
}

export async function findMainStylesheet(cwd: string): Promise<string | null> {
  const config = await readProjectConfig(cwd);
  const configured = config.mainCssFile;
  if (typeof configured === "string" && configured.trim() !== "") {
    const absolute = path.resolve(cwd, configured);
    if (fs.existsSync(absolute)) return absolute;
  }
  const { cssPath } = await getProjectInfo(cwd);
  return cssPath ? path.resolve(cwd, cssPath) : null;
}

/**
 * Plans theme replacement and the Compatibility stylesheet. Pure apart from
 * reading files; `applyCssPlan` writes.
 */
export async function planCss(options: PlanCssOptions): Promise<CssPlan> {
  const cwd = path.resolve(options.cwd);
  const read = options.read ?? ((file: string) => fs.readFileSync(file, "utf8"));
  const { answers } = options;
  const main = await findMainStylesheet(cwd);
  const outcome: CssOutcome = {
    mainStylesheet: main ? relativeFile(cwd, main) : null,
    skipped: null,
    changedFiles: [],
    backups: [],
    written: [],
    emptied: []
  };
  const plan: CssPlan = {
    outcome,
    originals: new Map(),
    writes: new Map(),
    backups: new Map()
  };

  if (!answers.css && !answers.compat) {
    outcome.skipped = "theme replacement and compatibility stylesheet not requested";
    return plan;
  }
  if (!main) {
    outcome.skipped =
      "no main stylesheet found; set `mainCssFile` in tailgrids.config.json to apply the theme";
    return plan;
  }

  const current = new Map<string, string>();
  const get = (file: string) => {
    if (!current.has(file)) current.set(file, read(file));
    return current.get(file)!;
  };
  const directory = path.dirname(main);
  const themeFile = path.join(directory, THEME_STYLESHEET);
  const compatFile = path.join(directory, COMPAT_STYLESHEET);
  const generated = new Set([themeFile, compatFile]);
  const mainText = get(main);
  const importsTailwind = findImport(mainText, (spec) => spec === "tailwindcss") !== undefined;
  const emptied = new Set<string>();

  if (answers.css) {
    const names = getThemeTokenNames();
    const sheets = [main];
    for (const node of parseCss(mainText)) {
      const specifier = importSpecifier(node);
      if (!specifier || /^[a-z]+:|^\/\//i.test(specifier)) continue;
      const target = path.resolve(directory, specifier);
      if (generated.has(target) || sheets.includes(target)) continue;
      if (fs.existsSync(target) && fs.statSync(target).isFile()) sheets.push(target);
    }

    for (const sheet of sheets) {
      const before = get(sheet);
      const after = removeDeclarations(before, names);
      if (after === before) continue;
      current.set(sheet, after);
      if (!parseCss(after).some((node) => node.kind !== "comment")) {
        emptied.add(sheet);
      }
    }

    current.set(main, addImportAfter(get(main), THEME_STYLESHEET, ["tailwindcss"]));
    let theme = fs.readFileSync(getThemeTemplatePath(), "utf8");
    if (importsTailwind) {
      theme = theme.replace(/^@import\s+["']tailwindcss["'];[ \t]*\r?\n/m, "");
    }
    planFile(plan, cwd, themeFile, theme);
  }

  if (answers.compat) {
    current.set(
      main,
      addImportAfter(get(main), COMPAT_STYLESHEET, [`./${THEME_STYLESHEET}`, "tailwindcss"])
    );
    planFile(plan, cwd, compatFile, fs.readFileSync(getCompatStylesheetPath(), "utf8"));
  }

  for (const [file, content] of current) {
    if (content === read(file)) continue;
    // Backups and the diff start from the file on disk, not from earlier
    // unwritten migrate edits (`read`), which this write includes.
    const original = fs.readFileSync(file, "utf8");
    plan.originals.set(file, original);
    plan.writes.set(file, content);
    outcome.changedFiles.push(relativeFile(cwd, file));
  }
  for (const [file, original] of plan.originals) {
    const backup = backupPath(file);
    plan.backups.set(backup, original);
    outcome.backups.push(relativeFile(cwd, backup));
  }
  outcome.emptied = [...emptied].map((file) => relativeFile(cwd, file));
  outcome.changedFiles.sort();
  outcome.backups.sort();
  outcome.written.sort();
  outcome.emptied.sort();
  return plan;
}

/** Writes backups first, then the changed and new stylesheets. */
export function applyCssPlan(plan: CssPlan): void {
  for (const [file, content] of plan.backups) fs.writeFileSync(file, content);
  for (const [file, content] of plan.writes) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
}

/** A generated stylesheet: written when missing, replaced (with a backup) when different. */
function planFile(plan: CssPlan, cwd: string, file: string, content: string): void {
  if (fs.existsSync(file)) {
    const existing = fs.readFileSync(file, "utf8");
    if (existing === content) return;
    plan.originals.set(file, existing);
  }
  plan.writes.set(file, content);
  plan.outcome.written.push(relativeFile(cwd, file));
}

function backupPath(file: string): string {
  let candidate = `${file}.bak`;
  for (let index = 1; fs.existsSync(candidate); index++) {
    candidate = `${file}.${index}.bak`;
  }
  return candidate;
}

// ---------------------------------------------------------------------------
// A small CSS scanner: enough structure (comments, statements, declarations,
// nested blocks) to remove declarations by name and keep everything else
// byte-for-byte.

export interface CssNode {
  kind: "comment" | "decl" | "statement" | "block";
  start: number;
  end: number;
  /** decl: property name */
  prop?: string;
  /** statement / block: text before `;` / `{` */
  prelude?: string;
  /** block: index after `{` and index of `}` */
  bodyStart?: number;
  bodyEnd?: number;
  children?: CssNode[];
}

export function parseCss(css: string): CssNode[] {
  return parseList(css, 0, false).nodes;
}

function parseList(
  css: string,
  from: number,
  nested: boolean
): { nodes: CssNode[]; pos: number } {
  const nodes: CssNode[] = [];
  let pos = from;
  const length = css.length;

  while (pos < length) {
    while (pos < length && /\s/.test(css[pos]!)) pos++;
    if (pos >= length) break;

    if (css.startsWith("/*", pos)) {
      const close = css.indexOf("*/", pos + 2);
      const end = close < 0 ? length : close + 2;
      nodes.push({ kind: "comment", start: pos, end });
      pos = end;
      continue;
    }

    if (css[pos] === "}") {
      if (nested) return { nodes, pos };
      pos++;
      continue;
    }

    const start = pos;
    let depth = 0;
    while (pos < length) {
      const char = css[pos]!;
      if (char === '"' || char === "'") {
        pos++;
        while (pos < length && css[pos] !== char) {
          if (css[pos] === "\\") pos++;
          pos++;
        }
      } else if (css.startsWith("/*", pos)) {
        const close = css.indexOf("*/", pos + 2);
        pos = close < 0 ? length : close + 1;
      } else if (char === "(" || char === "[") depth++;
      else if (char === ")" || char === "]") depth--;
      else if (depth <= 0 && (char === ";" || char === "{" || char === "}")) break;
      pos++;
    }

    const stop = Math.min(pos, length);
    const prelude = css.slice(start, stop).trim();
    const terminator = css[pos];

    if (terminator === "{") {
      const inner = parseList(css, pos + 1, true);
      const bodyEnd = inner.pos;
      const end = Math.min(bodyEnd + 1, length);
      nodes.push({
        kind: "block",
        start,
        end,
        prelude,
        bodyStart: pos + 1,
        bodyEnd,
        children: inner.nodes
      });
      pos = end;
      continue;
    }

    let end: number;
    if (terminator === ";") {
      end = pos + 1;
      pos++;
    } else {
      // `}` or end of input: the item ends at its last non-space character.
      end = start + css.slice(start, stop).trimEnd().length;
    }

    const declaration = prelude.match(/^(--[\w-]+|-?[A-Za-z][\w-]*)\s*:/);
    if (declaration && !prelude.startsWith("@")) {
      nodes.push({ kind: "decl", start, end, prop: declaration[1]! });
    } else {
      nodes.push({ kind: "statement", start, end, prelude });
    }
  }

  return { nodes, pos };
}

/** Removes every declaration whose property is in `names`; see README. */
export function removeDeclarations(css: string, names: Set<string>): string {
  const nodes = parseCss(css);
  const removed = new Set<CssNode>();
  const modified = new Set<CssNode>();
  const rootChanged = mark(nodes, names, removed, modified, false);
  if (!rootChanged && modified.size === 0) return css;

  const body = render(css, nodes, 0, css.length, removed, modified);
  if (!rootChanged) return body;

  const tidy = collapseBlankLines(body).replace(/^(?:[ \t]*\r?\n)+/, "");
  return tidy.trim() === "" ? "" : `${tidy.trimEnd()}\n`;
}

/** Marks removals in `nodes`; returns whether any direct child was removed. */
function mark(
  nodes: CssNode[],
  names: Set<string>,
  removed: Set<CssNode>,
  modified: Set<CssNode>,
  insideBlock: boolean
): boolean {
  let changed = false;

  for (const node of nodes) {
    if (node.kind === "decl" && names.has(node.prop!)) {
      removed.add(node);
      changed = true;
    } else if (node.kind === "block") {
      const children = node.children ?? [];
      if (!mark(children, names, removed, modified, true)) continue;
      modified.add(node);
      const rules = children.filter((child) => child.kind !== "comment");
      if (rules.length > 0 && rules.every((child) => removed.has(child))) {
        removed.add(node);
        changed = true;
      }
    }
  }

  // Inside a block, a comment heading a run of removed items goes with them.
  if (changed && insideBlock) {
    let nextCommentRemoved = false;
    for (let index = nodes.length - 1; index >= 0; index--) {
      const node = nodes[index]!;
      if (node.kind !== "comment") continue;
      const section: CssNode[] = [];
      for (let next = index + 1; next < nodes.length; next++) {
        if (nodes[next]!.kind === "comment") break;
        section.push(nodes[next]!);
      }
      const remove: boolean =
        section.length > 0
          ? section.every((item) => removed.has(item))
          : nextCommentRemoved;
      if (remove) removed.add(node);
      nextCommentRemoved = remove;
    }
  }

  return changed;
}

function render(
  css: string,
  nodes: CssNode[],
  from: number,
  to: number,
  removed: Set<CssNode>,
  modified: Set<CssNode>
): string {
  let out = "";
  let cursor = from;

  for (const node of nodes) {
    if (removed.has(node)) {
      const [start, end] = lineSpan(css, node, from, to);
      out += css.slice(cursor, Math.max(start, cursor));
      cursor = Math.max(end, cursor);
    } else if (node.kind === "block" && modified.has(node)) {
      out += css.slice(cursor, node.bodyStart);
      out += tidyBody(
        render(css, node.children ?? [], node.bodyStart!, node.bodyEnd!, removed, modified)
      );
      cursor = node.bodyEnd!;
    }
  }

  return out + css.slice(cursor, to);
}

/** A removed node's span, widened to whole lines when it sits alone on them. */
function lineSpan(css: string, node: CssNode, from: number, to: number): [number, number] {
  const lineStart = Math.max(css.lastIndexOf("\n", node.start - 1) + 1, from);
  const newline = css.indexOf("\n", node.end);
  const lineEnd = newline < 0 || newline >= to ? to : newline;
  const alone =
    css.slice(lineStart, node.start).trim() === "" &&
    css.slice(node.end, lineEnd).trim() === "";
  if (alone) return [lineStart, lineEnd === to ? to : lineEnd + 1];

  let end = node.end;
  while (end < to && (css[end] === " " || css[end] === "\t")) end++;
  return [node.start, end];
}

function collapseBlankLines(text: string): string {
  return text.replace(/\n(?:[ \t]*\r?\n){2,}/g, "\n\n");
}

/** Body of a block that lost declarations: no leading, trailing or doubled blank lines. */
function tidyBody(body: string): string {
  return collapseBlankLines(body)
    .replace(/^([ \t]*\r?\n)(?:[ \t]*\r?\n)+/, "$1")
    .replace(/\n(?:[ \t]*\r?\n)+([ \t]*)$/, "\n$1");
}

function importSpecifier(node: CssNode): string | undefined {
  if (node.kind !== "statement" || !node.prelude) return undefined;
  const match = node.prelude.match(/^@import\s+(?:url\(\s*)?(["'])(.*?)\1/i);
  return match?.[2];
}

function findImport(
  css: string,
  test: (specifier: string) => boolean
): CssNode | undefined {
  return parseCss(css).find((node) => {
    const specifier = importSpecifier(node);
    return specifier !== undefined && test(specifier);
  });
}

/**
 * Adds `@import "./<file>";` on the line after the first import among
 * `anchors` (in order of preference), or at the top. No-op when present.
 */
function addImportAfter(css: string, file: string, anchors: string[]): string {
  const normalised = (specifier: string) => toPosix(path.posix.normalize(specifier));
  if (findImport(css, (specifier) => normalised(specifier) === file)) return css;

  const statement = `@import "./${file}";`;
  for (const anchor of anchors) {
    const node = findImport(css, (specifier) =>
      anchor.startsWith(".") ? normalised(specifier) === normalised(anchor) : specifier === anchor
    );
    if (node) return `${css.slice(0, node.end)}\n${statement}${css.slice(node.end)}`;
  }
  return `${statement}\n${css}`;
}
