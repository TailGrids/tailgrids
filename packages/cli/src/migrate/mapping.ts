import mappingJson from "../../../../docs/specs/v3.1-mapping/mapping.json" with {
  type: "json"
};

export type Automation = "auto" | "auto-review" | "manual";
export type OpacitySuffix = "carries" | "manual-if-present";

export interface TokenRow {
  old: string;
  usedBy: string[];
  to: string;
  byPrefix: Record<string, string>;
  contextOverrides: Record<string, Record<string, string>>;
  opacitySuffix: OpacitySuffix;
  automation: Automation;
  /**
   * `"manual"`: outside a copy of a component in `usedBy` the row only
   * reports, because its `to` describes a component-specific role
   * (`primary-400` → focus-ring tint) rather than a general colour.
   */
  outsideCopy?: "manual";
  reason?: string;
}

export type Condition = string | boolean | Array<string | boolean>;

export type PropOp =
  | { rename: { from: string; to: string } }
  | { set: Record<string, string | boolean> }
  | { remove: string[] }
  | { map: { prop: string; values: Record<string, string> } }
  | { report: string }
  /** Moves a JSX prop's value into the element's children (`label` → children). */
  | { toChildren: string };

export interface PropRule {
  when?: Record<string, Condition>;
  do?: PropOp[];
}

export interface RemovedComponent {
  /** Registry component that replaces it, if any (e.g. `dialog` for `modal`). */
  replaceWith?: string;
  /** Report message. Defaults to a generated "removed" message. */
  message?: string;
}

/**
 * The component continues in v3.1 under another name (Toggle → Switch). Call
 * sites are rewritten with `renameExports` / `propRules` and imports are
 * repointed at the new file.
 */
export interface RenamedComponent {
  /** v3.1 registry component name (`switch`). */
  component: string;
  /** v3.1 registry file written next to the old copy (`switch.tsx`). */
  registryFile: string;
}

export interface Codemod {
  ready: boolean;
  /**
   * A file is a copy when every `exports` name is exported and every
   * `absentExports` name is not. `absentExports` lets a component whose v3
   * export names survive the v3.1 rework (e.g. `AlertDialog`) use a v3.1-only
   * part as the marker, so a migrated copy is never detected again.
   */
  detect: { exports: string[]; absentExports?: string[] };
  registryFile: string;
  /**
   * The component no longer ships. Copies are detected and reported instead of
   * replaced; no registry source is needed.
   */
  removed?: RemovedComponent;
  renamed?: RenamedComponent;
  pristineV3: string[];
  renameExports: Record<string, string>;
  reportExports?: Record<string, string>;
  elements: string[];
  calls: string[];
  propRules: PropRule[];
}

export interface PartRow {
  old: string;
  new: string;
  note: string;
}

export interface PropRow {
  old: string;
  new: string;
  values: Record<string, string>;
  automation: Automation;
  note: string;
}

export interface ComponentRow {
  name: string;
  automation: string;
  notes?: string;
  parts?: PartRow[];
  props?: PropRow[];
  removedProps?: Array<{ prop: string; reason: string }>;
  codemod?: Codemod;
}

export interface CssVariableRef {
  ref: string;
  to: string;
  automation: Automation;
  usedBy?: string[];
  reason: string;
}

export interface ThemeDependency {
  item: string;
  to: string;
  automation: Automation;
  reason: string;
}

export interface MigrationCaveat {
  title: string;
  components: string[];
  report: string;
  text: string;
}

export interface Decision {
  id: string;
  title: string;
  answer: string;
}

export interface Conventions {
  placeholders: Record<string, string>;
  variantHandling: string;
  opacity: string;
  automation: Record<string, string>;
  contextOverrides: string;
}

export interface Mapping {
  conventions: Conventions;
  tokens: TokenRow[];
  cssVariableRefs: CssVariableRef[];
  nonColorThemeDeps: ThemeDependency[];
  components: ComponentRow[];
  decisions: Decision[];
  migrationCaveats: MigrationCaveat[];
  /**
   * Every custom property the v3.0 Tailgrids theme stylesheet declared, in its
   * `@theme` form (`--color-primary-500`, `--border-color-base-50`,
   * `--shadow-xs`). Source: the v3.0 CLI templates `themes/default.css` and
   * `themes/dark.css`.
   */
  themeTokens: string[];
}

export interface ReadyComponent {
  name: string;
  codemod: Codemod;
}

const mapping = mappingJson as unknown as Mapping;

export function getMapping(): Mapping {
  return mapping;
}

export function getReadyComponents(): ReadyComponent[] {
  const result: ReadyComponent[] = [];
  for (const component of mapping.components) {
    if (component.codemod?.ready) {
      result.push({ name: component.name, codemod: component.codemod });
    }
  }
  return result;
}

/** `switch` → `Switch`, `alert-dialog` → `Alert Dialog`. */
export function displayName(component: string): string {
  return component
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export interface RenamedEntry {
  /** display names, e.g. `Toggle` → `Switch` */
  from: string;
  to: string;
}

export interface RemovedEntry {
  /** display name, e.g. `Modal` */
  name: string;
  /** display name of the replacement, e.g. `Dialog` */
  replaceWith?: string;
}

/** Components that continue in v3.1 under another name. */
export function getRenamedComponents(): RenamedEntry[] {
  return getReadyComponents()
    .filter((c) => c.codemod.renamed)
    .map((c) => ({ from: displayName(c.name), to: displayName(c.codemod.renamed!.component) }));
}

/** Components that no longer ship in v3.1. */
export function getRemovedComponents(): RemovedEntry[] {
  return getReadyComponents()
    .filter((c) => c.codemod.removed)
    .map((c) => {
      const replaceWith = c.codemod.removed!.replaceWith;
      return {
        name: displayName(c.name),
        ...(replaceWith ? { replaceWith: displayName(replaceWith) } : {})
      };
    });
}

/** What to do about a removed component, for the summary: `rebuild with dialog` or `no v3.1 replacement`. */
export function getRemovedHint(component: string): string {
  const replaceWith = getReadyComponents().find((c) => c.name === component)?.codemod.removed
    ?.replaceWith;
  return replaceWith ? `rebuild with ${replaceWith}` : "no v3.1 replacement";
}

export function getTokenRows(): TokenRow[] {
  return mapping.tokens;
}

/**
 * Names of the v3.0 Tailgrids theme declarations, in both forms a project
 * declares them: the `@theme` form (`--color-primary-500`) and the raw form
 * its value points at (`--primary-500`). Names without the `--color-` prefix
 * (`--border-color-base-50`, `--shadow-xs`) have one form.
 */
export function getThemeTokenNames(): Set<string> {
  const names = new Set<string>();
  const add = (name: string) => {
    names.add(name);
    if (name.startsWith("--color-")) names.add(`--${name.slice("--color-".length)}`);
  };
  for (const name of mapping.themeTokens) add(name);
  return names;
}
