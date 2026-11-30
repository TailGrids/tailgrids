import path from "node:path";
import { getThemeTokenNames, type CssVariableRef, type TokenRow } from "./mapping.ts";
import { COMPAT_STYLESHEET, THEME_STYLESHEET } from "./theme.ts";
import { rowApplies, TokenRewriter, type TokenIssue } from "./tokens.ts";

/** Stylesheets `migrate` writes or ships itself; never token-rewritten. */
const EXCLUDED_STYLESHEETS = new Set([THEME_STYLESHEET, COMPAT_STYLESHEET]);

export function isExcludedStylesheet(file: string): boolean {
  return EXCLUDED_STYLESHEETS.has(path.basename(file));
}

export interface CssRewriteContext {
  rows: TokenRow[];
  cssVariableRefs: CssVariableRef[];
  readyComponents: Set<string>;
  /** File name without extension (used for context overrides). */
  basename: string;
}

export interface CssRewriteResult {
  text: string;
  issues: TokenIssue[];
  reviews: TokenIssue[];
}

interface Edit {
  start: number;
  end: number;
  text: string;
}

type Range = [start: number, end: number];

type Resolution = { property: string; review: boolean } | { issue: string } | undefined;

/** v3.0 custom-property forms of a token: `--color-<old>`, `--border-color-<old>`, `--<old>`. */
const PROPERTY_FORMS = ["--color-", "--border-color-", "--"];

/** A single-colour `to` template (`{p}-primary`); anything else has no `var()` equivalent. */
const SINGLE_COLOR = /^\{p\}-([a-z][a-z0-9-]*)$/;

function lineAt(text: string, offset: number): number {
  let line = 1;
  for (let index = 0; index < offset; index += 1) {
    if (text.charCodeAt(index) === 10) line += 1;
  }
  return line;
}

function inRanges(ranges: Range[], offset: number): boolean {
  return ranges.some(([start, end]) => offset >= start && offset < end);
}

function tokenOf(property: string, rowByOld: Map<string, TokenRow>): TokenRow | undefined {
  for (const form of PROPERTY_FORMS) {
    if (!property.startsWith(form)) continue;
    const row = rowByOld.get(property.slice(form.length));
    if (row) return row;
  }
  return undefined;
}

/**
 * Rewrites Tailgrids v3.0 token references in a user stylesheet: class tokens
 * in `@apply`, `var(--<old>)` / `var(--color-<old>)` references and
 * `theme(colors.<old>)` / `theme(--color-<old>)`. Custom property
 * declarations of v3.0 Tailgrids tokens (`getThemeTokenNames()`, name and
 * value) and comments are left alone; removing those is the theme step's job.
 */
