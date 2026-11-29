import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  AGENTS,
  agentPrompt,
  createAgentHooks,
  detectAgents,
  type AgentLaunch
} from "../src/migrate/agent.ts";
import type { QuestionContext } from "../src/migrate/runner.ts";

// The agent hand-off: detection table, hook questions and launch request.
// Nothing here starts a real agent.

function context(options: {
  hasFollowUp: boolean;
  flags?: QuestionContext["flags"];
  asked?: { message: string; choices: string[] }[];
  answer?: unknown;
}): QuestionContext {
  return {
    cwd: "/project",
    plan: { hasFollowUp: options.hasFollowUp } as QuestionContext["plan"],
    answers: { css: true, compat: true },
    flags: options.flags ?? {},
    confirm: async () => true,
    select: (async (q: {
      message: string;
      choices: { name: string; value: unknown }[];
      value?: unknown;
      default: unknown;
    }) => {
      if (q.value !== undefined) return q.value;
      options.asked?.push({ message: q.message, choices: q.choices.map((c) => c.name) });
      return options.answer === undefined ? q.default : options.answer;
    }) as QuestionContext["select"]
  };
}

describe("agent table", () => {
  it("starts an interactive session with an initial prompt per agent", () => {
    expect(AGENTS.map((a) => [a.command, a.args("P")])).toEqual([
      ["claude", ["P"]],
      ["codex", ["P"]],
      ["gemini", ["-i", "P"]],
      ["cursor-agent", ["P"]]
    ]);
  });

  it("detects agents on the PATH", () => {
    const bin = fs.mkdtempSync(path.join(os.tmpdir(), "agent-bin-"));
    for (const name of ["codex", "gemini"]) {
      fs.writeFileSync(path.join(bin, name), "#!/bin/sh\n", { mode: 0o755 });
    }
    fs.writeFileSync(path.join(bin, "claude"), "not executable", { mode: 0o644 });
    expect(detectAgents({ PATH: bin })).toEqual(["codex", "gemini"]);
    expect(detectAgents({ PATH: "" })).toEqual([]);
    fs.rmSync(bin, { recursive: true, force: true });
  });
});

describe("agent hooks", () => {
  const launches: AgentLaunch[] = [];
  const make = (detected: string[]) =>
    createAgentHooks({ detect: () => detected, launch: async (l) => void launches.push(l) });

  it("asks only when an agent is detected and follow-up is possible", async () => {
    const asked: { message: string; choices: string[] }[] = [];
    expect(await make([]).ask!(context({ hasFollowUp: true, asked }))).toBeUndefined();
    expect(await make(["claude"]).ask!(context({ hasFollowUp: false, asked }))).toBeUndefined();
    expect(asked).toEqual([]);

    await make(["claude", "codex"]).ask!(context({ hasFollowUp: true, asked }));
    expect(asked).toHaveLength(1);
    expect(asked[0]!.choices).toEqual(["claude", "codex", "No"]);
  });

  it("defaults to no agent, e.g. under --yes", async () => {
    const result = await make(["claude"]).ask!(context({ hasFollowUp: true }));
    expect(result).toEqual({ agent: null });
  });

  it("returns the chosen agent and launches it with the report prompt after the summary", async () => {
    launches.length = 0;
    const hooks = make(["claude", "codex"]);
    const result = await hooks.ask!(context({ hasFollowUp: true, answer: "codex" }));
    expect(result).toEqual({ agent: "codex" });
    await hooks.afterSummary!({
      cwd: "/project",
      reportPath: "/project/tailgrids-migrate-report.md",
      isTTY: true
    } as never);
    expect(launches).toHaveLength(1);
    expect(launches[0]).toMatchObject({ command: "codex", cwd: "/project" });
    expect(launches[0]!.args).toEqual([agentPrompt()]);
    expect(agentPrompt()).toContain("tailgrids-migrate-report.md");
    expect(agentPrompt()).toContain("Agent prompt");
  });

  it("does not launch when declined", async () => {
    launches.length = 0;
    const hooks = make(["claude"]);
    await hooks.ask!(context({ hasFollowUp: true, answer: null }));
    await hooks.afterSummary!({ cwd: "/p", reportPath: "/p/r.md", isTTY: true } as never);
    expect(launches).toEqual([]);
  });

  it("--agent <name> skips the question; --no-agent never asks", async () => {
    const asked: { message: string; choices: string[] }[] = [];
    const hooks = make(["claude", "gemini"]);
    expect(
      await hooks.ask!(context({ hasFollowUp: true, asked, flags: { agent: "gemini" } }))
    ).toEqual({ agent: "gemini" });
    expect(asked).toEqual([]);
    expect(
      await make(["claude"]).ask!(context({ hasFollowUp: true, flags: { agent: false } }))
    ).toBeUndefined();
  });

  it("--agent with an agent that is not on the PATH fails before any change", async () => {
    await expect(
      make(["claude"]).ask!(context({ hasFollowUp: true, flags: { agent: "codex" } }))
    ).rejects.toThrow(/codex.*not found/);
    await expect(
      make(["claude"]).ask!(context({ hasFollowUp: true, flags: { agent: "bogus" } }))
    ).rejects.toThrow(/Unknown agent/);
  });

  it("skips the launch without a terminal", async () => {
    launches.length = 0;
    const hooks = make(["claude"]);
    await hooks.ask!(context({ hasFollowUp: true, answer: "claude" }));
    const lines: string[] = [];
    await hooks.afterSummary!({
      cwd: "/p",
      reportPath: "/p/r.md",
      isTTY: false,
      out: { write: (c: string) => void lines.push(c) }
    } as never);
    expect(launches).toEqual([]);
    expect(lines.join("")).toContain("terminal");
  });
});
