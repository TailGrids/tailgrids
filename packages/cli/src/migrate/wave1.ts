import { readRegistryFile } from "../registry-source/index.ts";
import type { Item, MigrateResult } from "./index.ts";
import { displayName, getMapping, getReadyComponents } from "./mapping.ts";
import { getMultiFileSet } from "./multi-file.ts";
import type { ComponentRow, TokenRow } from "./mapping.ts";
import { HANDOFF_DIR, WAVE1_TICKET_PREFIX } from "./handoff-paths.ts";

/**
 * Wave 1 of the hand-off folder: one ticket per customised component copy that
 * `migrate` kept, with the pristine v3.0 source and the v3.1 source under
 * `reference/<component>/`. Tickets are generated from `mapping.json`.
 */

/** A customised copy that `migrate` kept, with the two sources to merge. */
export interface Wave1Copy {
  /** mapping component name (`badge`, `toggle`) */
  component: string;
  /** project-relative path of the copy as it is now (after any move out of `core/`) */
  file: string;
  /** project-relative path of the v3.1 file to port into, when it differs from the copy (Toggle → `switch.tsx`) */
  to?: string;
  /** file name of the v3.1 source in the registry (`badge.tsx`, `switch.tsx`) */
  v31File: string;
  /** pristine v3.0 source, or why it could not be read */
  v30: string;
  /** v3.1 source, or why it could not be read */
  v31: string;
  /** the sources were read; false when a download failed (`v30`/`v31` then hold the error) */
  complete: boolean;
  /** multi-file copies (spinner set, `combobox/`): one entry per owned file; `v30`/`v31` are then empty */
  parts?: Wave1Part[];
}

/** One file of a multi-file copy. */
export interface Wave1Part {
  /** file name inside the folder (`dotted.tsx`) */
  name: string;
  /** project-relative path of the copy as it is now */
  file: string;
  /** differs from the pristine v3.0 file */
  changed: boolean;
  v30: string;
  v31: string;
}

export const wave1TicketPath = (component: string) => `tickets/${WAVE1_TICKET_PREFIX}${component}.md`;
/** `.txt` so the project's `tsc`, linter and bundler never pick the reference sources up. */
const referencePath = (component: string, version: "v3.0" | "v3.1", part?: string) =>
  part ? `reference/${component}/${version}/${part}.txt` : `reference/${component}/${version}.tsx.txt`;

/** Customised copies kept by `migrate`: customised and renamed-customised, never pristine or removed. */
export function wave1Components(result: MigrateResult): {
  component: string;
  file: string;
  to?: string;
  /** multi-file copies: every owned file, as it is now */
  files?: string[];
  /** multi-file copies: names of the owned files that differ from v3.0 */
  differs?: string[];
}[] {
  const moved = new Map(result.moved.map((m) => [m.from, m.to]));
  const finalPath = (file: string) => moved.get(file) ?? file;
  const { customised, renamed } = result.plan.components;
  return [
    ...customised.map((c) => ({
      component: c.component,
      file: finalPath(c.file),
      ...(c.files ? { files: c.files.map(finalPath), differs: c.differs ?? [] } : {})
    })),
    ...renamed
      .filter((r) => !r.pristine)
      .map((r) => ({ component: r.component, file: finalPath(r.file), to: r.to }))
  ];
}

/** Reads the v3.0 and v3.1 sources of every wave-1 copy. A failed download is recorded, not thrown. */
export async function loadWave1Copies(result: MigrateResult): Promise<Wave1Copy[]> {
  const ready = getReadyComponents();
  const copies: Wave1Copy[] = [];
  const read = async (version: "3.0" | "3.1", file: string) => {
    try {
      return { text: await readRegistryFile(version, `/${file}`), ok: true };
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      return { text: `Could not read the v${version} source of ${file}: ${reason}\n`, ok: false };
    }
  };
  for (const found of wave1Components(result)) {
    const set = found.files ? getMultiFileSet(found.component) : undefined;
    if (set && found.files) {
      const loaded = await Promise.all(
        found.files.map(async (file) => {
          const name = file.slice(file.lastIndexOf("/") + 1);
          const [v30, v31] = await Promise.all([
            read("3.0", `${set.folder}/${name}`),
            read("3.1", `${set.folder}/${name}`)
          ]);
          const part: Wave1Part = {
            name,
            file,
            changed: (found.differs ?? []).includes(name),
            v30: v30.text,
            v31: v31.text
          };
          return { part, ok: v30.ok && v31.ok };
        })
      );
      copies.push({
        component: found.component,
        file: found.file,
        v31File: set.anchor,
        v30: "",
        v31: "",
        complete: loaded.every((entry) => entry.ok),
        parts: loaded.map((entry) => entry.part).sort((a, b) => a.name.localeCompare(b.name))
      });
      continue;
    }
    const codemod = ready.find((c) => c.name === found.component)?.codemod;
    if (!codemod) continue;
    const v31File = codemod.renamed?.registryFile ?? codemod.registryFile;
    const [v30, v31] = await Promise.all([
      read("3.0", codemod.registryFile),
      read("3.1", v31File)
    ]);
    copies.push({
      ...found,
      v31File,
      v30: v30.text,
      v31: v31.text,
      complete: v30.ok && v31.ok
    });
  }
  return copies.sort((a, b) => a.component.localeCompare(b.component));
}

