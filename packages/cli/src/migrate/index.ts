import fs from "node:fs";
import path from "node:path";
import { createTwoFilesPatch } from "diff";
import {
  Node,
  Project,
  type ImportSpecifier,
  type SourceFile,
  SyntaxKind,
  ts
} from "ts-morph";
import {
  getMapping,
  getReadyComponents,
  getTokenRows,
  type PropRule,
  type ReadyComponent
} from "./mapping.ts";
import { AGENT_PROMPT_URL, GUIDE_URL } from "./docs.ts";
import { hashNormalised } from "./normalise.ts";
import { MULTI_FILE_SETS, type MultiFileSet } from "./multi-file.ts";
import { readRegistryFile } from "../registry-source/index.ts";
import { readProjectConfig, setRegistryVersion } from "../utils/project-config.ts";
import { applyMoves, planMoves, rewriteImports } from "./move.ts";
import {
  discoverFiles,
  listAllFiles,
  relativeFile,
  STYLESHEET_EXTENSIONS,
  toPosix,
  withoutExtension
} from "./discover.ts";
import { isExcludedStylesheet, rewriteCssTokens } from "./css.ts";
import {
  TokenRewriter,
  type TokenIssue
} from "./tokens.ts";
import { HANDOFF_AGENT_FILE } from "./handoff-paths.ts";
import { findProjectTokens, type ProjectToken } from "./project-tokens.ts";
import { applyCssPlan, planCss, type CssAnswers, type CssOutcome } from "./theme.ts";
import {
  applyPropRulesToElement,
  applyPropRulesToObject
} from "./props.ts";

export interface MigrateOptions {
  cwd: string;
  dryRun?: boolean;
  /**
   * Theme replacement (`css`) and the Compatibility stylesheet (`compat`).
   * Both default to `false`.
   */
  answers?: Partial<CssAnswers>;
}

export type { CssAnswers, CssOutcome } from "./theme.ts";

export interface Item {
  file: string;
  line: number;
  message: string;
}

/**
 * Every item left in the report is `fix` (must change: the migration is not
 * done while one remains) or `decide` (may be kept, with a one-line note).
 */
export type Label = "fix" | "decide";

export interface ReportItem extends Item {
  label: Label;
}

export interface Rename {
  /** the old copy, where it was found */
  from: string;
  /** the v3.1 file call sites now import */
  to: string;
}

export interface MigrateReport {
  /** Derived values to check by eye: every one is `decide`. */
  review: ReportItem[];
  /** Cases the codemod could not resolve (customised copies, call sites, removed components): every one is `fix`. */
  unresolved: ReportItem[];
  replaced: string[];
  /** Renamed components (Toggle → Switch), pristine or customised. */
  renamed: Rename[];
}

export interface PlannedComponent {
  /** `components[].name` in the mapping */
  component: string;
  /** relative path where the copy was found */
  file: string;
  /** multi-file copies (spinner set, `combobox/`): every file the copy owns, including `file` */
  files?: string[];
  /** multi-file copies: the owned files, by name inside the folder, that differ from v3.0 */
  differs?: string[];
}

export interface PlannedRename extends PlannedComponent {
  /** relative path of the v3.1 file call sites will import */
  to: string;
  /** the copy matches a released v3.0 version (it is replaced, not kept) */
  pristine: boolean;
}

/** A custom property the project defined itself (neither v3.0 nor v3.1 Tailgrids). */
export type { ProjectToken } from "./project-tokens.ts";

/** The `fix` and `decide` totals over the report items and the project tokens. */
export function countLabels(result: Pick<MigrateResult, "report" | "plan">): Record<Label, number> {
  const all: { label: Label }[] = [
    ...result.report.unresolved,
    ...result.report.review,
    ...result.plan.projectTokens
  ];
  return {
    fix: all.filter((item) => item.label === "fix").length,
    decide: all.filter((item) => item.label === "decide").length
  };
}

