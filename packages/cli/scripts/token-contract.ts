import { compile } from "@tailwindcss/node";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REGISTRIES } from "../src/registries.ts";
import type { RegistryCssVars } from "../src/types/registry.ts";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../.."
);

/** The canonical theme stylesheet shipped to users. */
export const DEFAULT_THEME_PATH = path.join(
  repoRoot,
  "apps/docs/content/get-started/themes/tailgrids.css"
);
/** Temporary stylesheet aliasing the v3 token names onto the new tokens. */
export const DEFAULT_COMPAT_PATH = path.join(
  repoRoot,
  "apps/docs/content/get-started/themes/tailgrids-compat.css"
);
/**
 * Frozen list of the v3 theme tokens (custom property names) used by v3 core
 * components. The compatibility stylesheet must define all.
 */
export const DEFAULT_LEGACY_TOKENS_PATH = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "legacy-tokens.json"
);
/** Core registry components, the files whose classes must resolve. */
export const DEFAULT_COMPONENTS_DIR = path.join(
  repoRoot,
  "apps/docs/src/registry/core"
);

export interface Violation {
  component: string;
  className: string;
}

/** Dead classes that existed before the check was introduced. */
export const DEFAULT_BASELINE_PATH = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "token-contract.baseline.json"
);

export interface TokenContractOptions {
  /** Path to the theme stylesheet. Ignored when `themeCss` is given. */
  themePath?: string;
  /** Raw theme stylesheet content (resolved from `componentsDir`'s repo). */
  themeCss?: string;
  /** Path to the compatibility stylesheet. Only checked for legacy-token coverage; core components must not depend on it. */
  compatPath?: string;
  /** Raw compatibility stylesheet content. Ignored when `compatPath` is given. */
  compatCss?: string;
  /**
   * CSS variables shipped with components (sidebar, chart), compiled together
   * with the theme the way `add` writes them into a consumer stylesheet.
   * Defaults to every registry item's `cssVars`.
   */
  componentCssVars?: RegistryCssVars[];
  /** Path to a JSON array of legacy token names the compat stylesheet must define. */
  legacyTokensPath?: string;
  /** Legacy custom property names (e.g. `--color-button-primary-background`) the compat stylesheet must define. */
  legacyTokens?: string[];
  componentsDir?: string;
  /**
   * Known pre-existing violations to tolerate. A baseline entry that no longer
   * violates is itself reported, so the baseline can only shrink.
   */
  baseline?: Violation[];
}

export interface TokenContractResult {
  violations: Violation[];
  /** Legacy tokens the compatibility stylesheet does not define. */
  missingLegacyTokens: string[];
  report: string;
}

// Utilities whose value comes from a theme token. A class using one of these
// roots that Tailwind cannot generate CSS for is a missing token.
const TOKEN_ROOTS = [
  "bg",
  "text",
  "border",
  "border-x",
  "border-y",
  "border-t",
  "border-r",
  "border-b",
  "border-l",
  "ring",
  "ring-offset",
  "outline",
  "fill",
  "stroke",
  "shadow",
  "inset-shadow",
  "drop-shadow",
  "from",
  "via",
  "to",
  "divide",
  "decoration",
  "accent",
  "caret",
  "placeholder",
  "rounded",
  "font",
  "blur",
  "backdrop-blur"
];
const TOKEN_CLASS = new RegExp(`^!?-?(${TOKEN_ROOTS.join("|")})-[a-z]`);

function stripVariants(candidate: string): string {
  // Split on ":" that are not inside [...] arbitrary variants.
  let depth = 0;
  let last = 0;
  for (let i = 0; i < candidate.length; i++) {
    const c = candidate[i];
    if (c === "[") depth++;
    else if (c === "]") depth--;
    else if (c === ":" && depth === 0) last = i + 1;
  }
  return candidate.slice(last);
}

function escapeSelector(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, ch => `\\${ch}`);
}

function isTokenClass(candidate: string): boolean {
  const utility = stripVariants(candidate);
  return !utility.includes("[") && TOKEN_CLASS.test(utility);
}

async function listSourceFiles(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async entry => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return listSourceFiles(full);
      return /\.(tsx|ts|jsx|js)$/.test(entry.name) ? [full] : [];
    })
  );
  return files.flat().sort();
}

/**
 * Renders a component's `cssVars` as the CSS `add` writes into a consumer
 * stylesheet: `@theme inline` for `theme`, `:root` for `light`, `.dark` for
 * `dark`. The contract check compiles these with the theme so sidebar/chart
 * utilities resolve.
 */
export function renderCssVars(cssVars: RegistryCssVars): string {
  const block = (selector: string, vars?: Record<string, string>) =>
    vars && Object.keys(vars).length
      ? `${selector} {\n${Object.entries(vars)
          .map(([key, value]) => `  --${key}: ${value};`)
          .join("\n")}\n}`
      : "";

  return [
    block("@theme inline", cssVars.theme),
    block(":root", cssVars.light),
    block(".dark", cssVars.dark)
  ]
    .filter(Boolean)
    .join("\n");
}

