import { libraryCatalog } from "@jagger-ui/content/libraryCatalog";
import { SITE_URLS, docsUrl, papersUrl } from "@jagger-ui/urls";
import { profileContent } from "../../content/profile";
import type {
  ProjectCategory,
  ProjectCategoryMeta,
  ProjectEntry,
} from "../../types/content";
import { clean, projects, views } from "./content";

export type CategoryId = "all" | ProjectCategory;
export type { ProjectCategory, ProjectCategoryMeta };

export const categories: readonly {
  id: CategoryId;
  label: string;
  description?: string;
}[] = [
  { id: "all", label: "All work" },
  ...profileContent.projectCategories.map(({ id, label, description }) => ({
    id,
    label,
    description,
  })),
];

export type ProjectResource = {
  kind:
    | "demo"
    | "paper"
    | "docs"
    | "source"
    | "download"
    | "reference"
    | "view"
    | "game";
  label: string;
  href: string;
};

export function categoryFor(project: ProjectEntry): ProjectCategory {
  return project.category;
}

export function groupProjectsByCategory(items: ProjectEntry[]): {
  meta: ProjectCategoryMeta;
  projects: ProjectEntry[];
}[] {
  return profileContent.projectCategories
    .map((meta) => ({
      meta,
      projects: items.filter((project) => project.category === meta.id),
    }))
    .filter((group) => group.projects.length > 0);
}

function extractPaperSlug(href: string): string | null {
  const prefixes = [`${SITE_URLS.papers}/`, "https://papers.jaggerbrulato.com/", "/papers/"];
  for (const prefix of prefixes) {
    if (href.startsWith(prefix)) {
      const rest = href.slice(prefix.length).replace(/\/+$/, "");
      if (rest && !rest.includes("/") && !rest.includes("?") && !rest.includes("#")) {
        return rest;
      }
    }
  }
  return null;
}

// Read paper slugs from the lightweight shared project metadata. Importing the
// full manuscripts here would put every essay in the explorer's initial bundle.
const paperSlugs = new Set(
  projects.flatMap((project) =>
    project.links.flatMap((link) => {
      const slug = extractPaperSlug(link.href);
      return slug ? [slug] : [];
    }),
  ),
);

const browserRoutes = new Set([
  "/ojaml",
  "/jaggerscript",
  "/genetic-ts",
  "/rengine",
]);
const browserAction = /^Open (?:Editor|Demo|Games|App|Arena|Report)$/i;
const wikiAction = /^Open Wiki$/i;

function isSafeBrowserDestination(href: string): boolean {
  if (browserRoutes.has(href)) return true;
  try {
    const url = new URL(href);
    const isLocalDev =
      (url.protocol === "http:" || url.protocol === "https:") &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1");
    const isProdSubdomain =
      url.protocol === "https:" &&
      (url.hostname === "jaggerbrulato.com" ||
        url.hostname.endsWith(".jaggerbrulato.com"));
    return (isProdSubdomain || isLocalDev) && !/\.[a-z0-9]{2,5}$/i.test(url.pathname);
  } catch {
    return false;
  }
}

/** Return only an interactive browser demo destination, never a paper, wiki, or download. */
export function getDemoHref(project: ProjectEntry): string | undefined {
  return project.links.find(
    (link) => browserAction.test(link.label) && isSafeBrowserDestination(link.href),
  )?.href;
}

/** Return an interactive project wiki destination when present (embeddable in Theater Mode, excluded from Demos). */
export function getWikiHref(project: ProjectEntry): string | undefined {
  return project.links.find(
    (link) => wikiAction.test(link.label) && isSafeBrowserDestination(link.href),
  )?.href;
}

/** A complete, deduplicated set of useful destinations for an inspector. */
export function getProjectResources(project: ProjectEntry): ProjectResource[] {
  const resources: ProjectResource[] = [];
  const demoHref = getDemoHref(project);
  if (demoHref) {
    const action = project.links.find((link) => link.href === demoHref)!;
    resources.push({ kind: "demo", label: action.label, href: demoHref });
  }
  if (paperSlugs.has(project.slug)) {
    const libraryEntry = libraryCatalog.find((e) => e.slug === project.slug);
    resources.push({
      kind: "paper",
      label: "Read paper",
      href: papersUrl(`/${project.slug}`),
    });
    if (libraryEntry?.docsHref) {
      resources.push({
        kind: "docs",
        label: "Documentation",
        href: docsUrl(`/${project.slug}`),
      });
    }
  }
  for (const link of project.links) {
    if (link.href === demoHref || extractPaperSlug(link.href) !== null) continue;
    const kind: ProjectResource["kind"] = /^source$/i.test(link.label)
      ? "source"
      : /^download\b/i.test(link.label)
        ? "download"
        : "reference";
    resources.push({ kind, ...link });
  }
  if (project.slug === "portfolio-site") {
    resources.push(
      ...views.map((view) => ({
        kind: "view" as const,
        label: `${view.title} view`,
        href: view.href,
      })),
    );
  }
  resources.push(
    ...(project.relatedLinks ?? []).map((link) => ({
      kind: (project.slug === "portfolio-site" ? "view" : "game") as
        | "view"
        | "game",
      label: link.label,
      href: link.href,
    })),
  );
  return resources.filter(
    (resource, index) =>
      resources.findIndex((item) => item.href === resource.href) === index,
  );
}

/** Search the complete shared inventory and combine it with a category. */
export function filterProjects(
  query: string,
  category: CategoryId = "all",
): ProjectEntry[] {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter((project) => {
    if (category !== "all" && categoryFor(project) !== category) return false;
    const searchable = clean(
      [
        project.title,
        project.slug,
        project.description,
        project.impact,
        ...project.stack,
        ...project.links.map((link) => link.label),
        ...(project.relatedLinks ?? []).map(
          (link) => `${link.label} ${link.description}`,
        ),
      ].join(" "),
    ).toLocaleLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
}