/** What `migrate` found, before any change. Identical for dry and non-dry runs. */
export interface MigratePlan {
  components: {
    pristine: PlannedComponent[];
    customised: PlannedComponent[];
    renamed: PlannedRename[];
    removed: PlannedComponent[];
  };
  /** relative path of the main stylesheet, or `null` when none was found */
  mainStylesheet: string | null;
  /** project tokens, most used first; never rewritten */
  projectTokens: ProjectToken[];
  /** customised, renamed-customised or removed copies, or unresolved items: the compatibility question defaults to "Yes" */
  recommendCompat: boolean;
  /** `recommendCompat`, review items or project tokens: work an agent could follow up on */
  hasFollowUp: boolean;
}

export interface MigrateResult {
  /** What was found, before any change. */
  plan: MigratePlan;
  changedFiles: string[];
  diff: string;
  report: MigrateReport;
  /** Outcome of theme replacement and the Compatibility stylesheet. */
  css: CssOutcome;
  /** Files moved out of `components/tailgrids/core/` (relative, sorted by `from`). */
  moved: { from: string; to: string }[];
  output: string;
}

/** A detected copy. `kept`: a customised copy that stays at the v3.0 API. */
interface CopyInfo {
  component: ReadyComponent;
  kept: boolean;
}

interface Binding {
  local: string;
  imported: string;
  component: ReadyComponent;
  /** the copy is a customised v3.0-API copy that was kept, not replaced */
  kept: boolean;
  specifier: ImportSpecifier;
}

const JSX_TAG_KINDS = [
  SyntaxKind.JsxOpeningElement,
  SyntaxKind.JsxSelfClosingElement
] as const;

function exportedNames(sourceFile: SourceFile): Set<string> {
  const names = new Set<string>();

  for (const statement of sourceFile.getStatements()) {
    if (Node.isExportDeclaration(statement)) {
      for (const named of statement.getNamedExports()) {
        names.add(named.getName());
      }
      continue;
    }

    if (Node.isVariableStatement(statement) && statement.isExported()) {
      for (const declaration of statement.getDeclarations()) {
        names.add(declaration.getName());
      }
      continue;
    }

    if (
      (Node.isFunctionDeclaration(statement) || Node.isClassDeclaration(statement)) &&
      statement.isExported() &&
      statement.getName()
    ) {
      names.add(statement.getName()!);
    }
  }

  return names;
}

function resolveImport(
  importer: string,
  specifier: string,
  copies: Map<string, CopyInfo>
): CopyInfo | undefined {
  if (specifier.startsWith(".")) {
    const resolved = toPosix(
      withoutExtension(path.resolve(path.dirname(importer), specifier))
    );
    return copies.get(resolved);
  }

  for (const prefix of ["@/", "~/"]) {
    if (!specifier.startsWith(prefix)) continue;
    const remainder = withoutExtension(specifier.slice(prefix.length));
    for (const [key, component] of copies) {
      if (key === remainder || key.endsWith(`/${remainder}`)) {
        return component;
      }
    }
  }

  return undefined;
}

function collectBindings(
  sourceFile: SourceFile,
  importer: string,
  copies: Map<string, CopyInfo>
): Binding[] {
  const bindings: Binding[] = [];

  for (const declaration of sourceFile.getImportDeclarations()) {
    if (declaration.isTypeOnly()) continue;

    const copy = resolveImport(
      importer,
      declaration.getModuleSpecifierValue(),
      copies
    );
    if (!copy) continue;
    const { component, kept } = copy;

    for (const named of declaration.getNamedImports()) {
      if (named.isTypeOnly()) continue;
      const imported = named.getName();
      const alias = named.getAliasNode();
      bindings.push({
        imported,
        local: alias ? alias.getText() : imported,
        component,
        kept,
        specifier: named
      });
    }
  }

  return bindings;
}