export function rewriteCssTokens(
  text: string,
  ctx: CssRewriteContext
): CssRewriteResult {
  const issues: TokenIssue[] = [];
  const reviews: TokenIssue[] = [];
  const edits: Edit[] = [];

  const applicable = new Map(
    ctx.rows
      .filter((row) =>
        rowApplies(row, { copyOf: new Set(), readyComponents: ctx.readyComponents })
      )
      .map((row) => [row.old, row])
  );
  const refs = new Map(
    ctx.cssVariableRefs
      .filter(
        (ref) =>
          ref.to !== `var(${ref.ref})` &&
          (ref.usedBy ?? []).every((name) => ctx.readyComponents.has(name))
      )
      .map((ref) => [ref.ref, ref])
  );

  const themeTokens = getThemeTokenNames();
  const skipped: Range[] = [];
  for (const match of text.matchAll(/\/\*[\s\S]*?\*\//g)) {
    skipped.push([match.index!, match.index! + match[0].length]);
  }
  for (const match of text.matchAll(/(--[A-Za-z0-9_-]+)\s*:[^;{}]*/g)) {
    if (themeTokens.has(match[1]!)) {
      skipped.push([match.index!, match.index! + match[0].length]);
    }
  }

  const rewriter = new TokenRewriter(ctx.rows, {
    rows: ctx.rows,
    readyComponents: ctx.readyComponents,
    copyOf: new Set(),
    basename: ctx.basename
  });

  for (const match of text.matchAll(/@apply\s+([^;{}]+)/g)) {
    if (inRanges(skipped, match.index!)) continue;
    const classes = match[1]!;
    const start = match.index! + match[0].length - classes.length;
    const line = lineAt(text, match.index!);
    const result = rewriter.rewrite(classes, line);
    issues.push(...result.issues);
    reviews.push(...result.reviews);
    if (result.text !== classes) {
      edits.push({ start, end: start + classes.length, text: result.text });
    }
  }

  /** Resolves one custom-property reference (`--color-primary-500`) to its v3.1 name. */
  const resolve = (property: string, original: string): Resolution => {
    const manualMessage = (reason?: string) =>
      reason || `\`${original}\` requires manual migration (see the mapping table).`;

    const row = tokenOf(property, applicable);
    const color = row && SINGLE_COLOR.exec(row.to)?.[1];
    const manual =
      row !== undefined &&
      (row.automation === "manual" || row.to === "MANUAL" || row.outsideCopy === "manual");

    if (row && color && !manual) {
      // `@theme` forms stay `@theme` (`--color-*`); the raw form maps to the raw v3.1 variable.
      const next = property === `--${row.old}` ? `--${color}` : `--color-${color}`;
      return { property: next, review: row.automation === "auto-review" };
    }

    const ref = refs.get(property);
    if (ref) {
      const target = /^var\((--[A-Za-z0-9_-]+)\)$/.exec(ref.to)?.[1];
      if (ref.automation === "manual" || !target) return { issue: manualMessage(ref.reason) };
      return { property: target, review: ref.automation === "auto-review" };
    }

    if (!row) return undefined;
    return {
      issue: manual
        ? manualMessage(row.reason)
        : `\`${original}\` has no single v3.1 color (\`${row.to}\`); migrate manually${
            row.reason ? `: ${row.reason}` : "."
          }`
    };
  };

  /**
   * Rewrites the reference at `start` (`reference` as written) whose
   * custom-property name is `property`; `format` renders a property the way
   * the source spells it (`var(--x)`, `theme(colors.x)`).
   */
  const rewriteReference = (
    offset: number,
    start: number,
    reference: string,
    property: string,
    format: (property: string) => string
  ) => {
    const line = lineAt(text, offset);
    const original = format(property);
    const resolution = resolve(property, original);
    if (!resolution) return;
    if ("issue" in resolution) {
      issues.push({ message: resolution.issue, line });
      return;
    }
    const next = format(resolution.property);
    edits.push({
      start,
      end: start + reference.length,
      text: next.slice(next.indexOf("(") + 1, -1)
    });
    if (resolution.review) {
      reviews.push({ message: `${original} → ${next} (derived value: verify visually)`, line });
    }
  };

  for (const match of text.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)/g)) {
    if (inRanges(skipped, match.index!)) continue;
    const reference = match[1]!;
    const start = match.index! + match[0].length - reference.length;
    rewriteReference(match.index!, start, reference, reference, (property) => `var(${property})`);
  }

  // `theme(colors.primary-500)`, `theme("colors.primary.500 / 50%")`, `theme(--color-primary-500)`
  for (const match of text.matchAll(
    /theme\(\s*["']?((?:colors\.|--color-)[A-Za-z0-9_.-]+)/g
  )) {
    if (inRanges(skipped, match.index!)) continue;
    const reference = match[1]!;
    const start = match.index! + match[0].length - reference.length;
    if (reference.startsWith("--")) {
      rewriteReference(match.index!, start, reference, reference, (property) => `theme(${property})`);
      continue;
    }
    const name = reference.slice("colors.".length).replaceAll(".", "-");
    rewriteReference(match.index!, start, reference, `--color-${name}`, (property) =>
      `theme(colors.${property.replace(/^--(?:color-)?/, "")})`
    );
  }

  let output = text;
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    output = output.slice(0, edit.start) + edit.text + output.slice(edit.end);
  }

  return { text: output, issues, reviews };
}
