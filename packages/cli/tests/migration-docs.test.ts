import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { migrate } from "../src/migrate/index.ts";
import { getMapping } from "../src/migrate/mapping.ts";
import {
  AGENT_PROMPT_URL,
  renderAgentPrompt
} from "../src/migrate/docs.ts";

const REPO_ROOT = path.resolve(__dirname, "../../..");
const mapping = getMapping() as any;

describe("agent prompt", () => {
  const prompt = renderAgentPrompt();

  it("contains the full token mapping", () => {
    for (const row of mapping.tokens) {
      expect(prompt).toContain(`\`${row.old}\``);
    }
    expect(prompt).toContain("{p}-destructive/10 dark:{p}-destructive/15");
  });

  it("handles every manual token row, manual prop row and CSS variable reference", () => {
    for (const row of mapping.tokens.filter((t: any) => t.automation === "manual")) {
      expect(prompt).toContain(`\`${row.old}\``);
      expect(prompt).toContain(row.reason);
    }
    for (const c of mapping.components) {
      for (const p of c.props.filter((x: any) => x.automation === "manual")) {
        expect(prompt).toContain(`\`${p.old}\``);
      }
    }
    for (const ref of mapping.cssVariableRefs) expect(prompt).toContain(ref.ref);
  });

  it("includes every caveat that migrate reports but does not rewrite", () => {
    expect(mapping.migrationCaveats.length).toBeGreaterThan(8);
    for (const caveat of mapping.migrationCaveats) {
      expect(prompt).toContain(caveat.title);
      expect(prompt).toContain(caveat.text);
    }
    for (const needle of [
      "tailgrids add spinner --overwrite",
      "InputOTP",
      "DropdownMenuTrigger",
      "ComboboxInputWrapper",
      "orientation"
    ]) {
      expect(prompt).toContain(needle);
    }
  });

  it("is self-contained: tells the agent how to work from the migrate report", () => {
    expect(prompt).toMatch(/Unresolved cases/);
    expect(prompt).toMatch(/Needs visual review/);
    expect(prompt).toContain("npx @tailgrids/cli@latest migrate");
  });

  it("uses the guided flow: report file, theme and compat handled by migrate", () => {
    expect(prompt).toContain("tailgrids-migrate-report.md");
    expect(prompt).toContain("tailgrids-v3.0-compat.css");
    expect(prompt).toMatch(/Project tokens left unchanged/);
    expect(prompt).toContain("Toggle");
    expect(prompt).toContain("Switch");
    expect(prompt).not.toMatch(/copy `tailgrids\.css`/);
    expect(prompt).not.toMatch(/UI primitive/i);
  });
});

describe("generated files are not hand-maintained", () => {
  it("committed prompt equals the generator output", () => {
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, "apps/docs/public/migrate/agent-prompt.md"),
      "utf8"
    );
    expect(prompt).toBe(renderAgentPrompt());
  });
});

describe("migrate report", () => {
  it("links to the agent prompt", async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tailgrids-migrate-doc-"));
    const result = await migrate({ cwd: dir, dryRun: true });
    expect(result.output).toContain(AGENT_PROMPT_URL);
    expect(AGENT_PROMPT_URL).toMatch(/^https:\/\/tailgrids\.com\/.+agent-prompt\.md$/);
  });
});
