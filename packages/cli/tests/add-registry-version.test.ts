import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { REGISTRY_OVERRIDE_ENV } from "../src/registry-source/index.ts";
import { getDefaultTargetPath } from "../src/utils/index.ts";

const prompts = vi.hoisted(() => ({ checkbox: vi.fn(), confirm: vi.fn() }));
vi.mock("@inquirer/prompts", () => prompts);
vi.mock("../src/utils/installing-dependencies.ts", () => ({
  installDependencies: vi.fn()
}));

const UI_DIR = path.resolve(__dirname, "../../../apps/docs/src/registry/ui");
const HINT = "npx @tailgrids/cli@latest migrate";

let project: string;
let cwd: string;
let fetchMock: ReturnType<typeof vi.fn>;
let logSpy: ReturnType<typeof vi.spyOn>;
let infoSpy: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  cwd = process.cwd();
  // vitest.config points the v3.0 source at the monorepo; this suite fetches it
  delete process.env.TAILGRIDS_REGISTRY_V3_0;
  project = fs.realpathSync(
    fs.mkdtempSync(path.join(os.tmpdir(), "cli-addv-"))
  );
  process.chdir(project);
  prompts.checkbox.mockReset();
  prompts.confirm.mockReset().mockResolvedValue(true);
  fetchMock = vi.fn(
    async (url: string) =>
      ({ ok: true, text: async () => `// from ${url}` }) as unknown as Response
  );
  vi.stubGlobal("fetch", fetchMock);
  logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  process.chdir(cwd);
});

const output = () =>
  [...logSpy.mock.calls, ...infoSpy.mock.calls].flat().join("\n");

async function runAdd(components: string[]) {
  const { handleAddCommand } = await import("../src/actions/add/index.ts");
  await handleAddCommand({ components });
}

function config(version?: string) {
  fs.writeFileSync(
    "tailgrids.config.json",
    JSON.stringify(version ? { registryVersion: version } : {})
  );
}

function pickerValues(): string[] {
  return prompts.checkbox.mock.calls[0][0].choices.map(
    (c: { value: string }) => c.value
  );
}

describe("getDefaultTargetPath", () => {
  const sourcePath = "/button.tsx";
  it("v3.1 has no subfolder", () => {
    expect(
      getDefaultTargetPath({ type: "core", sourcePath, version: "3.1" })
    ).toBe(path.join(process.cwd(), "components/tailgrids/button.tsx"));
    expect(
      getDefaultTargetPath({
        type: "core",
        sourcePath,
        version: "3.1",
        srcExists: true
      })
    ).toBe(path.join(process.cwd(), "src/components/tailgrids/button.tsx"));
  });
  it("v3.0 (and default) uses core/", () => {
    const expected = path.join(
      process.cwd(),
      "components/tailgrids/core/button.tsx"
    );
    expect(
      getDefaultTargetPath({ type: "core", sourcePath, version: "3.0" })
    ).toBe(expected);
    expect(getDefaultTargetPath({ type: "core", sourcePath })).toBe(expected);
    expect(
      getDefaultTargetPath({
        type: "core",
        sourcePath,
        version: "3.0",
        srcExists: true
      })
    ).toBe(
      path.join(process.cwd(), "src/components/tailgrids/core/button.tsx")
    );
  });
});

describe("tailgrids add by registry version", () => {
  it("v3.0 config: fetches from core base, lists toggle/overlay, hints once", async () => {
    config("3.0");
    prompts.checkbox.mockResolvedValue(["button", "badge"]);
    await runAdd([]);

    const ids = pickerValues();
    expect(ids).toContain("toggle");
    expect(ids).toContain("overlay");
    expect(ids).not.toContain("switch");
    expect(fetchMock.mock.calls[0][0]).toMatch(/registry\/core\/button\.tsx$/);
    expect(fs.existsSync("components/tailgrids/core/button.tsx")).toBe(true);
    expect(output().split(HINT).length - 1).toBe(1);
    expect(fs.readFileSync("tailgrids.config.json", "utf-8")).toBe(
      JSON.stringify({ registryVersion: "3.0" })
    );
  });

  it("no config file behaves as v3.0", async () => {
    await runAdd(["button"]);
    expect(fs.existsSync("components/tailgrids/core/button.tsx")).toBe(true);
    expect(output()).toContain(HINT);
    expect(fs.existsSync("tailgrids.config.json")).toBe(false);
  });

  it("v3.0 with src/ installs under src/components/tailgrids/core", async () => {
    fs.mkdirSync("src");
    await runAdd(["button"]);
    expect(fs.existsSync("src/components/tailgrids/core/button.tsx")).toBe(
      true
    );
  });

  it("v3.1 config: reads override path, lists switch, no hint", async () => {
    config("3.1");
    vi.stubEnv(REGISTRY_OVERRIDE_ENV, UI_DIR);
    prompts.checkbox.mockResolvedValue(["button"]);
    await runAdd([]);

    const ids = pickerValues();
    expect(ids).toContain("switch");
    expect(ids).not.toContain("toggle");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(fs.readFileSync("components/tailgrids/button.tsx", "utf-8")).toBe(
      fs.readFileSync(path.join(UI_DIR, "button.tsx"), "utf-8")
    );
    expect(fs.existsSync("components/tailgrids/core")).toBe(false);
    expect(output()).not.toContain(HINT);
  });

  it("v3.1 with src/ installs under src/components/tailgrids", async () => {
    config("3.1");
    fs.mkdirSync("src");
    vi.stubEnv(REGISTRY_OVERRIDE_ENV, UI_DIR);
    await runAdd(["button"]);
    expect(fs.existsSync("src/components/tailgrids/button.tsx")).toBe(true);
  });
});
