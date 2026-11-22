import type { TokenRow } from "./mapping.ts";

export interface TokenContext {
  rows: TokenRow[];
  readyComponents: Set<string>;
  /** Components this file was detected to be a copy of. */
  copyOf: Set<string>;
  /** File name without extension (used for context overrides). */
  basename: string;
}

export interface TokenIssue {
  message: string;
  line: number;
}

export interface StringRewriteResult {
  text: string;
  issues: TokenIssue[];
  reviews: TokenIssue[];
}

interface ClassMatch {
  row: TokenRow;
  prefix: string;
  chain: string;
  suffix: string;
}

const BORDER_SIDES = ["t", "r", "b", "l", "x", "y", "s", "e"];

const PREFIXES = [
  "inset-ring",
  "ring-offset",
  "placeholder",
  "decoration",
  "border",
  ...BORDER_SIDES.map((side) => `border-${side}`),
  "outline",
  "accent",
  "caret",
  "divide",
  "shadow",
  "stroke",
  "fill",
  "from",
  "text",
  "ring",
  "via",
  "bg",
  "to"
].sort((a, b) => b.length - a.length);

function splitVariants(className: string): { chain: string; base: string } {
  const parts: string[] = [];
  let current = "";
  let depth = 0;

  for (const char of className) {
    if (char === "[") depth += 1;
    else if (char === "]") depth = Math.max(0, depth - 1);

    if (char === ":" && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  parts.push(current);

  const base = parts.pop() ?? "";
  return { chain: parts.join(":"), base };
}

function splitOpacity(base: string): { name: string; suffix: string } {
  const slash = base.lastIndexOf("/");
  if (slash === -1) return { name: base, suffix: "" };

  const suffix = base.slice(slash);
  if (/^\/\d+$/.test(suffix) || /^\/\[.*\]$/.test(suffix)) {
    return { name: base.slice(0, slash), suffix };
  }
  return { name: base, suffix: "" };
}

function rowApplies(row: TokenRow, ctx: TokenContext): boolean {
  for (const component of ctx.copyOf) {
    if (row.usedBy.includes(component)) return true;
  }
  // Outside a component copy (call sites, app code) only component-namespaced
  // tokens are rewritten (`button-primary-background`), and only when every
  // component that used them is ready. Palette-named tokens (`primary-400`,
  // `white-100`) are also plain colours in consumer code, so their row `to` is
  // only valid inside the component it was written for.
  const prefixes = [...row.usedBy, ...(row.namespacedPrefixes ?? [])];
  const namespaced = prefixes.some((prefix) =>
    row.old.startsWith(`${prefix}-`)
  );
  return (
    namespaced &&
    row.usedBy.every((component) => ctx.readyComponents.has(component))
  );
}

function resolveTemplate(
  row: TokenRow,
  prefix: string,
  basename: string
): string {
  const override = row.contextOverrides[basename];
  const fromContext = override?.[prefix] ?? override?.["*"];
  if (fromContext !== undefined) return fromContext;
  return row.byPrefix[prefix] ?? row.to;
}

function substitute(template: string, prefix: string, chain: string): string {
  let piece = template.replaceAll("{p}", prefix).replaceAll("{v}", chain);
  if (chain === "" && piece.startsWith(":")) piece = piece.slice(1);
  return piece;
}

function expandTemplate(
  template: string,
  row: TokenRow,
  prefix: string,
  chain: string,
  suffix: string
): string[] {
  const pieces = template
    .split(/\s+/)
    .filter(Boolean)
    .map((piece) => substitute(piece, prefix, chain));

  const withVariants = pieces.map((piece) => {
    if (!chain) return piece;
    if (piece === chain || piece.startsWith(`${chain}:`)) return piece;
    return `${chain}:${piece}`;
  });

  if (suffix && row.opacitySuffix === "carries" && withVariants.length > 0) {
    const first = withVariants[0];
    if (first !== undefined) withVariants[0] = `${first}${suffix}`;
  }

  return withVariants;
}

export class TokenRewriter {
  private readonly rowByOld = new Map<string, TokenRow>();

  private readonly ctx: TokenContext;

  constructor(rows: TokenRow[], ctx: TokenContext) {
    this.ctx = ctx;
    for (const row of rows) {
      if (rowApplies(row, ctx)) this.rowByOld.set(row.old, row);
    }
  }

  private match(className: string): ClassMatch | undefined {
    const { chain, base } = splitVariants(className);

    let stripped = base;
    while (stripped.startsWith("!") || stripped.startsWith("-")) {
      stripped = stripped.slice(1);
    }

    const { name, suffix } = splitOpacity(stripped);

    for (const prefix of PREFIXES) {
      const marker = `${prefix}-`;
      if (!name.startsWith(marker)) continue;

      const oldToken = name.slice(marker.length);
      const row = this.rowByOld.get(oldToken);
      if (row) return { row, prefix, chain, suffix };
    }

    return undefined;
  }

  rewrite(raw: string, line: number): StringRewriteResult {
    const units = raw.split(/(\s+)/).filter((part) => part.length > 0);
    const classes = units.filter((part) => !/^\s+$/.test(part));

    const seen = new Set<string>();
    for (const className of classes) {
      if (!this.match(className)) seen.add(className);
    }

    const issues: TokenIssue[] = [];
    const reviews: TokenIssue[] = [];
    const output: string[] = [];
    let removedAny = false;

    for (let index = 0; index < units.length; index += 1) {
      const unit = units[index];
      if (unit === undefined) continue;

      if (/^\s+$/.test(unit)) {
        output.push(unit);
        continue;
      }

      const matched = this.match(unit);
      if (!matched) {
        output.push(unit);
        continue;
      }

      const { row, prefix, chain, suffix } = matched;
      const template = resolveTemplate(row, prefix, this.ctx.basename);

      if (row.automation === "manual" || template === "MANUAL") {
        issues.push({
          message:
            row.reason ||
            `\`${unit}\` requires manual migration (see the mapping table).`,
          line
        });
        output.push(unit);
        continue;
      }

      if (row.opacitySuffix === "manual-if-present" && suffix) {
        issues.push({
          message: `\`${unit}\` has an opacity suffix; migrate manually${
            row.reason ? `: ${row.reason}` : "."
          }`,
          line
        });
        output.push(unit);
        continue;
      }

      const expanded = expandTemplate(template, row, prefix, chain, suffix);
      const emitted: string[] = [];
      for (const className of expanded) {
        if (seen.has(className)) continue;
        seen.add(className);
        emitted.push(className);
      }

      if (row.automation === "auto-review") {
        reviews.push({
          message: `${unit} → ${expanded.join(" ")} (derived value: verify visually)`,
          line
        });
      }

      if (emitted.length === 0) {
        removedAny = true;
        // Drop the whitespace that follows a collapsed class.
        if (units[index + 1] !== undefined && /^\s+$/.test(units[index + 1]!)) {
          index += 1;
        }
        continue;
      }

      output.push(emitted.join(" "));
    }

    let text = output.join("");
    if (removedAny) text = text.replace(/[ \t]+$/, "");

    return { text, issues, reviews };
  }
}