const cell = (value: unknown) => String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");

function tokenRows(component: string): TokenRow[] {
  return getMapping().tokens.filter(
    (t) => t.usedBy.includes(component) || component in (t.contextOverrides ?? {})
  );
}

function tokenSection(component: string): string[] {
  const rows = tokenRows(component);
  if (rows.length === 0) return [];
  const lines = ["## Token rows", "", "| Old token | Replacement | Automation | Notes |", "|---|---|---|---|"];
  for (const t of rows) {
    const override = t.contextOverrides?.[component];
    const to = override ? Object.values(override).join(", ") : t.to;
    const replacement = t.automation === "manual" ? "**manual**" : `\`${to}\``;
    lines.push(`| \`${t.old}\` | ${cell(replacement)} | ${cell(t.automation)} | ${cell(t.reason)} |`);
  }
  return [...lines, ""];
}

function apiSection(row: ComponentRow | undefined): string[] {
  if (!row) return [];
  const lines: string[] = ["## API notes", ""];
  if (row.notes) lines.push(cell(row.notes), "");
  if (row.parts?.length) {
    lines.push("| Old part | New part | Note |", "|---|---|---|");
    for (const p of row.parts) lines.push(`| \`${cell(p.old)}\` | ${cell(p.new)} | ${cell(p.note)} |`);
    lines.push("");
  }
  if (row.props?.length) {
    lines.push("| Old prop | New prop | Value mapping | Note |", "|---|---|---|---|");
    for (const p of row.props) {
      const values = Object.entries(p.values ?? {})
        .map(([from, to]) => `${from} → ${to}`)
        .join("; ");
      lines.push(`| \`${cell(p.old)}\` | ${cell(p.new)} | ${cell(values)} | ${cell(p.note)} |`);
    }
    lines.push("");
  }
  if (row.removedProps?.length) {
    lines.push(
      `Removed props: ${row.removedProps.map((r) => `\`${r.prop}\` (${cell(r.reason)})`).join("; ")}.`,
      ""
    );
  }
  return lines.length > 2 ? lines : [];
}

function caveatSection(component: string): string[] {
  const caveats = getMapping().migrationCaveats.filter((c) => c.components.includes(component));
  if (caveats.length === 0) return [];
  const lines = ["## Caveats", ""];
  for (const c of caveats) lines.push(`- **${cell(c.title)}**: ${cell(c.text)}`);
  return [...lines, ""];
}

const ownedFiles = (copy: Wave1Copy): string[] =>
  copy.parts ? copy.parts.map((part) => part.file) : copy.to ? [copy.file, copy.to] : [copy.file];

function reportSection(result: MigrateResult, copy: Wave1Copy): string[] {
  const files = new Set(ownedFiles(copy));
  const mine = [...result.report.unresolved, ...result.report.review].filter((item: Item) =>
    files.has(item.file)
  );
  const lines = ["## Report lines", ""];
  if (mine.length === 0) return [...lines, "_None._", ""];
  for (const item of mine as (Item & { label: string })[]) {
    lines.push(`- \`${item.file}:${item.line}\` (${item.label}) ${item.message}`);
  }
  return [...lines, ""];
}

function renderMultiFileTicket(result: MigrateResult, copy: Wave1Copy, parts: Wave1Part[]): string {
  const row = getMapping().components.find((c) => c.name === copy.component);
  const name = displayName(copy.component);
  const folder = copy.file.slice(0, copy.file.lastIndexOf("/") + 1);
  const changed = parts.filter((part) => part.changed);
  const reference = (version: "v3.0" | "v3.1", part: Wave1Part) =>
    `${HANDOFF_DIR}/${referencePath(copy.component, version, part.name)}`;
  const lines = [
    `# Wave 1: port the ${name} copy to v3.1`,
    "",
    "## Goal",
    "",
    `Port the developer's changes from the v3.0 ${name} copy (${parts.length} files in \`${folder}\`) onto the v3.1 sources, file by file.`,
    "",
    "Three-way merge for each file: the developer's copy is the file in the project; the base is the pristine v3.0 file under `" +
      `${HANDOFF_DIR}/reference/${copy.component}/v3.0/` + "`; the target is the v3.1 file under `" +
      `${HANDOFF_DIR}/reference/${copy.component}/v3.1/` + "`. Apply what the developer changed relative to the base onto the target. Do not write the v3.1 component from memory.",
    "",
    "## Files you own",
    "",
    ...parts.map((part) => `- \`${part.file}\``),
    "",
    "Do not edit any other file.",
    "",
    "## Changed files",
    "",
    changed.length > 0
      ? "These files differ from the pristine v3.0 source; their changes are the ones to port:"
      : "No file differs from the pristine v3.0 source (checked before `migrate` rewrote tokens). Replace the files with the v3.1 sources.",
    "",
    ...changed.map((part) => `- \`${part.file}\``),
    ...(changed.length > 0 && changed.length < parts.length
      ? ["", "Every other file you own is unchanged from v3.0: replace it with its v3.1 source."]
      : []),
    "",
    "## Reference",
    "",
    ...parts.flatMap((part) => [
      `- \`${reference("v3.0", part)}\`: pristine v3.0 \`${part.name}\``,
      `- \`${reference("v3.1", part)}\`: v3.1 \`${part.name}\``
    ]),
    ""
  ];
  if (!copy.complete) {
    lines.push(
      `A source could not be read when the folder was generated. Run \`npx tailgrids add ${copy.component} --overwrite\` in a scratch copy of the project to get the v3.1 sources.`,
      ""
    );
  }
  lines.push(
    ...apiSection(row),
    ...tokenSection(copy.component),
    ...caveatSection(copy.component),
    ...reportSection(result, copy),
    "## Check",
    "",
    "```sh",
    "npx tsc --noEmit",
    "```",
    "",
    `Done when \`tsc\` reports no error in any file under \`${folder}\`.`,
    ""
  );
  return lines.join("\n");
}