function literalParts(
  node: Node
): { prefix: string; text: string; suffix: string } | undefined {
  const raw = node.getText();

  if (
    Node.isStringLiteral(node) ||
    Node.isNoSubstitutionTemplateLiteral(node)
  ) {
    if (raw.length < 2) return undefined;
    return {
      prefix: raw.slice(0, 1),
      text: raw.slice(1, -1),
      suffix: raw.slice(-1)
    };
  }

  if (Node.isTemplateHead(node)) {
    return { prefix: "`", text: raw.slice(1, -2), suffix: "${" };
  }

  if (Node.isTemplateMiddle(node)) {
    return { prefix: "}", text: raw.slice(1, -2), suffix: "${" };
  }

  if (Node.isTemplateTail(node)) {
    return { prefix: "}", text: raw.slice(1, -1), suffix: "`" };
  }

  return undefined;
}

function tokenLiteralNodes(sourceFile: SourceFile): Node[] {
  const nodes: Node[] = [];
  const kinds = [
    SyntaxKind.StringLiteral,
    SyntaxKind.NoSubstitutionTemplateLiteral,
    SyntaxKind.TemplateHead,
    SyntaxKind.TemplateMiddle,
    SyntaxKind.TemplateTail
  ];

  for (const kind of kinds) {
    nodes.push(...sourceFile.getDescendantsOfKind(kind));
  }

  return nodes.sort((a, b) => b.getStart() - a.getStart());
}

function sortItems(items: Item[]): Item[] {
  return items.sort(
    (a, b) => a.file.localeCompare(b.file) || a.line - b.line
  );
}

function buildOutput(
  moved: string[],
  dryRun: boolean,
  changedFiles: string[],
  replaced: string[],
  renamed: Rename[],
  review: Item[],
  unresolved: Item[],
  css: CssOutcome
): string {
  const lines: string[] = [];

  if (css.mainStylesheet === null || css.changedFiles.length + css.written.length > 0) {
    lines.push("Theme");
    if (css.skipped) lines.push(`  skipped: ${css.skipped}`);
    for (const file of css.written) lines.push(`  wrote ${file}`);
    for (const file of css.changedFiles) lines.push(`  updated ${file}`);
    for (const file of css.backups) lines.push(`  backup ${file}`);
    for (const file of css.emptied) lines.push(`  ${file} has no rules left (kept)`);
    lines.push("");
  }

  if (renamed.length > 0) {
    lines.push("Renamed components");
    for (const entry of renamed) lines.push(`  ${entry.from} -> ${entry.to}`);
    lines.push("");
  }

  if (moved.length > 0) {
    lines.push(dryRun ? "Moved files (dry run)" : "Moved files");
    for (const entry of moved) lines.push(`  ${entry}`);
    lines.push("");
  }

  lines.push("Changed files");
  for (const file of changedFiles) lines.push(`  ${file}`);

  lines.push("", "Replaced with v3.1 source");
  for (const file of replaced) lines.push(`  ${file}`);

  lines.push("", "Needs visual review");
  for (const item of review) {
    lines.push(`  ${item.file}:${item.line}  ${item.message}`);
  }

  lines.push("", `Unresolved cases (${unresolved.length})`);
  for (const item of unresolved) {
    lines.push(`  ${item.file}:${item.line}  ${item.message}`);
  }

  if (!dryRun) {
    lines.push("", "Set registryVersion to 3.1 in tailgrids.config.json");
  }

  lines.push(
    "",
    `Agent prompt (resolves the cases above): ${AGENT_PROMPT_URL}`,
    `Migration guide: ${GUIDE_URL}`
  );

  return lines.join("\n");
}

/**
 * The project's config says v3.1 and no `components/tailgrids/core/` folder is
 * left: there is nothing to migrate (re-scanning would misread the v3.1 files
 * as customised v3.0 copies).
 */
export async function isAlreadyMigrated(cwd: string): Promise<boolean> {
  const root = path.resolve(cwd);
  if ((await readProjectConfig(root)).registryVersion !== "3.1") return false;
  return planMoves(discoverFiles(root), listAllFiles).coreDirs.length === 0;
}

