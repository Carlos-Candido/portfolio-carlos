import { describe, expect, it } from "vitest";

import { absoluteUrl, withBasePath } from "@/lib/site";

describe("site URL helpers", () => {
  it("prefixes local assets with the configured deployment base path", () => {
    const expectedBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
    expect(withBasePath("/profile/carlos-candido.webp")).toBe(
      `${expectedBasePath}/profile/carlos-candido.webp`,
    );
  });

  it("does not modify absolute external URLs", () => {
    expect(withBasePath("https://github.com/Carlos-Candido")).toBe(
      "https://github.com/Carlos-Candido",
    );
  });

  it("builds absolute URLs for metadata", () => {
    const expectedSiteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
    ).replace(/\/$/, "");
    expect(absoluteUrl("projetos/sigo")).toBe(
      `${expectedSiteUrl}/projetos/sigo`,
    );
  });
});
