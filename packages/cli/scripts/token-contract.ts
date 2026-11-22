import { compile } from "@tailwindcss/node";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../.."
);

/** The theme stylesheet shipped to users. */
export const DEFAULT_THEME_PATH = path.join(
  repoRoot,
  "apps/docs/content/get-started/themes/default.css"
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
  componentsDir?: string;
  /**
   * Known pre-existing violations to tolerate. A baseline entry that no longer
   * violates is itself reported, so the baseline can only shrink.
   */
  baseline?: Violation[];
}

export interface TokenContractResult {
  violations: Violation[];
  report: string;
}

// Utilities whose value comes from a theme token. A class using one of these
// roots that Tailwind cannot generate CSS for is a missing token.
const TOKEN_ROOTS = [
  "bg", "text", "border", "border-x", "border-y", "border-t", "border-r",
  "border-b", "border-l", "ring", "ring-offset", "outline", "fill", "stroke",
  "shadow", "inset-shadow", "drop-shadow", "from", "via", "to", "divide",
  "decoration", "accent", "caret", "placeholder", "rounded", "font", "blur",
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

export async function checkTokenContract(
  options: TokenContractOptions = {}
): Promise<TokenContractResult> {
  const componentsDir = options.componentsDir ?? DEFAULT_COMPONENTS_DIR;
  const themePath = options.themePath ?? DEFAULT_THEME_PATH;
  const css = options.themeCss ?? (await fs.readFile(themePath, "utf-8"));
  const base = options.themeCss ? repoRoot : path.dirname(themePath);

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

  const key = (v: Violation) => `${v.component}\u0000${v.className}`;
  const baseline = new Set((options.baseline ?? []).map(key));
  const found = new Set(violations.map(key));
  const failing = violations.filter(v => !baseline.has(key(v)));
  const stale = (options.baseline ?? []).filter(v => !found.has(key(v)));

  const lines = [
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
    ...(flag("--theme") && { themePath: path.resolve(flag("--theme")!) }),
    ...(flag("--components") && {
      componentsDir: path.resolve(flag("--components")!)
    })
  });
  console.log(result.report);
  if (result.report !== "Token contract passed.") process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
