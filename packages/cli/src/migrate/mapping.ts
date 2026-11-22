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
  detect: { exports: string[] };
  registryFile: string;
  pristineV3: string[];
  renameExports: Record<string, string>;
  elements: string[];
  calls: string[];
  propRules: PropRule[];
  /** Imported names that no longer exist; each is reported once per JSX use. */
  removedParts?: Record<string, string>;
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
