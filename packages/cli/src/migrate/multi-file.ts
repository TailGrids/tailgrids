/**
 * Components whose copy is several files in one folder: the spinner set and the
 * `combobox/` folder. `migrate` detects each as one copy, owning every file of
 * the folder that exists, and the hand-off folder gives it one wave-1 ticket.
 *
 * The hashes are `hashNormalised` of the released registry sources, so a file
 * can be called changed or unchanged without downloading anything.
 */
export interface MultiFileSet {
  /** mapping component name */
  component: string;
  /** folder name the copy lives in (`components/tailgrids/<folder>/`) */
  folder: string;
  /** file that anchors the copy; the set is detected through it */
  anchor: string;
  /** exports the anchor must have for the folder to count as a copy */
  anchorExports: string[];
  /** the registry files, relative to the folder; both registry versions use the same names */
  files: string[];
  /** hashNormalised of each file in v3.0 */
  v30: Record<string, string>;
  /** hashNormalised of each file in v3.1 */
  v31: Record<string, string>;
}

export const MULTI_FILE_SETS: MultiFileSet[] = [
  {
    component: "spinner",
    folder: "spinner",
    anchor: "index.tsx",
    anchorExports: ["Spinner"],
    files: ["index.tsx", "default.tsx", "dotted.tsx", "dotted-round.tsx"],
    v30: {
      "index.tsx": "1486c0d89f783a8085472197e027d8345d43235044917a8fb47f4139dbbd058e",
      "default.tsx": "9be276d66d62b8520076a8d6026997630c6376c52920b0621cc7a6c9bfb30eb8",
      "dotted.tsx": "e79244cf7b28e6a6851fcff10a15b8287922b92abf05a233a1b281c1c92d88eb",
      "dotted-round.tsx": "4b832490df2da177a2e53db18287fe817985733c9f2d8f2a2957a4582e7e2618"
    },
    v31: {
      "index.tsx": "29c1bb36597a67b55928d93f61799361e396d0726973330e1bb6cccd761ecdc9",
      "default.tsx": "8789034e59b6b5934ffc4c52f04446041f52141bb762cabc7bdfbf6dd95ac2b5",
      "dotted.tsx": "9274b78910798bfb7b8c86ff8ccc2123812415439367d338a1ba586754331873",
      "dotted-round.tsx": "824483c41df05df39697475f4f1c616ece8c80d7969f1af1a3f98667e71e93e5"
    }
  },
  {
    component: "combobox",
    folder: "combobox",
    anchor: "combobox.tsx",
    anchorExports: ["ComboboxInputWrapper"],
    files: ["combobox.tsx", "multi-combobox.tsx", "index.ts"],
    v30: {
      "combobox.tsx": "6c5be0d38af387b82bdbf5e8ea18e86c98bd0b8d1f8b3d63a330d673c8f1e780",
      "multi-combobox.tsx": "02b46074ae6840d7f4b3f73b93da975805352a34b1edd2dd68ef3fc2d9179146",
      "index.ts": "2c431ed18f7d2a59760dcc9f7c3e6bf4dc392cb577268987d41f25ea91b5f9cb"
    },
    v31: {
      "combobox.tsx": "fb308267f3cd65cf2e2991ea730ac2e4d1f5c996cb55e7f1817dd4e1c3734ca9",
      "multi-combobox.tsx": "238c2bcc99c0e7f9cac9225232c0048192d4c2d6233af00fd7fe5ef523db813b",
      "index.ts": "2c431ed18f7d2a59760dcc9f7c3e6bf4dc392cb577268987d41f25ea91b5f9cb"
    }
  }
];

export const getMultiFileSet = (component: string) =>
  MULTI_FILE_SETS.find((set) => set.component === component);
