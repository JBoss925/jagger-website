import { describe, expect, it } from "vitest";
import {
  CUBE_COUNT,
  MINI_SCULPTURE_CUBES,
  SWARM_POOL_COUNT,
  computeAllCubeTargets,
} from "./CubeFormations";
import { SECTIONS, getItemsForSection, type SectionId } from "./spatialModel";

describe("CubeFormations dynamic mini-sculpture pool", () => {
  const sections: SectionId[] = ["experience", "research", "systems", "play", "about"];

  it("exposes the five top-level tabs in Experience · Research · Systems · Play · About order with 8 / 7 / 5 projects", () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(sections);
    expect(getItemsForSection("research")).toHaveLength(8);
    expect(getItemsForSection("systems")).toHaveLength(7);
    expect(getItemsForSection("play")).toHaveLength(5);
  });

  for (const section of sections) {
    it(`gives every ${section} item a full ${MINI_SCULPTURE_CUBES}-cube mini sculpture`, () => {
      const items = getItemsForSection(section, "");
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
    for (const section of ["research", "systems", "play"] as const) {
      const items = getItemsForSection(section, "");
      const targets = computeAllCubeTargets(items, section, items[0], null, 0.37, -2.0);

      expect(targets).toHaveLength(SWARM_POOL_COUNT);
      for (let i = 0; i < CUBE_COUNT; i++) {
        expect(targets[i].scale).toBeGreaterThan(0);
      }
      for (let i = CUBE_COUNT; i < SWARM_POOL_COUNT; i++) {
        expect(targets[i].scale).toBe(0);
      }
    }
  });
});
