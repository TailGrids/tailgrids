import fs from "node:fs";
import path from "node:path";
import { Node, Project, SyntaxKind, ts, type SourceFile } from "ts-morph";
import { toPosix, withoutExtension } from "./discover.ts";

export interface Collision {
  file: string;
  target: string;
}

export interface MovePlan {
  /** old absolute path -> new absolute path, for every file that will move */
  moves: Map<string, string>;
  collisions: Collision[];
  /** absolute `components/tailgrids/core` directories found */
  coreDirs: string[];
  /**
   * Renamed component copies: old absolute path (before any move) -> new
   * basename without extension (`switch`). Imports of the old file are
   * repointed at the new name, in the same directory the copy ends up in.
   */
  renames: Map<string, string>;
}

const CORE_DIR = /^(.*\/components\/tailgrids)\/core\//;

/**
 * Plans moving every file under `components/tailgrids/core/` one level up.
 * `sourceFiles` are the already-discovered project files, used to find the
 * core directories; `listAll` lists every file (any extension) in one.
 */
export function planMoves(
  sourceFiles: string[],
  listAll: (directory: string) => string[]
): MovePlan {
  const coreDirs = new Set<string>();
  for (const file of sourceFiles) {
    const match = CORE_DIR.exec(toPosix(file));
    if (match) coreDirs.add(path.join(match[1]!, "core"));
  }

  const moves = new Map<string, string>();
  const collisions: Collision[] = [];

  for (const coreDir of [...coreDirs].sort()) {
    for (const file of listAll(coreDir)) {
      const target = path.join(path.dirname(coreDir), path.relative(coreDir, file));
      if (fs.existsSync(target)) {
        collisions.push({ file, target });
      } else {
        moves.set(file, target);
      }
    }
  }

  return { moves, collisions, coreDirs: [...coreDirs].sort(), renames: new Map() };
}

/** Moves files and removes `core/` directories that end up empty. */
export function applyMoves(
  plan: MovePlan,
  contents: Map<string, string>
): void {
  for (const [from, to] of plan.moves) {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    const text = contents.get(from);
    if (text === undefined) {
      fs.renameSync(from, to);
    } else {
      fs.writeFileSync(to, text);
      fs.unlinkSync(from);
    }
  }

  const prune = (directory: string): boolean => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory()) prune(path.join(directory, entry.name));
    }
    if (fs.readdirSync(directory).length > 0) return false;
    fs.rmdirSync(directory);
    return true;
  };
  for (const coreDir of plan.coreDirs) {
    if (fs.existsSync(coreDir)) prune(coreDir);
  }
}

function stripKey(file: string): string {
  return toPosix(withoutExtension(file));
}

/**
 * Rewrites module specifiers in `text` (the final content of `importer`, a
 * path before any move) so they keep resolving after the planned moves.
 * Returns the new text, or the same string when nothing changed.
 */
export function rewriteImports(
  project: Project,
  importer: string,
  text: string,
  plan: MovePlan
): string {
  if (plan.moves.size === 0 && plan.renames.size === 0) {
    return text;
  }

  const movedByKey = new Map<string, string>();
  for (const [from, to] of plan.moves) movedByKey.set(stripKey(from), stripKey(to));
  const renamedByKey = new Map<string, string>();
  for (const [from, base] of plan.renames) renamedByKey.set(stripKey(from), base);
  const outOfCore = (key: string) =>
    key.replace(/\/components\/tailgrids\/core\//, "/components/tailgrids/");

  /** New basename for an alias specifier (`@/…/toggle`) that resolves to a renamed copy. */
  const aliasRename = (specifier: string): string | undefined => {
    const prefix = ["@/", "~/"].find((candidate) => specifier.startsWith(candidate));
    if (!prefix) return undefined;
    const remainder = stripKey(specifier.slice(prefix.length));
    for (const [key, base] of renamedByKey) {
      if (key.endsWith(`/${remainder}`) || outOfCore(key).endsWith(`/${remainder}`)) {
        return base;
      }
    }
    return undefined;
  };
  const collidedKeys = plan.collisions.map((entry) => stripKey(entry.file));

  const newImporter = plan.moves.get(importer) ?? importer;
  const sourceFile: SourceFile = project.createSourceFile(
    `${importer}.rewrite.tsx`,
    text,
    { overwrite: true }
  );

  const rewrite = (specifier: string): string | undefined => {
    if (specifier.startsWith(".")) {
      const extension = /\.(?:tsx?|jsx?)$/.exec(specifier)?.[0] ?? "";
      const bare = stripKey(path.resolve(path.dirname(importer), specifier));
      let target = movedByKey.get(bare) ?? bare;
      // A file that is not on disk but lives under core/ is assumed to follow
      // its siblings, unless it is one that stayed behind.
      if (target === bare && !collidedKeys.includes(bare)) {
        target = outOfCore(bare);
      }
      const renamed = renamedByKey.get(bare);
      if (renamed !== undefined) {
        target = path.posix.join(path.posix.dirname(target), renamed);
      }
      if (target === bare && newImporter === importer) return undefined;
      let next = toPosix(path.relative(path.dirname(newImporter), target));
      if (!next.startsWith(".")) next = `./${next}`;
      next += extension;
      return next === specifier ? undefined : next;
    }

    let next = specifier;
    const match = /^(.*\/tailgrids\/)core\/(.+)$/.exec(specifier);
    if (match) {
      const remainder = stripKey(match[2]!);
      const stayed = collidedKeys.some((key) =>
        key.endsWith(`/components/tailgrids/core/${remainder}`)
      );
      if (!stayed) next = `${match[1]}${match[2]}`;
    }
    const renamed = aliasRename(specifier);
    if (renamed !== undefined) {
      const extension = /\.(?:tsx?|jsx?)$/.exec(next)?.[0] ?? "";
      next = next.replace(/[^/]+$/, `${renamed}${extension}`);
    }
    return next === specifier ? undefined : next;
  };

  const edits: Array<{ node: Node; value: string }> = [];
  const consider = (node: Node | undefined) => {
    if (!node || !Node.isStringLiteral(node)) return;
    const next = rewrite(node.getLiteralValue());
    if (next !== undefined) edits.push({ node, value: next });
  };

  for (const declaration of sourceFile.getImportDeclarations()) {
    consider(declaration.getModuleSpecifier());
  }
  for (const declaration of sourceFile.getExportDeclarations()) {
    consider(declaration.getModuleSpecifier());
  }
  for (const call of sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression)) {
    const callee = call.getExpression();
    const isImport =
      callee.getKind() === SyntaxKind.ImportKeyword ||
      (Node.isIdentifier(callee) && callee.getText() === "require");
    if (isImport) consider(call.getArguments()[0]);
  }

  if (edits.length === 0) return text;

  for (const { node, value } of edits.sort(
    (a, b) => b.node.getStart() - a.node.getStart()
  )) {
    const quote = node.getText()[0];
    node.replaceWithText(`${quote}${value}${quote}`);
  }
  return sourceFile.getFullText();
}

export const REWRITE_COMPILER_OPTIONS = {
  allowJs: true,
  jsx: ts.JsxEmit.ReactJSX,
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler
};
