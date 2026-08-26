import { describe, expect, it } from "vitest";

import { isConfiguredLink, profile } from "@/data/profile";
import { getProjectBySlug, projects } from "@/data/projects";
import { publicAssetExists } from "@/lib/assets";

describe("portfolio data", () => {
  it("uses the real identity and three supplied projects", () => {
    expect(profile.fullName).toBe("Carlos Alberto Ferreira Cândido");
    expect(projects.map(({ slug }) => slug)).toEqual([
      "sigo",
      "civitas",
      "flowzap",
    ]);
    expect(projects.every(({ screenshots }) => screenshots.length === 3)).toBe(
      true,
    );
    expect(getProjectBySlug("flowzap")?.github).toBeNull();
  });

  it("finds a project by slug and rejects unknown slugs", () => {
    expect(getProjectBySlug("sigo")?.shortName).toBe("SIGO");
    expect(getProjectBySlug("sigo")?.demo?.href).toBe(
      "https://github.com/Carlos-Candido/teste-sigo-front",
    );
    expect(getProjectBySlug("inexistente")).toBeUndefined();
  });

  it("keeps TODO links disabled until real URLs are supplied", () => {
    expect(isConfiguredLink("TODO_REPLACE_GITHUB")).toBe(false);
    expect(isConfiguredLink("https://github.com/carlos")).toBe(true);
  });

  it("exposes the supplied professional contact links", () => {
    expect(profile.contact.whatsapp.href).toBe("https://wa.me/5517991391284");
    expect(profile.contact.github.href).toBe(
      "https://github.com/Carlos-Candido",
    );
    expect(profile.contact.linkedin.href).toBe(
      "https://www.linkedin.com/in/carlos-alberto-candido",
    );
  });

  it("only resolves assets inside public", () => {
    expect(publicAssetExists("/profile/.gitkeep")).toBe(true);
    expect(publicAssetExists(profile.photo.src)).toBe(true);
    expect(publicAssetExists(profile.resume.src)).toBe(true);
    expect(publicAssetExists("/../../package.json")).toBe(false);
  });
});