export async function migrate(options: MigrateOptions): Promise<MigrateResult> {
  const cwd = path.resolve(options.cwd);
  const dryRun = options.dryRun === true;

  const readyComponents = getReadyComponents();
  const tokenRows = getTokenRows();
  const readyNames = new Set(readyComponents.map((component) => component.name));

  const files = discoverFiles(cwd);
  const plan = planMoves(files, listAllFiles);
  const finalPath = (file: string) => plan.moves.get(file) ?? file;
  const contents = new Map<string, string>();
  const project = new Project({
    useInMemoryFileSystem: true,
    compilerOptions: {
      allowJs: true,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler
    }
  });

  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    contents.set(file, content);
    project.createSourceFile(file, content, { overwrite: true });
  }

  const copies = new Map<string, CopyInfo>();
  const fileCopies = new Map<string, ReadyComponent>();

  for (const file of files) {
    const sourceFile = project.getSourceFileOrThrow(file);
    const basename = path.basename(file);

    for (const component of readyComponents) {
      if (basename !== component.codemod.registryFile) continue;

      const exports = exportedNames(sourceFile);
      const detected =
        component.codemod.detect.exports.every((name) => exports.has(name)) &&
        (component.codemod.detect.absentExports ?? []).every(
          (name) => !exports.has(name)
        );
      if (!detected) continue;

      const { codemod } = component;
      const kept =
        !codemod.removed &&
        !codemod.renamed &&
        !codemod.pristineV3.includes(hashNormalised(sourceFile.getFullText()));
      copies.set(toPosix(withoutExtension(file)), { component, kept });
      fileCopies.set(file, component);
      break;
    }
  }

  /** the anchor file of each multi-file copy found (absolute path) */
  const multiCopies = new Map<string, { set: MultiFileSet; owned: string[]; differs: string[] }>();
  /** every file a multi-file copy owns -> its component */
  const multiOwner = new Map<string, string>();
  for (const set of MULTI_FILE_SETS) {
    for (const anchor of files) {
      if (path.basename(anchor) !== set.anchor) continue;
      const directory = path.dirname(anchor);
      if (path.basename(directory) !== set.folder) continue;
      const exports = exportedNames(project.getSourceFileOrThrow(anchor));
      if (!set.anchorExports.every((name) => exports.has(name))) continue;
      const present = set.files.filter((name) => contents.has(path.join(directory, name)));
      const hash = (name: string) => hashNormalised(contents.get(path.join(directory, name)) ?? "");
      const differs = present.filter((name) => hash(name) !== set.v30[name]);
      // Without a ready codemod a set made only of released sources is not ours to flag.
      const alreadyMigrated = present.every((name) => hash(name) === set.v31[name]);
      if (!fileCopies.has(anchor) && (differs.length === 0 || alreadyMigrated)) continue;
      const owned = present.map((name) => path.join(directory, name));
      multiCopies.set(anchor, { set, owned, differs });
      for (const file of owned) multiOwner.set(file, set.component);
    }
  }

  const unresolved: Item[] = [];
  for (const { file, target } of plan.collisions) {
    unresolved.push({
      file: relativeFile(cwd, file),
      line: 1,
      message: `not moved: \`${relativeFile(cwd, target)}\` already exists. Merge the two files by hand, then delete the one in core/.`
    });
  }
  const review: Item[] = [];
  const replaced: string[] = [];
  const output = new Map<string, string>();
  /** new files (absolute path -> content), e.g. Switch installed next to a customised Toggle */
  const created = new Map<string, string>();
  const renamed: Rename[] = [];
  const registryCache = new Map<string, string>();
  const loadRegistry = async (registryFile: string): Promise<string> => {
    let registry = registryCache.get(registryFile);
    if (registry === undefined) {
      try {
        registry = await readRegistryFile("3.1", `/${registryFile}`);
      } catch (error) {
        throw new Error(
          `Could not download the v3.1 source for ${registryFile}: ${
            error instanceof Error ? error.message : String(error)
          }. Nothing was changed.`
        );
      }
      registryCache.set(registryFile, registry);
    }
    return registry;
  };
  const planned: MigratePlan["components"] = {
    pristine: [],
    customised: [],
    renamed: [],
    removed: []
  };
  const plannedTargets = new Set([...files, ...plan.moves.values()]);

  for (const file of files) {
    const relative = relativeFile(cwd, finalPath(file));
    const original = contents.get(file) ?? "";
    const copy = fileCopies.get(file);
    const multi = multiCopies.get(file);
    const multiFields = multi
      ? {
          files: multi.owned.map((owned) => relativeFile(cwd, owned)),
          differs: multi.differs
        }
      : {};

    if (multi && !copy) {
      planned.customised.push({ component: multi.set.component, file: relativeFile(cwd, file), ...multiFields });
      unresolved.push({
        file: relative,
        line: 1,
        message: `customized copy of ${multi.set.component} (${multi.owned.length} files): kept in place; re-add with \`tailgrids add ${multi.set.component} --overwrite\` and port your changes, or follow \`${HANDOFF_AGENT_FILE}\``
      });
    }

    if (copy) {
      const found = { component: copy.name, file: relativeFile(cwd, file), ...multiFields };
      if (copy.codemod.removed) {
        planned.removed.push(found);
        const { replaceWith, message } = copy.codemod.removed;
        unresolved.push({
          file: relative,
          line: 1,
          message:
            message ??
            `\`${copy.name}\` was removed in v3.1${
              replaceWith ? `; use \`${replaceWith}\` instead` : ""
            }. Replace this copy and its call sites by hand.`
        });
        continue;
      }

      const pristine = copy.codemod.pristineV3.includes(
        hashNormalised(original)
      );

      const rename = copy.codemod.renamed;
      if (rename) {
        const target = path.join(path.dirname(finalPath(file)), rename.registryFile);
        const targetRelative = relativeFile(cwd, target);
        const oldName = copy.codemod.detect.exports[0] ?? copy.name;
        const newName = copy.codemod.renameExports[oldName] ?? rename.component;
        plan.renames.set(file, withoutExtension(rename.registryFile));
        planned.renamed.push({ ...found, to: targetRelative, pristine });

        if (plannedTargets.has(target) || fs.existsSync(target)) {
          unresolved.push({
            file: relative,
            line: 1,
            message: `\`${oldName}\` was renamed \`${newName}\` in v3.1, but \`${targetRelative}\` already exists: this copy was kept and imports now point at the existing file. Check it is the v3.1 ${newName}, then delete this copy.`
          });
        } else if (pristine) {
          output.set(file, await loadRegistry(rename.registryFile));
          plan.moves.set(file, target);
          plannedTargets.add(target);
          replaced.push(targetRelative);
          renamed.push({ from: relativeFile(cwd, file), to: targetRelative });
          continue;
        } else {
          created.set(target, await loadRegistry(rename.registryFile));
          plannedTargets.add(target);
          renamed.push({ from: relativeFile(cwd, file), to: targetRelative });
          unresolved.push({
            file: relative,
            line: 1,
            message: `customized copy of ${copy.name}: kept in place. \`${oldName}\` was renamed \`${newName}\` in v3.1; the v3.1 ${newName} was installed at \`${targetRelative}\` and imports and call sites now use it. Port your changes to ${newName}, then delete this file.`
          });
        }
      } else if (pristine) {
        planned.pristine.push(found);
        output.set(file, await loadRegistry(copy.codemod.registryFile));
        replaced.push(relative);
        continue;
      } else {
        planned.customised.push(found);
        unresolved.push({
          file: relative,
          line: 1,
          message: `customized copy of ${copy.name}: could not replace with the v3.1 source; re-add with \`tailgrids add ${copy.name} --overwrite\` and port your changes, or follow \`${HANDOFF_AGENT_FILE}\``
        });
      }
    }

    const sourceFile = project.getSourceFileOrThrow(file);
    const rewriter = new TokenRewriter(tokenRows, {
      rows: tokenRows,
      readyComponents: readyNames,
      copyOf: copy
        ? new Set([copy.name])
        : multiOwner.has(file)
          ? new Set([multiOwner.get(file)!])
          : new Set(),
      basename: withoutExtension(path.basename(file))
    });

    for (const node of tokenLiteralNodes(sourceFile)) {
      if (!Node.isStringLiteral(node) &&
          !Node.isNoSubstitutionTemplateLiteral(node) &&
          !Node.isTemplateHead(node) &&
          !Node.isTemplateMiddle(node) &&
          !Node.isTemplateTail(node)) {
        continue;
      }

      const parts = literalParts(node);
      if (!parts) continue;

      const result = rewriter.rewrite(parts.text, node.getStartLineNumber());
      for (const issue of result.issues) {
        unresolved.push({ file: relative, ...toItem(issue) });
      }
      for (const item of result.reviews) {
        review.push({ file: relative, ...toItem(item) });
      }

      if (result.text !== parts.text) {
        node.replaceWithText(`${parts.prefix}${result.text}${parts.suffix}`);
      }
    }

    if (!copy) {
      applyImportRewrites(sourceFile, file, copies, unresolved, relative);
    }

    const updated = sourceFile.getFullText();
    if (updated !== original) output.set(file, updated);
  }

  for (const file of discoverFiles(cwd, STYLESHEET_EXTENSIONS)) {
    if (isExcludedStylesheet(file)) continue;
    const original = fs.readFileSync(file, "utf8");
    contents.set(file, original);
    const relative = relativeFile(cwd, finalPath(file));
    const result = rewriteCssTokens(original, {
      rows: tokenRows,
      cssVariableRefs: getMapping().cssVariableRefs,
      readyComponents: readyNames,
      basename: path.basename(file, path.extname(file))
    });
    for (const issue of result.issues) {
      unresolved.push({ file: relative, ...toItem(issue) });
    }
    for (const item of result.reviews) {
      review.push({ file: relative, ...toItem(item) });
    }
    if (result.text !== original) output.set(file, result.text);
  }

  if (plan.moves.size > 0 || plan.renames.size > 0) {
    const rewriteProject = new Project({
      useInMemoryFileSystem: true,
      compilerOptions: {
        allowJs: true,
        jsx: ts.JsxEmit.ReactJSX,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler
      }
    });
    for (const file of files) {
      const current = output.get(file) ?? contents.get(file) ?? "";
      const next = rewriteImports(rewriteProject, file, current, plan);
      if (next !== current) output.set(file, next);
    }
  }

  const cssPlan = await planCss({
    cwd,
    answers: {
      css: options.answers?.css === true,
      compat: options.answers?.compat === true
    },
    read: (file) => output.get(file) ?? fs.readFileSync(file, "utf8")
  });
  // A stylesheet the CSS plan changes already includes its token rewrite.
  for (const file of cssPlan.writes.keys()) output.delete(file);

  const changedSet = new Set(output.keys());
  for (const file of plan.moves.keys()) changedSet.add(file);
  const changedFiles = [
    ...new Set([
      ...[...changedSet].map((file) => relativeFile(cwd, finalPath(file))),
      ...[...created.keys()].map((file) => relativeFile(cwd, file)),
      ...cssPlan.outcome.changedFiles,
      ...cssPlan.outcome.written
    ])
  ].sort();

  let diff = "";
  for (const [file, updated] of [...output.entries()].sort(([a], [b]) =>
    a.localeCompare(b)
  )) {
    diff += createTwoFilesPatch(
      `a/${relativeFile(cwd, file)}`,
      `b/${relativeFile(cwd, finalPath(file))}`,
      contents.get(file) ?? "",
      updated
    );
    if (!diff.endsWith("\n")) diff += "\n";
  }
  for (const [file, content] of [...created.entries()].sort(([a], [b]) =>
    a.localeCompare(b)
  )) {
    diff += createTwoFilesPatch("/dev/null", `b/${relativeFile(cwd, file)}`, "", content);
    if (!diff.endsWith("\n")) diff += "\n";
  }

  for (const [file, updated] of [...cssPlan.writes.entries()].sort(([a], [b]) =>
    a.localeCompare(b)
  )) {
    const original = cssPlan.originals.get(file);
    diff += createTwoFilesPatch(
      original === undefined ? "/dev/null" : `a/${relativeFile(cwd, file)}`,
      `b/${relativeFile(cwd, file)}`,
      original ?? "",
      updated
    );
    if (!diff.endsWith("\n")) diff += "\n";
  }

  const sortedReview = sortItems(review).map((item) => ({ ...item, label: "decide" as const }));
  const byFile = (a: PlannedComponent, b: PlannedComponent) => a.file.localeCompare(b.file);
  for (const group of Object.values(planned)) group.sort(byFile);
  const recommendCompat =
    planned.customised.length > 0 ||
    planned.removed.length > 0 ||
    planned.renamed.some((entry) => !entry.pristine) ||
    unresolved.length > 0;
  const projectTokens = findProjectTokens(contents);
  const migratePlan: MigratePlan = {
    components: planned,
    mainStylesheet: cssPlan.outcome.mainStylesheet,
    projectTokens,
    recommendCompat,
    hasFollowUp: recommendCompat || review.length > 0 || projectTokens.length > 0
  };
  const sortedUnresolved = sortItems(unresolved).map((item) => ({ ...item, label: "fix" as const }));
  const sortedReplaced = [...replaced].sort();
  const sortedRenamed = [...renamed].sort((a, b) => a.from.localeCompare(b.from));

  const moved = [...plan.moves].map(
    ([from, to]) => `${relativeFile(cwd, from)} -> ${relativeFile(cwd, to)}`
  );

  if (!dryRun) {
    for (const [file, updated] of output) {
      if (!plan.moves.has(file)) fs.writeFileSync(file, updated);
    }
    applyMoves(plan, output);
    for (const [file, content] of created) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, content);
    }
    applyCssPlan(cssPlan);
    await setRegistryVersion(cwd, "3.1");
  }

  return {
    plan: migratePlan,
    changedFiles,
    diff,
    report: {
      review: sortedReview,
      unresolved: sortedUnresolved,
      replaced: sortedReplaced,
      renamed: sortedRenamed
    },
    css: cssPlan.outcome,
    moved: [...plan.moves]
      .map(([from, to]) => ({ from: relativeFile(cwd, from), to: relativeFile(cwd, to) }))
      .sort((a, b) => a.from.localeCompare(b.from)),
    output: buildOutput(
      moved,
      dryRun,
      changedFiles,
      sortedReplaced,
      sortedRenamed,
      sortedReview,
      sortedUnresolved,
      cssPlan.outcome
    )
  };
}

