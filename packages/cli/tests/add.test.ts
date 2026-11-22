import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_THEME_PATH } from "../scripts/token-contract.ts";
import { REGISTRIES } from "../src/registries.ts";

const prompts = vi.hoisted(() => ({
  checkbox: vi.fn(),
  confirm: vi.fn()
}));
vi.mock("@inquirer/prompts", () => prompts);
vi.mock("../src/utils/installing-dependencies.ts", () => ({
  installDependencies: vi.fn()
}));

const CORE_DIR = path.resolve(
  __dirname,
  "../../../apps/docs/src/registry/core"
);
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

  // Serve registry sources from this checkout instead of the network.
  fetchMock = vi.fn(async (url: string) => {
    const name = path.basename(url);
    const source = fs.readFileSync(path.join(CORE_DIR, name), "utf-8");
    return { ok: true, text: async () => source } as unknown as Response;
  });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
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
    expect(fs.existsSync("src/components/tailgrids/core/chart.tsx")).toBe(true);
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