/** Every registry item's CSS variables, in registry order. */
export function registryCssVars(): RegistryCssVars[] {
  return REGISTRIES.map(item => item.cssVars).filter(
    (value): value is RegistryCssVars => Boolean(value)
  );
}

export async function checkTokenContract(
  options: TokenContractOptions = {}
): Promise<TokenContractResult> {
  const componentsDir = options.componentsDir ?? DEFAULT_COMPONENTS_DIR;
  const themePath = options.themePath ?? DEFAULT_THEME_PATH;
  const themeCss = options.themeCss ?? (await fs.readFile(themePath, "utf-8"));
  const compatCss =
    options.compatCss ??
    (options.compatPath ? await fs.readFile(options.compatPath, "utf-8") : "");
  const componentCss = (options.componentCssVars ?? registryCssVars())
    .map(renderCssVars)
    .filter(Boolean)
    .join("\n");
  // Core components resolve against the theme alone: the compatibility
  // stylesheet exists for consumers, so an old token in core is a violation.
  const css = [themeCss, componentCss].filter(Boolean).join("\n");
  const compatFullCss = [themeCss, compatCss].filter(Boolean).join("\n");
  const base = options.themeCss ? repoRoot : path.dirname(themePath);
  const legacyTokens =
    options.legacyTokens ??
    (options.legacyTokensPath
      ? (JSON.parse(
          await fs.readFile(options.legacyTokensPath, "utf-8")
        ) as string[])
      : []);

  const compiler = await compile(css, { base, onDependency: () => {} });

  const byComponent = new Map<string, Set<string>>();
  for (const file of await listSourceFiles(componentsDir)) {
    const source = await fs.readFile(file, "utf-8");
    const candidates = new Set(
      source.split(/[\s"'`{}(),;<>=]+/).filter(isTokenClass)
    );
    byComponent.set(path.relative(componentsDir, file), candidates);
  }

  const all = [...new Set([...byComponent.values()].flatMap(s => [...s]))];
  const generated = compiler.build(all);
  const unresolved = new Set(
    all.filter(c => !generated.includes(`.${escapeSelector(c)}`))
  );

  const violations: Violation[] = [];
  for (const [component, classes] of byComponent) {
    for (const className of classes) {
      if (unresolved.has(className)) violations.push({ component, className });
    }
  }

  const legacyClass = (token: string) =>
    token
      .replace(/^--color-/, "bg-")
      .replace(/^--border-color-/, "border-")
      .replace(/^--animate-/, "animate-");
  const compatCompiler = legacyTokens.length
    ? await compile(compatFullCss, { base, onDependency: () => {} })
    : undefined;
  const generatedLegacy = compatCompiler
    ? compatCompiler.build(legacyTokens.map(legacyClass))
    : "";
  const missingLegacy = legacyTokens.filter(
    t => !generatedLegacy.includes(`.${escapeSelector(legacyClass(t))} {`)
  );

  const key = (v: Violation) => `${v.component}\u0000${v.className}`;
  const baseline = new Set((options.baseline ?? []).map(key));
  const found = new Set(violations.map(key));
  const failing = violations.filter(v => !baseline.has(key(v)));
  const stale = (options.baseline ?? []).filter(v => !found.has(key(v)));

  const lines = [
    ...(missingLegacy.length
      ? [
          `Compatibility stylesheet is missing ${missingLegacy.length} legacy token(s) used by v3 core components:`,
          ...missingLegacy.map(t => `  ${t}`)
        ]
      : []),
    ...(failing.length
      ? [
          `Token contract failed: ${failing.length} class(es) do not resolve to a defined token:`,
          ...failing.map(v => `  ${v.component}: ${v.className}`)
        ]
      : []),
    ...(stale.length
      ? [
          `Baseline is stale: ${stale.length} entr(ies) no longer violate, remove them from token-contract.baseline.json:`,
          ...stale.map(v => `  ${v.component}: ${v.className}`)
        ]
      : [])
  ];
  return {
    violations: failing,
    missingLegacyTokens: missingLegacy,
    report: lines.length ? lines.join("\n") : "Token contract passed."
  };
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (name: string) => {
    const i = args.indexOf(name);
    return i === -1 ? undefined : args[i + 1];
  };
  const baseline = JSON.parse(
    await fs.readFile(DEFAULT_BASELINE_PATH, "utf-8")
  ) as Violation[];
  const result = await checkTokenContract({
    baseline,
    compatPath: DEFAULT_COMPAT_PATH,
    legacyTokensPath: DEFAULT_LEGACY_TOKENS_PATH,
    ...(flag("--theme") && { themePath: path.resolve(flag("--theme")!) }),
    ...(flag("--components") && {
      componentsDir: path.resolve(flag("--components")!)
    })
  });
  console.log(result.report);
  if (result.report !== "Token contract passed.") process.exit(1);
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  main();
}
