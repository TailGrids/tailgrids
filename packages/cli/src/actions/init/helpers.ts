import chalk from "chalk";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import type { Ora } from "ora";
import { getDirname } from "../../utils/get-dirname.ts";
import type { Config } from "./index.ts";

const __dirname = getDirname();

const THEME_TEMPLATE = "tailgrids.css";
const COMPAT_TEMPLATE = "tailgrids-v3.0-compat.css";

function getTemplatePath(fileName: string, label: string) {
  const templatePath = path.resolve(__dirname, "./templates/themes", fileName);
  if (!existsSync(templatePath)) {
    throw new Error(`${label} template not found`);
  }
  return templatePath;
}

/** Path to the Theme stylesheet shipped in the CLI templates. */
export function getThemeTemplatePath() {
  return getTemplatePath(THEME_TEMPLATE, "Theme stylesheet");
}

/** Path to the Compatibility stylesheet shipped in the CLI templates. */
export function getCompatStylesheetPath() {
  return getTemplatePath(COMPAT_TEMPLATE, "Compatibility stylesheet");
}

export async function createCSSFile(spinner: Ora) {
  const fileName = "tailgrids.css";

  try {
    spinner.text = `Creating ${fileName}...`;
    await fs.copyFile(getThemeTemplatePath(), fileName);
    spinner.succeed(`Created ${chalk.cyan(fileName)} with theme variables`);
  } catch (error) {
    spinner.fail(`Failed to create ${fileName}`);
    if (error instanceof Error) {
      throw new Error(`Could not create CSS file: ${error.message}`);
    }
    throw new Error("Could not create CSS file. Check write permissions.");
  }
}

export async function replaceMainCSSFile(
  cssPath: string | null,
  spinner: Ora
) {
  if (!cssPath) {
    spinner.warn("No main CSS file found. Falling back to creating tailgrids.css");
    return createCSSFile(spinner);
  }

  try {
    spinner.text = `Updating ${cssPath}...`;

    const templatePath = getThemeTemplatePath();
    const targetPath = path.resolve(process.cwd(), cssPath);

    if (!existsSync(targetPath)) {
      spinner.warn(`${cssPath} not found. Falling back to creating tailgrids.css`);
      return createCSSFile(spinner);
    }

    await fs.copyFile(templatePath, targetPath);

    spinner.succeed(`Replaced ${chalk.cyan(cssPath)} with theme variables`);
  } catch (error) {
    spinner.fail(`Failed to update ${cssPath}`);
    if (error instanceof Error) {
      throw new Error(`Could not update CSS file: ${error.message}`);
    }
    throw new Error("Could not update CSS file. Check write permissions.");
  }
}

export async function createCNUtility(alias: string, spinner: Ora) {
  try {
    spinner.text = "Creating cn utility...";

    const hasSrc = existsSync("src");
    const utilsDir = hasSrc ? "src/utils" : "utils";
    const utilPath = path.join(utilsDir, "cn.ts");

    await fs.mkdir(utilsDir, { recursive: true });

    const templatePath = path.resolve(__dirname, "./templates/utils", "cn.ts");

    if (!existsSync(templatePath)) {
      throw new Error("CN utility template not found");
    }

    await fs.copyFile(templatePath, utilPath);

    const displayPath = alias
      ? utilPath.replace(/^src\//, `${alias}/`)
      : utilPath;

    spinner.succeed(`Created cn utility at ${chalk.cyan(displayPath)}`);
  } catch (error) {
    spinner.fail("Failed to create cn utility");
    if (error instanceof Error) {
      throw new Error(`Could not create utility file: ${error.message}`);
    }
    throw new Error("Could not create utility file. Check write permissions.");
  }
}

/** Detects the framework and its main stylesheet (relative to `cwd`). */
export async function getProjectInfo(cwd: string = process.cwd()): Promise<{
  framework: "Next.js" | "Vite" | "Unknown";
  cssPath: string | null;
}> {
  let framework: "Next.js" | "Vite" | "Unknown" = "Unknown";
  let cssPath: string | null = null;

  const packageJsonPath = path.resolve(cwd, "package.json");
  if (existsSync(packageJsonPath)) {
    try {
      const pkgContent = await fs.readFile(packageJsonPath, "utf-8");
      const pkg = JSON.parse(pkgContent);
      const deps = {
        ...(pkg.dependencies || {}),
        ...(pkg.devDependencies || {})
      };

      if (deps.next) {
        framework = "Next.js";
      } else if (deps.vite) {
        framework = "Vite";
      }
    } catch {}
  }

  if (framework === "Next.js") {
    const nextCssPaths = [
      "app/globals.css",
      "src/app/globals.css",
      "styles/globals.css",
      "src/styles/globals.css"
    ];

    for (const p of nextCssPaths) {
      if (existsSync(path.resolve(cwd, p))) {
        cssPath = p;
        break;
      }
    }
  } else if (framework === "Vite") {
    const viteCssPaths = [
      "src/index.css",
      "src/main.css",
      "src/style.css",
      "src/styles/index.css",
      "src/styles/main.css",
      "index.css"
    ];

    for (const p of viteCssPaths) {
      if (existsSync(path.resolve(cwd, p))) {
        cssPath = p;
        break;
      }
    }
  }

  return { framework, cssPath };
}

export async function createConfigFile(config: Config, spinner: Ora) {
  const configFileName = "tailgrids.config.json";

  try {
    spinner.text = "Creating configuration file...";
    await fs.writeFile(
      configFileName,
      JSON.stringify({ ...config, registryVersion: "3.1" }, null, 2),
      "utf-8"
    );
    spinner.succeed(`Created ${chalk.cyan(configFileName)}`);
  } catch (error) {
    spinner.fail("Failed to create config file");
    throw new Error("Could not create config file. Check write permissions.");
  }
}
