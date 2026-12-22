import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import MobilePortfolio from "./MobilePortfolio";
import { getItemsForSection, type SectionId } from "./spatialModel";

function renderMobileSection(
  section: SectionId = "research",
  onSectionChange = vi.fn(),
) {
  const items = getItemsForSection(section, "");
  return {
    onSectionChange,
    ...render(
      <MemoryRouter>
        <MobilePortfolio
          section={section}
          items={items}
          selected={null}
          theaterOpen={false}
          resumeOpen={false}
          onSectionChange={onSectionChange}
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

describe("MobilePortfolio top-level Research / Systems / Play navigation", () => {
  it("renders the five top-level tabs without redundant sub-category filters", () => {
    const onSectionChange = vi.fn();
    const { container } = renderMobileSection("research", onSectionChange);

    const nav = screen.getByRole("navigation", { name: "Portfolio sections" });
    const tabLabels = Array.from(nav.querySelectorAll("button")).map((b) =>
      b.textContent?.trim(),
    );
    expect(tabLabels).toEqual(["Work", "Research", "Systems", "Play", "About"]);
    expect(container.querySelector(".mobile-filters")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Systems" }));
    expect(onSectionChange).toHaveBeenCalledWith("systems");

    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onSectionChange).toHaveBeenCalledWith("play");
  });

  it("renders exact project counts in Research (7), Systems (7), and Play (5)", () => {
    const { container: researchContainer } = renderMobileSection("research");
    expect(researchContainer.querySelectorAll(".mobile-card")).toHaveLength(7);

    const { container: systemsContainer } = renderMobileSection("systems");
    expect(systemsContainer.querySelectorAll(".mobile-card")).toHaveLength(7);

    const { container: playContainer } = renderMobileSection("play");
    expect(playContainer.querySelectorAll(".mobile-card")).toHaveLength(5);
  });
});
