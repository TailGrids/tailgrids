import fs from "node:fs/promises";
import path from "node:path";
import {
  REGISTRY_RAW_BASE_URLS,
  type RegistryVersion
} from "../constants/urls.js";

export type { RegistryVersion };

export const REGISTRY_OVERRIDE_ENV = "TAILGRIDS_REGISTRY_V3_1";
/** Same override for the v3.0 source (used by `migrate` for the pristine reference copies). */
export const REGISTRY_OVERRIDE_ENV_V3_0 = "TAILGRIDS_REGISTRY_V3_0";

const joinUrl = (base: string, rel: string) =>
  `${base.replace(/\/+$/, "")}/${rel.replace(/^\/+/, "")}`;

async function download(url: string): Promise<string> {
  const response = await fetch(url, { headers: { "User-Agent": "Tailgrids CLI" } });
  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${url}: ${response.status} ${response.statusText}`
    );
  }
  return response.text();
}

/** Read a component file (path relative to the version base, e.g. `/button.tsx`). */
export async function readRegistryFile(
  version: RegistryVersion,
  relativePath: string
): Promise<string> {
  const override =
    version === "3.1"
      ? process.env[REGISTRY_OVERRIDE_ENV]
      : process.env[REGISTRY_OVERRIDE_ENV_V3_0];

  if (!override) {
    return download(joinUrl(REGISTRY_RAW_BASE_URLS[version], relativePath));
  }
  if (/^https?:\/\//.test(override)) {
    return download(joinUrl(override, relativePath));
  }
  if (path.isAbsolute(override)) {
    return fs.readFile(
      path.join(override, relativePath.replace(/^\/+/, "")),
      "utf-8"
    );
  }
  throw new Error(
    `${REGISTRY_OVERRIDE_ENV} must be an http(s) URL or an absolute path, got "${override}".`
  );
}