function toItem(issue: TokenIssue | Item): Pick<Item, "line" | "message"> {
  return { line: issue.line, message: issue.message };
}

function applyImportRewrites(
  sourceFile: SourceFile,
  importer: string,
  copies: Map<string, CopyInfo>,
  unresolved: Item[],
  relative: string
): void {
  const bindings = collectBindings(sourceFile, importer, copies);

  for (const binding of bindings) {
    if (binding.kept) {
      reportKeptUsage(sourceFile, binding, unresolved, relative);
    }
  }

  for (const binding of bindings) {
    if (binding.kept) continue;
    const { codemod } = binding.component;
    const removal = codemod.removed;

    if (removal) {
      const replace = removal.replaceWith
        ? ` Use \`${removal.replaceWith}\` instead.`
        : "";
      unresolved.push({
        file: relative,
        line: binding.specifier.getStartLineNumber(),
        message:
          removal.message ??
          `\`${binding.imported}\` was removed in v3.1.${replace}`
      });

      for (const kind of JSX_TAG_KINDS) {
        for (const element of sourceFile.getDescendantsOfKind(kind)) {
          if (element.getTagNameNode().getText() !== binding.local) continue;
          unresolved.push({
            file: relative,
            line: element.getStartLineNumber(),
            message: `\`<${binding.local}>\` is from \`${binding.component.name}\`, which was removed in v3.1.${
              removal.replaceWith
                ? ` Recompose with \`${removal.replaceWith}\`.`
                : ""
            }`
          });
        }
      }
      continue;
    }

    if (codemod.elements.includes(binding.imported)) {
      const rules: PropRule[] = codemod.propRules;
      for (const kind of JSX_TAG_KINDS) {
        for (const element of sourceFile.getDescendantsOfKind(kind)) {
          if (element.getTagNameNode().getText() !== binding.local) continue;
          applyPropRulesToElement(element, rules, (message, line) => {
            unresolved.push({ file: relative, line, message });
          });
        }
      }
    }

    if (codemod.calls.includes(binding.imported)) {
      const rules: PropRule[] = codemod.propRules;
      for (const call of sourceFile.getDescendantsOfKind(
        SyntaxKind.CallExpression
      )) {
        if (call.getExpression().getText() !== binding.local) continue;
        const [first] = call.getArguments();
        if (!first || !Node.isObjectLiteralExpression(first)) continue;
        applyPropRulesToObject(first, rules, (message, line) => {
          unresolved.push({ file: relative, line, message });
        });
      }
    }
  }

  for (const binding of bindings) {
    if (binding.kept || binding.component.codemod.removed) continue;
    const message = binding.component.codemod.reportExports?.[binding.imported];
    if (message === undefined) continue;

    let reported = false;
    for (const kind of JSX_TAG_KINDS) {
      for (const element of sourceFile.getDescendantsOfKind(kind)) {
        if (element.getTagNameNode().getText() !== binding.local) continue;
        unresolved.push({
          file: relative,
          line: element.getStartLineNumber(),
          message
        });
        reported = true;
      }
    }
    if (!reported) {
      unresolved.push({
        file: relative,
        line: binding.specifier.getStartLineNumber(),
        message
      });
    }
  }

  for (const binding of bindings) {
    if (binding.kept || binding.component.codemod.removed) continue;
    const next = binding.component.codemod.renameExports[binding.imported];
    if (next === undefined) continue;

    const alias = binding.specifier.getAliasNode();
    if (alias) {
      binding.specifier.setName(next);
      continue;
    }

    binding.specifier.setName(next);
    for (const identifier of sourceFile.getDescendantsOfKind(
      SyntaxKind.Identifier
    )) {
      if (identifier.getText() === binding.local) {
        identifier.replaceWithText(next);
      }
    }
  }
}

/**
 * A customised copy stays at the v3.0 API, so its call sites must not move to
 * the v3.1 API: leave them as they are and report each import that v3.1 would
 * have changed.
 */
function reportKeptUsage(
  sourceFile: SourceFile,
  binding: Binding,
  unresolved: Item[],
  relative: string
): void {
  const { codemod, name } = binding.component;
  const v31Changes =
    binding.imported in codemod.renameExports ||
    codemod.elements.includes(binding.imported) ||
    codemod.calls.includes(binding.imported) ||
    codemod.reportExports?.[binding.imported] !== undefined;
  if (!v31Changes) return;
  const next = codemod.renameExports[binding.imported];
  const rename = next === undefined ? "" : ` (\`${next}\` in v3.1)`;
  unresolved.push({
    file: relative,
    line: binding.specifier.getStartLineNumber(),
    message: `\`${binding.imported}\`${rename} comes from your customised ${name} copy, which was kept at the v3.0 API: call sites were not rewritten. Port the copy to v3.1, then update these usages.`
  });
}
