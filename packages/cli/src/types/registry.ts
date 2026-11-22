/**
 * CSS variables a component needs in the consumer's stylesheet, in shadcn's
 * shape: `theme` entries are written to `@theme inline` (as `--<key>`),
 * `light` to `:root` and `dark` to `.dark`.
 */
export type RegistryCssVars = {
  theme?: Record<string, string>;
  light?: Record<string, string>;
  dark?: Record<string, string>;
};

export type Registry = {
  id: string;
  name: string;
  description: string;
  type: "component" | "block";
  files: {
    type: "core";
    path: string;
    targetPath?: string;
  }[];
  dependencies?: string[];
  devDependencies?: string[];
  /**
   * IDs of other components that are required by this component
   */
  requires?: string[];
  /**
   * CSS variables written into the consumer's stylesheet when the component
   * is added (used by sidebar and chart).
   */
  cssVars?: RegistryCssVars;
  /**
   * Example Counts for each component
   */
  exampleCount?: number;
};