export function renderWave1Ticket(result: MigrateResult, copy: Wave1Copy): string {
  if (copy.parts) return renderMultiFileTicket(result, copy, copy.parts);
  const row = getMapping().components.find((c) => c.name === copy.component);
  const name = displayName(copy.component);
  const target = copy.to ?? copy.file;
  const owned = copy.to ? [copy.file, copy.to] : [copy.file];
  const lines = [
    `# Wave 1: port the ${name} copy to v3.1`,
    "",
    "## Goal",
    "",
    copy.to
      ? `Port the developer's changes from the v3.0 ${name} copy onto the v3.1 source in \`${copy.to}\` (already installed by \`migrate\`), then delete \`${copy.file}\`.`
      : `Port the developer's changes from the v3.0 ${name} copy onto the v3.1 source, in \`${copy.file}\`.`,
    "",
    "Three-way merge: the developer's copy is `" + copy.file + "`; the base is `" +
      `${HANDOFF_DIR}/${referencePath(copy.component, "v3.0")}` + "` (pristine v3.0); the target is `" +
      `${HANDOFF_DIR}/${referencePath(copy.component, "v3.1")}` + "` (v3.1). Apply what the developer changed relative to the base onto the target. Do not write the v3.1 component from memory.",
    "",
    "## Files you own",
    "",
    ...owned.map((f) => `- \`${f}\``),
    "",
    "Do not edit any other file.",
    "",
    "## Reference",
    "",
    `- \`${HANDOFF_DIR}/${referencePath(copy.component, "v3.0")}\`: pristine v3.0 source`,
    `- \`${HANDOFF_DIR}/${referencePath(copy.component, "v3.1")}\`: v3.1 source (\`${copy.v31File}\`)`,
    ""
  ];
  if (!copy.complete) {
    lines.push(
      "A source could not be read when the folder was generated. Run `npx tailgrids add " +
        `${copy.to ? "switch" : copy.component} --overwrite\` in a scratch copy of the project to get the v3.1 source.`,
      ""
    );
  }
  lines.push(
    ...apiSection(row),
    ...tokenSection(copy.component),
    ...caveatSection(copy.component),
    ...reportSection(result, copy),
    "## Check",
    "",
    "```sh",
    "npx tsc --noEmit",
    "```",
    "",
    `Done when \`tsc\` reports no error in \`${target}\`.`,
    ""
  );
  return lines.join("\n");
}

/** Reference and ticket files for wave 1, keyed by project-relative path. */
export function buildWave1Files(result: MigrateResult, copies: Wave1Copy[]): Record<string, string> {
  const files: Record<string, string> = {};
  for (const copy of copies) {
    for (const part of copy.parts ?? []) {
      files[`${HANDOFF_DIR}/${referencePath(copy.component, "v3.0", part.name)}`] = part.v30;
      files[`${HANDOFF_DIR}/${referencePath(copy.component, "v3.1", part.name)}`] = part.v31;
    }
    if (!copy.parts) {
      files[`${HANDOFF_DIR}/${referencePath(copy.component, "v3.0")}`] = copy.v30;
      files[`${HANDOFF_DIR}/${referencePath(copy.component, "v3.1")}`] = copy.v31;
    }
    files[`${HANDOFF_DIR}/${wave1TicketPath(copy.component)}`] = renderWave1Ticket(result, copy);
  }
  return files;
}

/** `progress.md` checklist lines for the wave-1 tickets. */
export function wave1ProgressLines(copies: Wave1Copy[]): string[] {
  return copies.map(
    (c) => `- [ ] [Wave 1: ${c.component}](${wave1TicketPath(c.component)}): port ${displayName(c.component)}`
  );
}
