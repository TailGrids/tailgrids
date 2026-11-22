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
  /**
   * Extra old prefixes that make the row component-namespaced at call sites.
   * Needed when a component was renamed but its old tokens kept the old name
   * (e.g. `toggle-active-background` for the component now called `switch`).
   */
  namespacedPrefixes?: string[];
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

export interface Codemod {
  ready: boolean;
  /**
   * Names that must all be exported by a copy for it to be detected.
   */
  detect: {
    exports: string[];
    /**
     * The v3 file basename to look for, when the component file was renamed
     * (`toggle.tsx` → `switch.tsx`). Defaults to the registry file's basename.
     */
    file?: string;
  };
  /** v3.1 registry source that replaces a pristine copy. */
  registryFile: string;
  /**
   * Further files installed with the component, for components composed of
   * several files. Each is detected and replaced independently, so a whole
   * pristine folder is upgraded.
   */
  files?: Array<{
    detect: { exports: string[]; file?: string };
    registryFile: string;
    pristineV3: string[];
  }>;
  pristineV3: string[];
  renameExports: Record<string, string>;
  elements: string[];
  calls: string[];
  /**
   * Exports that no longer exist. Importing one is reported as unresolved,
   * with this message explaining what replaced it.
   */
  removedExports?: Record<string, string>;
  propRules: PropRule[];
}

/** One file of a component: the top-level fields plus any `files[]` entries. */
export interface ComponentFile {
  detect: { exports: string[]; file?: string };
  registryFile: string;
  pristineV3: string[];
}

export function componentFiles(codemod: Codemod): ComponentFile[] {
  const primary: ComponentFile = {
    detect: codemod.detect,
    registryFile: codemod.registryFile,
    pristineV3: codemod.pristineV3
  };
  return [primary, ...(codemod.files ?? [])];
}

export interface ComponentRow {
  name: string;
  codemod?: Codemod;
}

export interface Mapping {
  tokens: TokenRow[];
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
