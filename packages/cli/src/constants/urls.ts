import type { RegistryVersion } from "../utils/project-config.js";
export type { RegistryVersion };

/** GitHub raw base per Registry version. Never overridden; see registry-source. */
export const REGISTRY_RAW_BASE_URLS: Readonly<Record<RegistryVersion, string>> =
  Object.freeze({
    "3.0":
      "https://raw.githubusercontent.com/TailGrids/tailgrids/refs/heads/main/apps/docs/src/registry/core",
    "3.1":
      "https://raw.githubusercontent.com/TailGrids/tailgrids/refs/heads/main/apps/docs/src/registry/ui"
  });
