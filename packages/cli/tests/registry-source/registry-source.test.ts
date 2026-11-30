import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { REGISTRY_RAW_BASE_URLS } from "../../src/constants/urls";
import { readRegistryFile } from "../../src/registry-source";

const ENV = "TAILGRIDS_REGISTRY_V3_1";
const V30 = "https://raw.githubusercontent.com/TailGrids/tailgrids/refs/heads/main/apps/docs/src/registry/core";
const V31 = "https://raw.githubusercontent.com/TailGrids/tailgrids/refs/heads/main/apps/docs/src/registry/ui";

const okResponse = (body: string) =>
  ({ ok: true, status: 200, statusText: "OK", text: async () => body }) as Response;

describe("readRegistryFile", () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    delete process.env[ENV]; delete process.env.TAILGRIDS_REGISTRY_V3_0;
    fetchMock = vi.fn(async () => okResponse("remote"));
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    delete process.env[ENV]; delete process.env.TAILGRIDS_REGISTRY_V3_0;
    vi.unstubAllGlobals();
  });

  it("exposes the GitHub base per version", () => {
    expect(REGISTRY_RAW_BASE_URLS).toEqual({ "3.0": V30, "3.1": V31 });
  });

  it("3.0 uses the core base even when the override is set", async () => {
    process.env[ENV] = "http://localhost:9999";
    await expect(readRegistryFile("3.0", "/button.tsx")).resolves.toBe("remote");
    expect(fetchMock.mock.calls[0][0]).toBe(`${V30}/button.tsx`);
  });

  it("3.1 without override uses the ui base", async () => {
    await readRegistryFile("3.1", "/combobox/item.tsx");
    expect(fetchMock.mock.calls[0][0]).toBe(`${V31}/combobox/item.tsx`);
  });

  it("3.1 with absolute path override reads from disk without network", async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "tg-reg-"));
    await fs.mkdir(path.join(dir, "combobox"));
    await fs.writeFile(path.join(dir, "combobox", "a.tsx"), "local", "utf-8");
    process.env[ENV] = dir;
    await expect(readRegistryFile("3.1", "/combobox/a.tsx")).resolves.toBe("local");
    expect(fetchMock).not.toHaveBeenCalled();
    await fs.rm(dir, { recursive: true });
  });

  it("3.1 with http override downloads from it", async () => {
    process.env[ENV] = "http://localhost:4000/reg/";
    await readRegistryFile("3.1", "/button.tsx");
    expect(fetchMock.mock.calls[0][0]).toBe("http://localhost:4000/reg/button.tsx");
  });

  it("3.1 with relative override throws", async () => {
    process.env[ENV] = "./fixtures";
    await expect(readRegistryFile("3.1", "/button.tsx")).rejects.toThrow(ENV);
  });

  it("throws on a failed download", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 404, statusText: "Not Found" } as Response);
    await expect(readRegistryFile("3.0", "/x.tsx")).rejects.toThrow(/404/);
  });

  it("never mutates the GitHub constants", async () => {
    process.env[ENV] = "http://localhost:4000";
    await readRegistryFile("3.1", "/button.tsx");
    expect(REGISTRY_RAW_BASE_URLS["3.1"]).toBe(V31);
    expect(REGISTRY_RAW_BASE_URLS["3.0"]).toBe(V30);
  });
});
