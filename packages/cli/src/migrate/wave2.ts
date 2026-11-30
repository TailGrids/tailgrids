import { getMapping } from "./mapping.ts";
import type { ReportItem } from "./index.ts";
import type { HandoffContext } from "./handoff.ts";
import { HANDOFF_PROGRESS_FILE, HANDOFF_TICKETS_DIR, WAVE2_TICKET_PREFIX } from "./handoff-paths.ts";

/**
 * Wave-2 tickets: the report items outside the customised copies' own files
 * (call sites, review items), one ticket per group of files so parallel agents
 * never edit the same file.
 *
 * Grouping: items are grouped by directory. A directory with more than
 * `MAX_ITEMS_PER_TICKET` items is split by its sub-directories (its own direct
 * files form one ticket; a directory with a single child is skipped through).
 * The directory depth is therefore adaptive, not fixed. When more than
 * `MAX_TICKETS` groups result, the two smallest are merged until the cap holds.
 * A ticket owns an explicit list of files, so no file is ever in two tickets.
 */

export const MAX_ITEMS_PER_TICKET = 40;
export const MAX_TICKETS = 12;

export interface Wave2Ticket {
  /** 1-based, in path order */
  number: number;
  /** the directory (or common ancestor) the files share; "" for the project root */
  directory: string;
  /** project-relative files this ticket owns, sorted */
  files: string[];
  items: ReportItem[];
}

interface Group {
  directory: string;
  items: ReportItem[];
}

const dirOf = (file: string): string => (file.includes("/") ? file.slice(0, file.lastIndexOf("/")) : "");

function commonDirectory(a: string, b: string): string {
  const left = a ? a.split("/") : [];
  const right = b ? b.split("/") : [];
  const shared: string[] = [];
  for (let i = 0; i < Math.min(left.length, right.length) && left[i] === right[i]; i++) {
    shared.push(left[i]!);
  }
  return shared.join("/");
}

function split(directory: string, items: ReportItem[]): Group[] {
  if (items.length <= MAX_ITEMS_PER_TICKET) return [{ directory, items }];
  const prefix = directory ? `${directory}/` : "";
  const direct: ReportItem[] = [];
  const children = new Map<string, ReportItem[]>();
  for (const item of items) {
    const rest = item.file.slice(prefix.length);
    const slash = rest.indexOf("/");
    if (slash === -1) {
      direct.push(item);
      continue;
    }
    const child = `${prefix}${rest.slice(0, slash)}`;
    children.set(child, [...(children.get(child) ?? []), item]);
  }
  if (children.size === 0) return [{ directory, items }];
  const groups = direct.length > 0 ? [{ directory, items: direct }] : [];
  for (const [child, childItems] of [...children].sort(([a], [b]) => a.localeCompare(b))) {
    groups.push(...split(child, childItems));
  }
  return groups;
}

/**
 * Files that belong to a customised copy (wave 1) or a Removed
 * component copy (wave 3) and are left out of wave 2.
 */
function copyFiles({ result }: HandoffContext): string[] {
  const { customised, renamed, removed } = result.plan.components;
  const found = [...customised, ...removed, ...renamed.filter((entry) => !entry.pristine)].flatMap(
    (entry) => ("files" in entry && entry.files ? entry.files : [entry.file])
  );
  // Report items name a file where it ended up, after `migrate` moved it out of core/.
  const moved = new Map(result.moved.map((move) => [move.from, move.to]));
  return found.flatMap((file) => (moved.has(file) ? [file, moved.get(file)!] : [file]));
}

export function planWave2(context: HandoffContext): Wave2Ticket[] {
  const owned = copyFiles(context);
  const isCopyFile = (file: string) => owned.some((copy) => file === copy || file.startsWith(`${copy}/`));
  const items = [...context.result.report.unresolved, ...context.result.report.review].filter(
    (item) => !isCopyFile(item.file)
  );
  if (items.length === 0) return [];

  const byDirectory = new Map<string, ReportItem[]>();
  for (const item of items) {
    const directory = dirOf(item.file);
    byDirectory.set(directory, [...(byDirectory.get(directory) ?? []), item]);
  }
  // Start from the shallowest common root, then split large directories.
  let root = [...byDirectory.keys()][0]!;
  for (const directory of byDirectory.keys()) root = commonDirectory(root, directory);
  let groups = split(root, items);

  while (groups.length > MAX_TICKETS) {
    groups.sort((a, b) => a.items.length - b.items.length || a.directory.localeCompare(b.directory));
    const [first, second, ...rest] = groups as [Group, Group, ...Group[]];
    groups = [
      ...rest,
      {
        directory: commonDirectory(first.directory, second.directory),
        items: [...first.items, ...second.items]
      }
    ];
  }

  return groups
    .map((group) => ({
      directory: group.directory,
      files: [...new Set(group.items.map((item) => item.file))].sort(),
      items: [...group.items].sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)
    }))
    .sort((a, b) => a.files[0]!.localeCompare(b.files[0]!))
    .map((ticket, index) => ({ ...ticket, number: index + 1 }));
}

