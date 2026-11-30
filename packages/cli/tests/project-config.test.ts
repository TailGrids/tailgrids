import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import {
  readProjectConfig,
  setRegistryVersion
} from "../src/utils/project-config.ts";

let cwd: string;
const file = () => path.join(cwd, "tailgrids.config.json");

beforeEach(() => {
  cwd = fs.mkdtempSync(path.join(os.tmpdir(), "cli-config-"));
});

describe("readProjectConfig", () => {
  it("treats a missing registryVersion as 3.0", async () => {
    fs.writeFileSync(file(), JSON.stringify({ alias: "@" }));
    expect((await readProjectConfig(cwd)).registryVersion).toBe("3.0");
  });

  it("treats a missing config file as 3.0", async () => {
    expect((await readProjectConfig(cwd)).registryVersion).toBe("3.0");
  });

  it("reads 3.1", async () => {
    fs.writeFileSync(file(), JSON.stringify({ registryVersion: "3.1" }));
    expect((await readProjectConfig(cwd)).registryVersion).toBe("3.1");
  });

  it("throws on an unknown version, telling the user to upgrade", async () => {
    fs.writeFileSync(file(), JSON.stringify({ registryVersion: "9.9" }));
    await expect(readProjectConfig(cwd)).rejects.toThrow(/upgrade/i);
  });
});

describe("setRegistryVersion", () => {
  it("rewrites only that field, keeping other keys and order", async () => {
    fs.writeFileSync(
      file(),
      JSON.stringify({ alias: "~", registryVersion: "3.0", framework: "Vite" })
    );
    await setRegistryVersion(cwd, "3.1");
    const raw = fs.readFileSync(file(), "utf-8");
    expect(JSON.parse(raw)).toEqual({
      alias: "~",
      registryVersion: "3.1",
      framework: "Vite"
    });
    expect(Object.keys(JSON.parse(raw))).toEqual([
      "alias",
      "registryVersion",
      "framework"
    ]);
  });

  it("adds the field when absent", async () => {
    fs.writeFileSync(file(), JSON.stringify({ alias: "@" }));
    await setRegistryVersion(cwd, "3.1");
    expect(JSON.parse(fs.readFileSync(file(), "utf-8"))).toEqual({
      alias: "@",
      registryVersion: "3.1"
    });
  });
});
