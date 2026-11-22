import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import type { RegistryCssVars } from "../types/registry.ts";

async function detectCssCandidates(cwd: string): Promise<string[]> {
  const candidates: string[] = [];
  const packageJsonPath = path.resolve(cwd, "package.json");

  if (existsSync(packageJsonPath)) {
    try {
      const pkg = JSON.parse(await fs.readFile(packageJsonPath, "utf-8"));
      const deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };

      if (deps.next) {
        candidates.push(
          "app/globals.css",
          "src/app/globals.css",
          "styles/globals.css",
          "src/styles/globals.css"
        );
      } else if (deps.vite) {
        candidates.push(
          "src/index.css",
          "src/main.css",
          "src/style.css",
          "src/styles/index.css",
          "src/styles/main.css",
          "index.css"
        );
      }
    } catch {
      // An unreadable package.json just means "no framework detected".
    }
  }

  candidates.push("tailgrids.css");
  return candidates;
}

/**
 * Finds the stylesheet `add` and `migrate` write a component's CSS variables
 * into, the way `init` does: the project's main CSS file, falling back to the
 * Tailgrids-created `tailgrids.css`.
 */
export async function findStylesheet(cwd = process.cwd()): Promise<string | null> {
  for (const candidate of await detectCssCandidates(cwd)) {
    const full = path.resolve(cwd, candidate);
    if (existsSync(full)) return full;
  }
  return null;
}

/**
 * Applies a component's CSS variables to stylesheet text in shadcn's shape:
 * `theme` entries go into `@theme inline` (as `--<key>`), `light` into
 * `:root`, `dark` into `.dark`. Idempotent: entries already present are
 * replaced in place, and re-running returns the same text.
 */
export function applyCssVars(css: string, cssVars: RegistryCssVars): string {
  let result = css;

  if (cssVars.theme && Object.keys(cssVars.theme).length) {
    result = insertIntoBlock(result, "theme", entries(cssVars.theme));
  }
  if (cssVars.light && Object.keys(cssVars.light).length) {
    result = insertIntoBlock(result, "root", entries(cssVars.light));
  }
  if (cssVars.dark && Object.keys(cssVars.dark).length) {
    result = insertIntoBlock(result, "dark", entries(cssVars.dark));
  }

  return result;
}

/**
 * Writes a component's CSS variables into a stylesheet file, returning whether
 * the file changed.
 */
export async function writeCssVars(
  cssVars: RegistryCssVars,
  stylesheetPath: string
): Promise<boolean> {
  const original = await fs.readFile(stylesheetPath, "utf-8");
  const css = applyCssVars(original, cssVars);
  if (css === original) return false;
  await fs.writeFile(stylesheetPath, css, "utf-8");
  return true;
}

function entries(vars: Record<string, string>): string[] {
  return Object.entries(vars).map(([key, value]) => `  --${key}: ${value};`);
}

/**
 * Inserts `lines` into the block matching the selector (`@theme inline` when
 * `variant` is given, otherwise `:root` / `.dark`). A line whose custom
 * property already exists replaces it in place, so re-runs don't duplicate;
 * everything else is appended before the closing brace.
 */
function insertIntoBlock(
  css: string,
  selector: "theme" | "root" | "dark",
  lines: string[]
): string {
  const selectorPattern =
    selector === "theme"
      ? /@theme\s+inline\s*\{/
      : selector === "dark"
        ? /(^|[\n;}])\s*\.dark\s*\{/
        : /(^|[\n;}])\s*:root\s*\{/;

  const match = selectorPattern.exec(css);

  if (!match) {
    return `${css.trimEnd()}\n\n${block(selector, lines)}\n`;
  }

  const open = match.index + match[0].length - 1;
  const close = findClosingBrace(css, open);
  if (close === -1) return css;

  const body = css
    .slice(open + 1, close)
    .split("\n")
    .filter(line => line.trim());
  const remaining = [...lines];

  const updated = body.map(line => {
    const declaration = /^\s*--([a-z0-9-]+)\s*:/.exec(line);
    if (!declaration) return line;
    const key = declaration[1]!;
    const index = remaining.findIndex(entry =>
      new RegExp(`^\\s*--${key}\\s*:`).test(entry)
    );
    if (index === -1) return line;
    const [replacement] = remaining.splice(index, 1);
    return replacement!;
  });

  const next = [...updated, ...remaining].join("\n");
  const closedWithNewline = /\n\s*$/.test(css.slice(open + 1, close));
  const tail = closedWithNewline ? `\n${css.slice(close)}` : css.slice(close);
  return `${css.slice(0, open + 1)}\n${next}${tail}`;
}

function block(selector: "theme" | "root" | "dark", lines: string[]): string {
  const head =
    selector === "theme"
      ? "@theme inline"
      : selector === "dark"
        ? ".dark"
        : ":root";
  return `${head} {\n${lines.join("\n")}\n}`;
}

function findClosingBrace(css: string, openIndex: number): number {
  let depth = 0;
  for (let i = openIndex; i < css.length; i++) {
    if (css[i] === "{") depth += 1;
    else if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}
