import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Guards between the section registry and the manifest. Vitest runs from the
// project root, and `__dirname` is unreliable under its ESM transform, so
// resolve from cwd.
const ROOT = process.cwd();

interface RegistrySection {
  slug: string;
  title: string;
  keywords?: string[];
}

interface ManifestCommand {
  name: string;
  keywords?: string[];
}

const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as {
  commands: ManifestCommand[];
};
const sections = JSON.parse(
  readFileSync(join(ROOT, "src", "sections.json"), "utf8"),
) as RegistrySection[];

describe("section commands match the registry", () => {
  it("gives each section command exactly the registry's keywords", () => {
    // generate-sections.mjs rewrites every section command from the
    // registry, so a keyword that lives only in package.json is deleted on
    // the next run. Keeping the two equal makes that run a no-op.
    const drifted = sections
      .filter((section) => {
        const command = pkg.commands.find(
          (c) => c.name === `section-${section.slug}`,
        );
        return (
          JSON.stringify(command?.keywords ?? []) !==
          JSON.stringify(section.keywords ?? [])
        );
      })
      .map((section) => section.slug);
    expect(drifted).toEqual([]);
  });
});
