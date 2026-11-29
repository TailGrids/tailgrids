import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_COMPAT_PATH,
  DEFAULT_THEME_PATH
} from "../scripts/token-contract.ts";
import { copyTemplates } from "../scripts/copy-templates.ts";

const prompts = vi.hoisted(() => ({
  select: vi.fn(),
  input: vi.fn(),
  confirm: vi.fn()
}));
vi.mock("@inquirer/prompts", () => prompts);
vi.mock("../src/utils/installing-dependencies.ts", () => ({
  installDependencies: vi.fn()
}));

const dist = vi.hoisted(() => ({ dir: "" }));
vi.mock("../src/utils/get-dirname.ts", () => ({
  getDirname: () => dist.dir
}));

const canonical = fs.readFileSync(DEFAULT_THEME_PATH, "utf-8");
const srcTemplates = path.resolve(__dirname, "../src/templates");

let project: string;
let cwd: string;

beforeEach(async () => {
  cwd = process.cwd();
  dist.dir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-dist-"));
  await copyTemplates(srcTemplates, path.join(dist.dir, "templates"));
  project = fs.mkdtempSync(path.join(os.tmpdir(), "cli-project-"));
  process.chdir(project);
  prompts.select.mockReset();
  prompts.input.mockReset().mockImplementation(async (o: any) => o.default);
  prompts.confirm.mockReset().mockResolvedValue(true);
});

afterEach(() => process.chdir(cwd));

function scaffold(framework: "next" | "vite", cssPath: string) {
  fs.writeFileSync(
    "package.json",
    JSON.stringify({ dependencies: { [framework]: "1.0.0" } })
  );
  fs.mkdirSync(path.dirname(cssPath), { recursive: true });
  fs.writeFileSync(cssPath, '@import "tailwindcss";\n');
}

async function runInit() {
  const { handleInitCommand } = await import("../src/actions/init/index.ts");
  await handleInitCommand();
}

describe("tailgrids init", () => {
  it.each([
    ["next", "app/globals.css"],
    ["vite", "src/index.css"]
  ] as const)(
    "installs one canonical stylesheet with light and .dark values (%s)",
    async (framework, cssPath) => {
      scaffold(framework, cssPath);
      await runInit();

      expect(prompts.select).not.toHaveBeenCalled();
      const out = fs.readFileSync(cssPath, "utf-8");
      expect(out).toBe(canonical);
      expect(out).toMatch(/:root\s*{/);
      expect(out).toMatch(/\.dark\s*{/);
      expect(fs.existsSync("tailgrids.css")).toBe(false);

      const config = JSON.parse(fs.readFileSync("tailgrids.config.json", "utf-8"));
      expect(config).not.toHaveProperty("theme");
      expect(config.registryVersion).toBe("3.1");
    }
  );

  it("creates tailgrids.css when the user declines replacing the main file", async () => {
    scaffold("vite", "src/index.css");
    prompts.confirm.mockResolvedValue(false);
    await runInit();
    expect(fs.readFileSync("tailgrids.css", "utf-8")).toBe(canonical);
  });
});

describe("CLI templates", () => {
  it("are sourced from the canonical stylesheet at build time", () => {
    const built = fs.readFileSync(
      path.join(dist.dir, "templates/themes/tailgrids.css"),
      "utf-8"
    );
    expect(built).toBe(canonical);
  });

  it("no longer carry the old light/dark theme files", () => {
    expect(fs.existsSync(path.join(srcTemplates, "themes"))).toBe(false);
    expect(
      fs.readdirSync(path.join(dist.dir, "templates/themes")).sort()
    ).toEqual(["tailgrids-v3.0-compat.css", "tailgrids.css"]);
  });

  it("ship the compatibility stylesheet, located by getCompatStylesheetPath", async () => {
    const { getCompatStylesheetPath } = await import(
      "../src/actions/init/helpers.ts"
    );
    const compatPath = getCompatStylesheetPath();
    expect(path.basename(compatPath)).toBe("tailgrids-v3.0-compat.css");
    expect(fs.readFileSync(compatPath, "utf-8")).toBe(
      fs.readFileSync(DEFAULT_COMPAT_PATH, "utf-8")
    );
  });
});
