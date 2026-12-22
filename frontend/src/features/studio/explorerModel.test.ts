import { describe, expect, it } from "vitest";
import { libraryCatalog } from "@jagger-ui/content/libraryCatalog";
import { docsUrl, gamesUrl, papersUrl } from "@jagger-ui/urls";
import type { ProjectEntry } from "../../types/content";
import { projects, views } from "./content";
import {
  categories,
  categoryFor,
  filterProjects,
  getDemoHref,
  getWikiHref,
  getProjectResources,
  groupProjectsByCategory,
} from "./explorerModel";
import {
  SECTIONS,
  isEmbeddableDemo,
  sectionForProjectSlug,
} from "./spatialModel";

const project = (slug: string) => projects.find((item) => item.slug === slug)!;

describe("spatial explorer content model", () => {
  it("keeps the complete shared inventory and assigns each project one of Research, Systems, or Play", () => {
    expect(filterProjects("", "all")).toEqual(projects);
    expect(projects).toHaveLength(20);
    expect(categories.map((c) => c.id)).toEqual([
      "all",
      "research",
      "systems",
      "play",
    ]);

    const categorized = categories
      .filter((item) => item.id !== "all")
      .flatMap((category) => filterProjects("", category.id));
    expect(new Set(categorized.map((item) => item.slug)).size).toBe(
      projects.length,
    );
    expect(categorized).toHaveLength(projects.length);

    const groups = groupProjectsByCategory(projects);
    expect(groups.map((g) => [g.meta.id, g.projects.length])).toEqual([
      ["research", 8],
      ["systems", 7],
      ["play", 5],
    ]);

    expect(filterProjects("", "research").map((item) => item.slug)).toEqual([
      "erdos-195",
      "erdos-273",
      "erdos-558",
      "nfl-rulebook-verification",
      "pipsnet",
      "risk",
      "hearth",
      "aixc-compressor",
    ]);
    expect(filterProjects("", "systems").map((item) => item.slug)).toEqual([
      "ojaml",
      "liveboard",
      "jaggerscript",
      "tsxlight-renderer",
      "portfolio-site",
      "jetstream",
      "chains",
    ]);
    expect(filterProjects("", "play").map((item) => item.slug)).toEqual([
      "boss-rush",
      "genetic-ts",
      "jagger-games",
      "rengine",
      "random-arena",
    ]);

    expect(categoryFor(project("erdos-195"))).toBe("research");
    expect(categoryFor(project("erdos-273"))).toBe("research");
    expect(categoryFor(project("erdos-558"))).toBe("research");
    expect(categoryFor(project("nfl-rulebook-verification"))).toBe("research");
    expect(categoryFor(project("hearth"))).toBe("research");
    expect(categoryFor(project("risk"))).toBe("research");
    expect(categoryFor(project("pipsnet"))).toBe("research");
    expect(categoryFor(project("aixc-compressor"))).toBe("research");
    expect(categoryFor(project("ojaml"))).toBe("systems");
    expect(categoryFor(project("boss-rush"))).toBe("play");
    expect(categoryFor(project("genetic-ts"))).toBe("play");
    expect(categoryFor(project("rengine"))).toBe("play");

    expect(SECTIONS.map((s) => s.id)).toEqual([
      "experience",
      "research",
      "systems",
      "play",
      "about",
    ]);
    expect(sectionForProjectSlug("erdos-195")).toBe("research");
    expect(sectionForProjectSlug("erdos-273")).toBe("research");
    expect(sectionForProjectSlug("erdos-558")).toBe("research");
    expect(sectionForProjectSlug("ojaml")).toBe("systems");
    expect(sectionForProjectSlug("boss-rush")).toBe("play");
  });

  it("finds engineering details and game names while combining category and query", () => {
    expect(
      filterProjects("  WebAssembly  ", "systems").map((item) => item.slug),
    ).toContain("ojaml");
    expect(filterProjects("jigsaw", "play").map((item) => item.slug)).toEqual([
      "jagger-games",
    ]);
    expect(
      filterProjects("Monaco TypeScript", "systems").map((item) => item.slug),
    ).toEqual(["ojaml", "jaggerscript", "portfolio-site"]);
    expect(filterProjects("Lean 4", "research").map((item) => item.slug)).toEqual([
      "erdos-195",
      "erdos-273",
      "erdos-558",
      "nfl-rulebook-verification",
    ]);
    expect(filterProjects("jigsaw", "systems")).toEqual([]);
    expect(filterProjects("unfindable-92731", "all")).toEqual([]);
  });

  it("offers browser destinations and embeds Arena, JetStream, Risk, PipsNet, and Games in-app while keeping Boss Rush Wiki embeddable outside Demos", () => {
    for (const [slug, href] of Object.entries({
      "nfl-rulebook-verification":
        "https://nfl-rulebook-verification.jaggerbrulato.com/",
      ojaml: "/ojaml",
      pipsnet: "https://pipsnet.jaggerbrulato.com/",
      risk: "https://risk.jaggerbrulato.com/",
      jaggerscript: "/jaggerscript",
      "genetic-ts": "/genetic-ts",
      rengine: "/rengine",
      "jagger-games": `${gamesUrl()}/`,
      jetstream: "https://jetstream.jaggerbrulato.com/",
      "random-arena": "https://arena.jaggerbrulato.com/",
    })) {
      expect(getDemoHref(project(slug))).toBe(href);
      expect(isEmbeddableDemo(href)).toBe(true);
    }
    expect(getWikiHref(project("boss-rush"))).toBe(
      "https://bossrush-wiki.jaggerbrulato.com/",
    );
    expect(isEmbeddableDemo(getWikiHref(project("boss-rush")))).toBe(true);
    for (const slug of [
      "erdos-273",
      "erdos-558",
      "boss-rush",
      "hearth",
      "aixc-compressor",
      "liveboard",
      "tsxlight-renderer",
      "chains",
      "portfolio-site",
    ])
      expect(getDemoHref(project(slug))).toBeUndefined();
    const misleading: ProjectEntry = {
      ...project("hearth"),
      links: [
        {
          label: "Open Demo",
          href: "https://github.com/JBoss925/Hearth/releases/download/v1.0/Hearth.1.0.amxd",
        },
      ],
    };
    expect(getDemoHref(misleading)).toBeUndefined();
  });

  it("pairs real papers with documentation only where docs exist", () => {
    const libraryBySlug = new Map(
      libraryCatalog.map((paper) => [paper.slug, paper]),
    );
    for (const item of projects) {
      const resources = getProjectResources(item);
      const entry = libraryBySlug.get(item.slug);
      const expected = entry
        ? [
            {
              kind: "paper",
              label: "Read paper",
              href: papersUrl(`/${item.slug}`),
            },
            ...(entry.docsHref
              ? [
                  {
                    kind: "docs",
                    label: "Documentation",
                    href: docsUrl(`/${item.slug}`),
                  },
                ]
              : []),
          ]
        : [];
      expect(
        resources.filter(
          (resource) => resource.kind === "paper" || resource.kind === "docs",
        ),
      ).toEqual(expected);
      expect(new Set(resources.map((resource) => resource.href)).size).toBe(
        resources.length,
      );
    }
  });

  it("preserves special resources: device download, six games, all site views, and reference", () => {
    expect(getProjectResources(project("hearth"))).toContainEqual(
      expect.objectContaining({
        kind: "download",
        href: expect.stringContaining("Hearth.1.0.amxd"),
      }),
    );
    expect(
      getProjectResources(project("jagger-games")).filter(
        (item) => item.kind === "game",
      ),
    ).toHaveLength(6);
    const portfolioResources = getProjectResources(project("portfolio-site"));
    for (const view of views)
      expect(portfolioResources).toContainEqual(
        expect.objectContaining({ kind: "view", href: view.href }),
      );
    expect(getProjectResources(project("chains"))).toContainEqual(
      expect.objectContaining({
        kind: "reference",
        href: expect.stringContaining("gist.github.com"),
      }),
    );
  });
});
