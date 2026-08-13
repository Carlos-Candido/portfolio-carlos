import { describe, expect, it } from "vitest";

import { isConfiguredLink, profile } from "@/data/profile";
import { getProjectBySlug, projects } from "@/data/projects";
import { publicAssetExists } from "@/lib/assets";

describe("portfolio data", () => {
  it("uses the real identity and three supplied projects", () => {
    expect(profile.fullName).toBe("Carlos Alberto Ferreira Cândido");
    expect(projects.map(({ slug }) => slug)).toEqual([
      "sigo",
      "hospix",
      "civitas",
    ]);
  });

  it("finds a project by slug and rejects unknown slugs", () => {
    expect(getProjectBySlug("sigo")?.shortName).toBe("SIGO");
    expect(getProjectBySlug("inexistente")).toBeUndefined();
  });

  it("keeps TODO links disabled until real URLs are supplied", () => {
    expect(isConfiguredLink("TODO_REPLACE_GITHUB")).toBe(false);
    expect(isConfiguredLink("https://github.com/carlos")).toBe(true);
  });

  it("only resolves assets inside public", () => {
    expect(publicAssetExists("/profile/.gitkeep")).toBe(true);
    expect(publicAssetExists("/../../package.json")).toBe(false);
  });
});