const slugOf = (directory: string): string =>
  directory
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";

export const wave2TicketFile = (ticket: Wave2Ticket): string =>
  `${HANDOFF_TICKETS_DIR}/${WAVE2_TICKET_PREFIX}${String(ticket.number).padStart(2, "0")}-${slugOf(ticket.directory)}.md`;

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The mapping rows that apply to these report lines: components named in a line, tokens quoted in a line. */
function mappingNotes(items: ReportItem[]): string[] {
  const text = items.map((item) => item.message).join("\n");
  const mapping = getMapping();
  const lines: string[] = [];

  for (const component of mapping.components) {
    const words = [component.name, ...component.name.split("-")].filter((w) => w.length > 2);
    const pattern = new RegExp(`\\b(${[...new Set(words)].map(escapeRegExp).join("|")})\\b`, "i");
    if (!pattern.test(text) || !component.name.split("-").every((part) => new RegExp(`\\b${escapeRegExp(part)}\\b`, "i").test(text))) {
      continue;
    }
    const rows = [
      ...(component.parts ?? [])
        .filter((p) => p.old !== p.new)
        .map((p) => `- part \`${p.old}\` -> \`${p.new}\`${p.note ? ` (${p.note})` : ""}`),
      ...(component.props ?? []).map(
        (p) => `- prop \`${p.old}\` -> \`${p.new}\`${p.note ? ` (${p.note})` : ""}`
      ),
      ...(component.removedProps ?? []).map((p) => `- prop \`${p.prop}\` removed: ${p.reason}`)
    ];
    if (rows.length > 0) lines.push(`### ${component.name}`, "", ...rows, "");
  }

  const tokenRows = mapping.tokens.filter((row) =>
    new RegExp(`(^|[^\\w-])${escapeRegExp(row.old)}($|[^\\w-])`).test(text)
  );
  if (tokenRows.length > 0) {
    lines.push("### Tokens", "");
    for (const row of tokenRows) {
      lines.push(
        `- \`${row.old}\` -> ${row.automation === "manual" ? "manual" : `\`${row.to}\``}${row.reason ? ` (${row.reason})` : ""}`
      );
    }
    lines.push("");
  }
  return lines;
}

export function renderWave2Ticket(ticket: Wave2Ticket): string {
  const where = ticket.directory ? `\`${ticket.directory}/\`` : "the project root";
  const notes = mappingNotes(ticket.items);
  const counts = {
    fix: ticket.items.filter((item) => item.label === "fix").length,
    decide: ticket.items.filter((item) => item.label === "decide").length
  };
  return [
    `# Wave 2, ticket ${ticket.number}: ${where}`,
    "",
    "## Goal",
    "",
    `Resolve the report lines below (${counts.fix} \`fix\`, ${counts.decide} \`decide\`) in the files you own. Run this after every wave-1 ticket is done. A \`fix\` line must change; a \`decide\` line may stay, with a one-line note in \`${HANDOFF_PROGRESS_FILE}\`.`,
    "",
    "## Files you own",
    "",
    ...ticket.files.map((file) => `- \`${file}\``),
    "",
    "Edit only the files listed here. Another agent owns every other file.",
    "",
    "## Report lines",
    "",
    ...ticket.items.map((item) => `- [${item.label}] \`${item.file}:${item.line}\` ${item.message}`),
    "",
    ...(notes.length > 0 ? ["## Mapping notes", "", ...notes] : []),
    "## Check",
    "",
    "Run `npx tsc --noEmit`. It reports no error in the files you own.",
    ""
  ].join("\n");
}

/** Project-relative path to content, for every wave-2 ticket. */
export function buildWave2Files(context: HandoffContext): Record<string, string> {
  return Object.fromEntries(
    planWave2(context).map((ticket) => [wave2TicketFile(ticket), renderWave2Ticket(ticket)])
  );
}
