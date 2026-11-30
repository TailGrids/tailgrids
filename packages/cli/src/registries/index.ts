import type { Registry } from "../types/registry.ts";
import { REGISTRIES_V3_0 } from "./v3-0.ts";
import { REGISTRIES_V3_1 } from "./v3-1.ts";

import type { RegistryVersion } from "../utils/project-config.js";
export type { RegistryVersion };

export function getRegistries(version: RegistryVersion): Registry[] {
  return version === "3.0" ? REGISTRIES_V3_0 : REGISTRIES_V3_1;
}

export { REGISTRIES_V3_0, REGISTRIES_V3_1 };
