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
  reason?: string;
}

/**
 * A utility class written with an arbitrary CSS variable value, e.g.
 * `bg-(--border-color-base-200)` or `border-[var(--color-primary-500)]`.
 * `to` names the replacement token as a variable (`var(--border)`), and the
 * codemod re-emits it under the matched utility prefix (`bg-border`).
 */
export interface VarRefRow {
  ref: string;
  to: string;
  automation: Automation;
  usedBy: string[];
  reason?: string;
}

export type Condition = string | boolean | Array<string | boolean>;

export type PropOp =
  | { rename: { from: string; to: string } }
  | { set: Record<string, string | boolean> }
  | { remove: string[] }
  | { map: { prop: string; values: Record<string, string> } }
  | { report: string };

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
  pristineV3: string[];
  /**
   * For components whose v3 copy had a default export: the exported name a
   * default import binds to, so `import OtpInput from "…"` resolves to that
   * element. Omitted for named-export components.
   */
  defaultExport?: string;
  renameExports: Record<string, string>;
  reportExports?: Record<string, string>;
  elements: string[];
  calls: string[];
  propRules: PropRule[];
  /** Imported names that no longer exist; each is reported once per JSX use. */
}

export interface ComponentRow {
  name: string;
  codemod?: Codemod;
}

export interface Mapping {
  tokens: TokenRow[];
  cssVariableRefs: VarRefRow[];
  components: ComponentRow[];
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

export function getTokenRows(): TokenRow[] {
  return mapping.tokens;
}

export function getVarRefRows(): VarRefRow[] {
  return mapping.cssVariableRefs ?? [];
}
