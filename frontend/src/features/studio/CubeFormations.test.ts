import { describe, expect, it } from "vitest";
import {
  CUBE_COUNT,
  MINI_SCULPTURE_CUBES,
  SWARM_POOL_COUNT,
  computeAllCubeTargets,
} from "./CubeFormations";
import { getItemsForSection, type SectionId } from "./spatialModel";

describe("CubeFormations dynamic mini-sculpture pool", () => {
  const sections: SectionId[] = ["projects", "experience", "demos", "library", "about"];

  for (const section of sections) {
    it(`gives every ${section} item a full ${MINI_SCULPTURE_CUBES}-cube mini sculpture`, () => {
      const items = getItemsForSection(section, "all", "");
      const targets = computeAllCubeTargets(items, section, null, null, 0, -2.0);

      expect(targets).toHaveLength(SWARM_POOL_COUNT);
      const expectedActive = items.length * MINI_SCULPTURE_CUBES;
      expect(expectedActive).toBeLessThanOrEqual(SWARM_POOL_COUNT);

      for (let i = 0; i < expectedActive; i++) {
        expect(targets[i].scale).toBeGreaterThan(0);
      }
      for (let i = expectedActive; i < SWARM_POOL_COUNT; i++) {
        expect(targets[i].scale).toBe(0);
      }
    });
  }

  it("renders exactly 120 active cubes in hero mode and hides surplus pool slots", () => {
    const projects = getItemsForSection("projects", "all", "");
    const targets = computeAllCubeTargets(projects, "projects", projects[0], null, 0, -2.0);

    expect(targets).toHaveLength(SWARM_POOL_COUNT);
    for (let i = 0; i < CUBE_COUNT; i++) {
      expect(targets[i].scale).toBeGreaterThan(0);
    }
    for (let i = CUBE_COUNT; i < SWARM_POOL_COUNT; i++) {
      expect(targets[i].scale).toBe(0);
    }
  });

  it("renders identical full 12-cube mini geometry for NFL Rulebook Verification, PipsNet, and Risk across Projects and Demos", () => {
    const projectItems = getItemsForSection("projects", "all", "");
    const demoItems = getItemsForSection("demos", "all", "");
    const projectTargets = computeAllCubeTargets(projectItems, "projects", null, null, 1.0, -2.0);
    const demoTargets = computeAllCubeTargets(demoItems, "demos", null, null, 1.0, -2.0);

    for (const slug of ["nfl-rulebook-verification", "pipsnet", "risk"]) {
      const pIdx = projectItems.findIndex((item) => item.slug === slug);
      const dIdx = demoItems.findIndex((item) => item.slug === slug);
      expect(pIdx).toBeGreaterThanOrEqual(0);
      expect(dIdx).toBeGreaterThanOrEqual(0);

      const pSlice = projectTargets.slice(pIdx * MINI_SCULPTURE_CUBES, (pIdx + 1) * MINI_SCULPTURE_CUBES);
      const dSlice = demoTargets.slice(dIdx * MINI_SCULPTURE_CUBES, (dIdx + 1) * MINI_SCULPTURE_CUBES);

      expect(pSlice.map((c) => c.color)).toEqual(dSlice.map((c) => c.color));
      expect(pSlice.map((c) => Number(c.scale.toFixed(4)))).toEqual(
        dSlice.map((c) => Number(c.scale.toFixed(4))),
      );
    }
  });
});
