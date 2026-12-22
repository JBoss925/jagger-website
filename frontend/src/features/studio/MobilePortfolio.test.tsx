import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import MobilePortfolio from "./MobilePortfolio";
import { getItemsForSection, type CategoryId } from "./spatialModel";

function renderMobileProjects(
  category: CategoryId = "all",
  onCategoryChange = vi.fn(),
) {
  const items = getItemsForSection("projects", category, "");
  return {
    onCategoryChange,
    ...render(
      <MemoryRouter>
        <MobilePortfolio
          section="projects"
          category={category}
          items={items}
          selected={null}
          theaterOpen={false}
          resumeOpen={false}
          onSectionChange={vi.fn()}
          onCategoryChange={onCategoryChange}
          onSelect={vi.fn()}
          onClose={vi.fn()}
          onStep={vi.fn()}
          onTheaterChange={vi.fn()}
          onOpenContact={vi.fn()}
          onOpenResume={vi.fn()}
          onCloseResume={vi.fn()}
          onNavigateTarget={vi.fn()}
        />
      </MemoryRouter>,
    ),
  };
}

describe("MobilePortfolio project category grouping", () => {
  it("renders Research (6), Systems (7), and Play (5) sections when viewing All work", () => {
    const { container } = renderMobileProjects("all");
    const groups = container.querySelectorAll(".mobile-category-group");
    expect(groups).toHaveLength(3);

    expect(
      screen.getByRole("heading", { level: 2, name: /Research/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Systems/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Play/ }),
    ).toBeInTheDocument();

    expect(groups[0].querySelectorAll(".mobile-card")).toHaveLength(6);
    expect(groups[1].querySelectorAll(".mobile-card")).toHaveLength(7);
    expect(groups[2].querySelectorAll(".mobile-card")).toHaveLength(5);
    expect(container.querySelectorAll(".mobile-card")).toHaveLength(18);
  });

  it("switches and filters cleanly across Research, Systems, and Play", () => {
    const onCategoryChange = vi.fn();
    renderMobileProjects("all", onCategoryChange);

    fireEvent.click(screen.getByRole("button", { name: /^Research\b/ }));
    expect(onCategoryChange).toHaveBeenCalledWith("research");

    fireEvent.click(screen.getByRole("button", { name: /^Systems\b/ }));
    expect(onCategoryChange).toHaveBeenCalledWith("systems");

    fireEvent.click(screen.getByRole("button", { name: /^Play\b/ }));
    expect(onCategoryChange).toHaveBeenCalledWith("play");

    const { container: researchContainer } = renderMobileProjects("research");
    expect(researchContainer.querySelectorAll(".mobile-card")).toHaveLength(6);

    const { container: systemsContainer } = renderMobileProjects("systems");
    expect(systemsContainer.querySelectorAll(".mobile-card")).toHaveLength(7);

    const { container: playContainer } = renderMobileProjects("play");
    expect(playContainer.querySelectorAll(".mobile-card")).toHaveLength(5);
  });
});
