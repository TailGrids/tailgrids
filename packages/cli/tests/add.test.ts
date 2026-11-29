import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_THEME_PATH } from "../scripts/token-contract.ts";
import { REGISTRIES_V3_1 as REGISTRIES } from "../src/registries/v3-1.ts";
import { REGISTRY_OVERRIDE_ENV } from "../src/registry-source/index.ts";

const prompts = vi.hoisted(() => ({
  checkbox: vi.fn(),
  confirm: vi.fn()
}));
vi.mock("@inquirer/prompts", () => prompts);
vi.mock("../src/utils/installing-dependencies.ts", () => ({
  installDependencies: vi.fn()
}));

const UI_DIR = path.resolve(__dirname, "../../../apps/docs/src/registry/ui");
const THEME = fs.readFileSync(DEFAULT_THEME_PATH, "utf-8");

let project: string;
let cwd: string;
let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  cwd = process.cwd();
  project = fs.mkdtempSync(path.join(os.tmpdir(), "cli-add-"));
  process.chdir(project);
  prompts.checkbox.mockReset();
  prompts.confirm.mockReset().mockResolvedValue(true);

  // CSS variables only exist in the v3.1 list; read sources from this checkout.
  fs.writeFileSync(
    "tailgrids.config.json",
    JSON.stringify({ registryVersion: "3.1" })
  );
  vi.stubEnv(REGISTRY_OVERRIDE_ENV, UI_DIR);
  fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  process.chdir(cwd);
});

function scaffold(cssPath: string) {
  fs.writeFileSync(
    "package.json",
    JSON.stringify({ dependencies: { vite: "1.0.0" } })
  );
  fs.mkdirSync(path.dirname(cssPath), { recursive: true });
  fs.writeFileSync(cssPath, THEME);
}

async function runAdd(components: string[]) {
  const { handleAddCommand } = await import("../src/actions/add/index.ts");
  await handleAddCommand({ components });
}

function count(haystack: string, needle: string): number {
  return haystack.split(needle).length - 1;
}

const chartVars = REGISTRIES.find(r => r.id === "chart")!.cssVars!;
const sidebarVars = REGISTRIES.find(r => r.id === "sidebar")!.cssVars!;

describe("tailgrids add — component CSS variables", () => {
  it("writes the chart variables into the consumer stylesheet", async () => {
    scaffold("src/index.css");
    await runAdd(["chart"]);

    const css = fs.readFileSync("src/index.css", "utf-8");
    expect(css).toContain("--chart-1: oklch(");
    expect(css).toContain("--chart-5: oklch(");
    expect(css).toMatch(
      /@theme inline\s*{[^}]*--color-chart-1: var\(--chart-1\)/s
    );
    expect(css).toMatch(/\.dark\s*{[^}]*--chart-1:/s);
    // The theme tokens are still present; only additions were made.
    expect(css).toContain("--color-primary-foreground");
    expect(fs.existsSync("src/components/tailgrids/chart.tsx")).toBe(true);
  });

  it("writes the sidebar variables into the consumer stylesheet", async () => {
    scaffold("src/index.css");
    await runAdd(["sidebar"]);

    const css = fs.readFileSync("src/index.css", "utf-8");
    for (const key of Object.keys(sidebarVars.light!)) {
      expect(css).toContain(`--${key}:`);
    }
    expect(css).toMatch(
      /@theme inline\s*{[^}]*--color-sidebar: var\(--sidebar\)/s
    );
  });

  it("is idempotent: re-running add does not duplicate variables", async () => {
    scaffold("src/index.css");
    await runAdd(["chart"]);
    const first = fs.readFileSync("src/index.css", "utf-8");

    await runAdd(["chart"]);
    const second = fs.readFileSync("src/index.css", "utf-8");

    expect(second).toBe(first);
    // Each variable appears once per mode (:root and .dark).
    for (const key of Object.keys(chartVars.light!)) {
      expect(count(second, `--${key}:`)).toBe(2);
    }
    // Theme mappings appear once each.
    for (const key of Object.keys(chartVars.theme!)) {
      expect(count(second, `--${key}:`)).toBe(1);
    }
  });

  it("adds nothing for a component without CSS variables", async () => {
    scaffold("src/index.css");
    await runAdd(["button"]);
    expect(fs.readFileSync("src/index.css", "utf-8")).toBe(THEME);
  });
});
