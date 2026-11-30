import { REGISTRIES_V3_1 } from "./registries/v3-1.ts";

export type { Registry } from "./types/registry.ts";
export { getRegistries } from "./registries/index.ts";
export type { RegistryVersion } from "./registries/index.ts";

/** The v3.1 list. Use `getRegistries(version)` for a specific version. */
export const REGISTRIES = REGISTRIES_V3_1;
