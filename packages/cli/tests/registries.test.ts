import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { REGISTRIES, getRegistries } from "../src/registries.ts";

const REGISTRY_ROOT = resolve(import.meta.dirname, "../../../apps/docs/src/registry");

describe("getRegistries", () => {
  it("v3.0 matches the checked-in snapshot of main's list (paths relative to the version folder)", () => {
    const snapshot = JSON.parse(
      readFileSync(
        resolve(import.meta.dirname, "fixtures/registries/v3-0.snapshot.json"),
        "utf8"
      )
    );
    expect(JSON.parse(JSON.stringify(getRegistries("3.0")))).toEqual(snapshot);
  });

  it("v3.0 and v3.1 lists differ (switch is v3.1 only; overlay is v3.0 only)", () => {
    const ids30 = getRegistries("3.0").map((r) => r.id);
    const ids31 = getRegistries("3.1").map((r) => r.id);
    expect(ids30).toContain("overlay");
    expect(ids31).not.toContain("overlay");
    expect(ids31).toContain("switch");
    expect(ids30).not.toContain("switch");
  });

  it("v3.1 installs flat: no file targets a core/ folder", () => {
    const core = getRegistries("3.1").flatMap((r) =>
      r.files.filter((f) => f.targetPath?.startsWith("/core/")).map((f) => f.targetPath)
    );
    expect(core).toEqual([]);
  });

  it("REGISTRIES is the v3.1 list", () => {
    expect(REGISTRIES).toBe(getRegistries("3.1"));
  });

  it.each([
    ["3.0", "core"],
    ["3.1", "ui"]
  ] as const)("every v%s path exists under registry/%s", (version, folder) => {
    const missing = getRegistries(version).flatMap((r) =>
      r.files
        .filter((f) => !f.path.startsWith("/core/"))
        .map((f) => f.path)
        .filter((p) => !existsSync(resolve(REGISTRY_ROOT, folder + p)))
    );
    expect(missing).toEqual([]);
  });

  it("no path keeps the /core/ prefix", () => {
    for (const v of ["3.0", "3.1"] as const)
      for (const r of getRegistries(v))
        for (const f of r.files) expect(f.path.startsWith("/core/")).toBe(false);
  });
});
