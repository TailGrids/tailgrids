import { checkbox, confirm } from "@inquirer/prompts";
import path from "node:path";
import { getRegistries } from "../../registries/index.ts";
import type { Registry } from "../../types/registry.ts";
import { findStylesheet, writeCssVars } from "../../utils/css-vars.ts";
import {
  readProjectConfig,
  type RegistryVersion
} from "../../utils/project-config.ts";
import { installDependencies } from "../../utils/installing-dependencies.ts";
import { logger } from "../../utils/logger.ts";
import { addFiles, getFileTargets } from "./helpers.ts";

type HandleAddCommandParams = {
  components: string[];
  /** Replace existing files without asking. */
  overwrite?: boolean | undefined;
};

export async function handleAddCommand({
  components,
  overwrite = false
}: HandleAddCommandParams) {
  try {
    const { registryVersion: version } = await readProjectConfig(process.cwd());
    const registries = getRegistries(version);

    let selectedComponentsId = components;

    if (!selectedComponentsId.length) {
      selectedComponentsId = await checkbox({
        message: "Select components to add",
        choices: registries.map(component => ({
          name: component.name,
          description: component.description,
          value: component.id
        }))
      });
    }

    if (!selectedComponentsId.length) {
      logger.warn("No Components Selected. Exiting.");
      return;
    }

    const allDependencies = new Set<string>();
    const allDevDependencies = new Set<string>();

    const processedComponentIds = new Set<string>();
    let addedComponents = 0;
    let missingComponents = 0;

    for (const componentId of selectedComponentsId) {
      const result = await handleComponentRegistry({
        registries,
        version,
        componentId,
        overwrite,
        processedComponentIds,
        allDependencies,
        allDevDependencies
      });

      if (result === "added") addedComponents += 1;
      if (result === "missing") missingComponents += 1;
    }

    await installDependencies({
      dependencies: Array.from(allDependencies),
      devDependencies: Array.from(allDevDependencies)
    });

    if (
      addedComponents > 0 ||
      (selectedComponentsId.length > 1 && missingComponents > 0)
    ) {
      logger.success("Components added successfully!");

      if (version === "3.0") {
        logger.dim(
          "This project uses Tailgrids v3.0 components. Run npx @tailgrids/cli@latest migrate to move to v3.1."
        );
      }
    }
  } catch (error) {
    logger.error("Failed to add components:\n" + (error as Error).message);
    process.exit(1);
  }
}

type HandleComponentRegistryParams = {
  componentId: string;
  overwrite: boolean;
  registries: Registry[];
  version: RegistryVersion;
  processedComponentIds: Set<string>;
  allDependencies: Set<string>;
  allDevDependencies: Set<string>;
};

type ComponentAddResult = "added" | "missing" | "skipped";

async function handleComponentRegistry({
  registries,
  version,
  componentId,
  overwrite,
  processedComponentIds,
  allDependencies,
  allDevDependencies
}: HandleComponentRegistryParams): Promise<ComponentAddResult> {
  if (processedComponentIds.has(componentId)) return "skipped";

  const componentRegistry = registries.find(({ id }) => id === componentId);

  processedComponentIds.add(componentId);

  if (!componentRegistry) {
    logger.warn(
      `Component: "${componentId}" not found in registry, skipping...`
    );
    return "missing";
  }

  const fileTargets = await getFileTargets({
    files: componentRegistry.files,
    version
  });
  const existingFiles = fileTargets.filter(file => file.exists);

  if (existingFiles.length > 0 && !overwrite) {
    const shouldOverwrite = await confirm({
      message: `Component "${componentRegistry.name}" already has file(s):\n${existingFiles
        .map(file => `  - ${file.relativePath}`)
        .join("\n")}\nOverwrite?`,
      default: false
    });

    if (!shouldOverwrite) {
      logger.warn(`Skipped component: ${componentRegistry.name}`);
      return "skipped";
    }
  }

  await addFiles({
    files: componentRegistry.files,
    overwriteExisting: existingFiles.length > 0,
    version
  });

  await addComponentCssVars(componentRegistry);

  // Store dependencies to install
  componentRegistry.dependencies?.forEach(dep => allDependencies.add(dep));
  componentRegistry.devDependencies?.forEach(devDep =>
    allDevDependencies.add(devDep)
  );

  if (componentRegistry.requires && componentRegistry.requires.length > 0) {
    for (const requiredId of componentRegistry.requires) {
      await handleComponentRegistry({
        registries,
        version,
        componentId: requiredId,
        overwrite,
        processedComponentIds,
        allDependencies,
        allDevDependencies
      });
    }
  }

  logger.info(`✓ ${componentRegistry.name}`);
  return "added";
}

/**
 * Writes the component's own CSS variables into the consumer's stylesheet.
 * Done after the files are installed, so a skipped component never changes
 * the stylesheet; re-running is a no-op because the writer is idempotent.
 */
async function addComponentCssVars(componentRegistry: Registry) {
  if (!componentRegistry.cssVars) return;

  const stylesheet = await findStylesheet();
  if (!stylesheet) {
    logger.warn(
      `No main CSS file found for ${componentRegistry.name}; add its CSS variables manually (see the docs page).`
    );
    return;
  }

  const changed = await writeCssVars(componentRegistry.cssVars, stylesheet);
  if (changed) {
    logger.info(
      `  ✓ CSS variables written to ${path.relative(process.cwd(), stylesheet)}`
    );
  }
}
