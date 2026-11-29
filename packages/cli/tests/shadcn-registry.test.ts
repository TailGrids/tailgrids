import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { REGISTRY_RAW_BASE_URLS } from "../src/constants/urls.ts";

const ROOT = resolve(import.meta.dirname, "../../../apps/docs");
const UI_DIR = resolve(ROOT, "src/registry/ui");

describe("shadcn registry.json", () => {
  const registry = JSON.parse(
    readFileSync(resolve(ROOT, "public/r/registry.json"), "utf8")
  );
  const urls: string[] = registry.items.flatMap((i: any) =>
    i.files.map((f: any) => f.path)
  );

  it("has file URLs", () => {
    expect(urls.length).toBeGreaterThan(0);
  });

  it("every URL starts with the v3.1 base and ends in a file in registry/ui", () => {
    const base = REGISTRY_RAW_BASE_URLS["3.1"];
    for (const url of urls) {
      expect(url.startsWith(base + "/")).toBe(true);
      const rel = url.slice(base.length);
      expect(existsSync(resolve(UI_DIR, "." + rel)), url).toBe(true);
    }
  });
});
