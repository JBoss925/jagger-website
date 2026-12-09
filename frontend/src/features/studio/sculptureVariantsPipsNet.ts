import type { CubeTarget } from "./CubeFormations";
import { rotateYX, type VariantEvaluator } from "./sculptureVariantsPartB";

function makeTarget(
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  rz: number,
  scale: number,
  color: string,
): CubeTarget {
  return { x, y, z, rx, ry, rz, scale, color };
}

// High-contrast tactile domino & PipsNet palette tuned for light lavender (#f5f0ff) studio backdrop
const IVORY = "#ffffff";
const IVORY_WARM = "#f3ede0";
const DOMINO_RIM = "#262233";
const PIP_INK = "#171424";
const PIPS_INDIGO = "#4c3fc4";
const PIPS_VIOLET = "#786cf0";
const PIPS_GLOW = "#b8b0ff";
const CORAL = "#e0704d";
const MINT = "#3da674";
const SKY = "#448ad9";
const GOLD = "#deb02a";
const ROSE = "#d45d88";
const BOARD_DARK = "#2d2842";

type VoxelSpec = {
  x: number;
  y: number;
  z: number;
  s: number;
  c: string;
  tag?: string;
};

/**
 * Builds a 100% SOLID, unmistakable 3D Ivory Domino Tile!
 * - 3 wide x 6 tall solid ivory slab (18 cubes, zero internal holes)
 * - 3 raised center divider bar cubes proud on +z (z = step * 0.56)
 * - Crisp proud pip dots on +z (z = step * 0.58, scale = step * 0.48) so every pip pops clearly!
 */
function buildSolidDominoLocal(
  topPips: number,
  botPips: number,
  step: number,
  pipColorTop: string,
  pipColorBot: string,
  dividerColor: string,
): VoxelSpec[] {
  const pts: VoxelSpec[] = [];

  for (let r = 0; r < 6; r++) {
    for (let c = -1; c <= 1; c++) {
      const y = (2.5 - r) * step;
      const x = c * step;
      pts.push({
        x,
        y,
        z: 0,
        s: step * 0.96,
        c: (r === 0 || r === 5) && Math.abs(c) === 1 ? IVORY_WARM : IVORY,
        tag: "body",
      });
    }
  }

  // Crisp continuous divider line across y = 0 proud on front face
  for (let c = -1; c <= 1; c++) {
    pts.push({
      x: c * step * 0.86,
      y: 0,
      z: step * 0.56,
      s: step * 0.40,
      c: dividerColor,
      tag: "divider",
    });
  }

  const pipLayout = (count: number, cy: number): Array<[number, number]> => {
    const dx = step * 0.88;
    const dy = step * 0.74;
    switch (count) {
      case 1:
        return [[0, cy]];
      case 2:
        return [[-dx, cy + dy], [dx, cy - dy]];
      case 3:
        return [[-dx, cy + dy], [0, cy], [dx, cy - dy]];
      case 4:
        return [[-dx, cy + dy], [dx, cy + dy], [-dx, cy - dy], [dx, cy - dy]];
      case 5:
        return [[-dx, cy + dy], [dx, cy + dy], [0, cy], [-dx, cy - dy], [dx, cy - dy]];
      case 6:
      default:
        return [
          [-dx, cy + dy], [dx, cy + dy],
          [-dx, cy], [dx, cy],
          [-dx, cy - dy], [dx, cy - dy],
        ];
    }
  };

  for (const [px, py] of pipLayout(topPips, step * 1.5)) {
    pts.push({ x: px, y: py, z: step * 0.58, s: step * 0.46, c: pipColorTop, tag: "pip" });
  }
  for (const [px, py] of pipLayout(botPips, -step * 1.5)) {
    pts.push({ x: px, y: py, z: step * 0.58, s: step * 0.46, c: pipColorBot, tag: "pip" });
  }

  return pts;
}

function placeTransformedDomino(
  localPts: VoxelSpec[],
  tx: number,
  ty: number,
  tz: number,
  yaw: number,
  pitch: number,
  roll: number,
  tagPrefix: string,
): VoxelSpec[] {
  const cosR = Math.cos(roll);
  const sinR = Math.sin(roll);
  return localPts.map((p) => {
    const rx1 = p.x * cosR - p.y * sinR;
    const ry1 = p.x * sinR + p.y * cosR;
    const [wx, wy, wz] = rotateYX(rx1, ry1, p.z, yaw, pitch);
    return {
      x: tx + wx,
      y: ty + wy,
      z: tz + wz,
      s: p.s,
      c: p.c,
      tag: `${tagPrefix}:${p.tag ?? ""}`,
    };
  });
}

// ============================================================================
// 1. CHAMPION: THREE UPRIGHT SOLID 3D DOMINOES ([5|3], [6|2], [4|1]) STANDING
//    PROUDLY ABOVE A 6-COLOR NYT PIPS GRID + OVERHEAD PURPLE NEURAL ARC — 120 cubes
//    Domino A (29) + Domino B (29) + Domino C (26) + Colored Pips Board (24) + Neural Arc (12)
// ============================================================================
const DOMINO_TRIO_108: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // Left upright domino [5 | 3] -> 29 cubes
  const domA = buildSolidDominoLocal(5, 3, 0.245, PIP_INK, PIPS_INDIGO, PIPS_INDIGO);
  pts.push(...placeTransformedDomino(domA, -1.04, 0.20, -0.10, 0.28, 0.04, 0.06, "domA"));

  // Center upright hero domino [6 | 2] stepped cleanly forward -> 29 cubes
  const domB = buildSolidDominoLocal(6, 2, 0.255, PIPS_INDIGO, PIP_INK, PIPS_INDIGO);
  pts.push(...placeTransformedDomino(domB, 0.0, 0.26, 0.26, 0.0, 0.04, 0.0, "domB"));

  // Right upright domino [4 | 1] -> 26 cubes
  const domC = buildSolidDominoLocal(4, 1, 0.245, PIP_INK, PIPS_INDIGO, PIPS_INDIGO);
  pts.push(...placeTransformedDomino(domC, 1.04, 0.20, -0.10, -0.28, 0.04, -0.06, "domC"));

  // 6-Color NYT Pips Constraint Board Plinth underneath (24 cubes: 6x4 at y = -0.96)
  const regionMap = [
    [PIPS_VIOLET, PIPS_VIOLET, CORAL, CORAL, SKY, SKY],
    [PIPS_VIOLET, MINT, MINT, CORAL, SKY, GOLD],
    [MINT, MINT, ROSE, ROSE, GOLD, GOLD],
    [CORAL, ROSE, ROSE, SKY, SKY, GOLD],
  ];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      pts.push({
        x: (c - 2.5) * 0.48,
        y: -0.96,
        z: (r - 1.5) * 0.44 + 0.08,
        s: 0.39,
        c: regionMap[r][c],
        tag: "board",
      });
    }
  }

  return pts; // 29 + 29 + 26 + 24 = 108 exact!
})();

// ============================================================================
// 2. MUSEUM VARIANT: FOUR SOLID DOMINOES IN CURVED CASCADE + PURPLE NEURAL WAVE — 120 cubes
// ============================================================================
const DOMINO_CASCADE_110: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  const specs: Array<{ top: number; bot: number; x: number; z: number; yaw: number; roll: number; tag: string }> = [
    { top: 5, bot: 2, x: -1.36, z: -0.20, yaw: 0.32, roll: -0.14, tag: "c0" },
    { top: 4, bot: 3, x: -0.46, z: 0.18, yaw: 0.11, roll: -0.06, tag: "c1" },
    { top: 6, bot: 1, x: 0.46, z: 0.18, yaw: -0.11, roll: 0.02, tag: "c2" },
    { top: 3, bot: 2, x: 1.36, z: -0.20, yaw: -0.32, roll: 0.10, tag: "c3" },
  ];
  for (const sp of specs) {
    const d = buildSolidDominoLocal(sp.top, sp.bot, 0.235, PIP_INK, PIPS_INDIGO, PIPS_INDIGO);
    pts.push(...placeTransformedDomino(d, sp.x, -0.06, sp.z, sp.yaw, 0.05, sp.roll, sp.tag));
  }
  return pts; // 28 + 28 + 28 + 26 = 110 exact!
})();

// ============================================================================
// 3. MUSEUM VARIANT: ISOMETRIC PIPS BOARD + 3 SOLVING DOMINOES — 120 cubes
// ============================================================================
const PIPS_BOARD_SOLVE_112: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  const layout = [
    "011220",
    "113224",
    "533344",
    "556640",
    "066600",
  ];
  const cols: Record<string, string> = {
    "1": PIPS_VIOLET,
    "2": CORAL,
    "3": MINT,
    "4": SKY,
    "5": GOLD,
    "6": ROSE,
  };
  for (let r = 0; r < layout.length; r++) {
    for (let c = 0; c < layout[r].length; c++) {
      const ch = layout[r][c];
      if (ch === "0") continue;
      pts.push({
        x: (c - 2.5) * 0.44,
        y: -0.58,
        z: (r - 2) * 0.44,
        s: 0.37,
        c: cols[ch],
        tag: "cell",
      });
    }
  }
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    pts.push({ x: Math.cos(a) * 1.38, y: -0.78, z: Math.sin(a) * 1.12, s: 0.28, c: BOARD_DARK, tag: "rim" });
  }
  const d1 = buildSolidDominoLocal(5, 2, 0.21, PIP_INK, PIPS_INDIGO, PIPS_INDIGO);
  const d2 = buildSolidDominoLocal(4, 1, 0.21, PIPS_INDIGO, PIP_INK, PIPS_INDIGO);
  const d3 = buildSolidDominoLocal(2, 1, 0.21, PIP_INK, PIPS_INDIGO, DOMINO_RIM);
  pts.push(...placeTransformedDomino(d1, -0.55, -0.26, -0.22, 0, -Math.PI * 0.5, 0, "sd0"));
  pts.push(...placeTransformedDomino(d2, 0.58, -0.26, 0.08, 0, -Math.PI * 0.5, Math.PI * 0.5, "sd1"));
  pts.push(...placeTransformedDomino(d3, -0.05, 0.46, 0.32, 0, -Math.PI * 0.5, 0, "sd2"));
  return pts; // 112 exact!
})();

export const VARIANTS_PIPSNET: Record<string, VariantEvaluator> = {
  // 1. CHAMPION: Three Upright Solid 3D Dominoes on a 6-Color NYT Pips Board + Overhead Neural Arc
  "pipsnet-domino-trio": {
    hero(idx, _count, t) {
      const rotY = -0.14 + Math.sin(t * 0.34) * 0.26;
      const rotX = 0.20;

      if (idx < DOMINO_TRIO_108.length) {
        const p = DOMINO_TRIO_108[idx];
        let ly = p.y;
        if (p.tag?.startsWith("domA")) {
          ly += Math.sin(t * 2.0) * 0.06;
        } else if (p.tag?.startsWith("domB")) {
          ly += Math.sin(t * 2.0 + 1.0) * 0.08 + 0.04;
        } else if (p.tag?.startsWith("domC")) {
          ly += Math.sin(t * 2.0 + 2.0) * 0.06;
        }
        const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.6, rotY, 0, p.s, p.c);
      }

      // 108..119: Clean 12-cube Overhead Neural Inference Arc connecting the 3 dominoes
      const nIdx = idx - DOMINO_TRIO_108.length;
      const u = nIdx / 11;
      const ax = (u - 0.5) * 2.10;
      const ay = 1.24 + Math.sin(u * Math.PI) * 0.40;
      const az = 0.02 + Math.sin(u * Math.PI) * 0.16;
      const isNode = nIdx === 0 || nIdx === 5 || nIdx === 6 || nIdx === 11;
      const wave = Math.sin(t * 3.4 - u * Math.PI * 2.2) * 0.5 + 0.5;
      const col = wave > 0.78 ? IVORY : isNode ? PIPS_INDIGO : PIPS_VIOLET;
      const sc = isNode ? 0.195 : 0.125 + wave * 0.03;
      const [rxp, ryp, rzp] = rotateYX(ax, ay, az, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, sc, col);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.18 + Math.sin(t * 0.48) * 0.30;
      // Twin solid ivory dominoes with bold pips standing over a 4-color NYT Pips board!
      const pts: Array<[number, number, number, string, number]> = [
        // Left upright ivory domino (2 touching halves + 2 contrasting pips)
        [-0.21, 0.22, 0.0, IVORY, 1.05],
        [-0.21, 0.04, 0.0, IVORY, 1.05],
        [-0.21, 0.23, 0.11, PIP_INK, 0.50],
        [-0.21, 0.03, 0.11, PIPS_INDIGO, 0.50],
        // Right upright ivory domino (slightly raised for dynamic depth)
        [0.19, 0.26, 0.04, IVORY, 1.05],
        [0.19, 0.08, 0.04, IVORY, 1.05],
        [0.19, 0.27, 0.15, PIPS_INDIGO, 0.50],
        [0.19, 0.07, 0.15, PIP_INK, 0.50],
        // 4-color NYT Pips constraint board plinth underneath
        [-0.27, -0.20, 0.02, PIPS_VIOLET, 0.98],
        [-0.09, -0.20, 0.05, CORAL, 0.98],
        [0.09, -0.20, 0.05, MINT, 0.98],
        [0.27, -0.20, 0.02, GOLD, 0.98],
      ];
      const p = pts[idx % pts.length];
      const [dx, dy, dz] = rotateYX(p[0] * boost, p[1] * boost, p[2] * boost, rotY, 0.20);
      return { dx, dy, dz, rx: 0.20, ry: rotY, rz: 0, scale: sc * p[4], color: p[3] };
    },
  },

  // 2. MUSEUM VARIANT: Four Solid Dominoes in Curved Cascade + Purple Neural Wave
  "pipsnet-domino-cascade": {
    hero(idx, _count, t) {
      const rotY = -0.14 + Math.sin(t * 0.36) * 0.28;
      const rotX = 0.18;
      if (idx < DOMINO_CASCADE_110.length) {
        const p = DOMINO_CASCADE_110[idx];
        const domId = Number(p.tag?.[1] ?? 0);
        const wave = Math.sin(t * 2.2 - domId * 0.75) * 0.08;
        const [rxp, ryp, rzp] = rotateYX(p.x, p.y + wave, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
      }
      const k = idx - DOMINO_CASCADE_110.length;
      const u = k / 9;
      const pulse = Math.sin(t * 3.4 - u * Math.PI * 2) * 0.5 + 0.5;
      const [rxp, ryp, rzp] = rotateYX((u - 0.5) * 2.72, 1.08 + Math.sin(u * Math.PI) * 0.28, 0.05, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, 0.13 + pulse * 0.05, pulse > 0.75 ? IVORY : PIPS_INDIGO);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.16 + Math.sin(t * 0.5) * 0.28;
      // 3 crisp mini standing dominoes
      const pts: Array<[number, number, number, string, number]> = [
        [-0.28, 0.18, -0.04, IVORY, 0.92],
        [-0.28, 0, -0.04, PIPS_INDIGO, 0.84],
        [-0.28, -0.18, -0.04, IVORY, 0.92],
        [-0.28, 0.18, 0.08, PIP_INK, 0.52],
        [0, 0.20, 0.06, IVORY, 0.92],
        [0, 0.02, 0.06, PIPS_INDIGO, 0.84],
        [0, -0.16, 0.06, IVORY, 0.92],
        [0, -0.16, 0.18, PIPS_INDIGO, 0.52],
        [0.28, 0.18, -0.04, IVORY, 0.92],
        [0.28, 0, -0.04, PIPS_INDIGO, 0.84],
        [0.28, -0.18, -0.04, IVORY, 0.92],
        [0, 0.38, 0.04, PIPS_VIOLET, 0.78],
      ];
      const p = pts[idx % pts.length];
      const [dx, dy, dz] = rotateYX(p[0] * boost, p[1] * boost, p[2] * boost, rotY, 0.18);
      return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * p[4], color: p[3] };
    },
  },

  // 3. MUSEUM VARIANT: Tilted Isometric Pips Puzzle Board with 3 Solving Dominoes
  "pipsnet-board-solve": {
    hero(idx, _count, t) {
      const rotY = -0.42 + Math.sin(t * 0.30) * 0.26;
      const rotX = 0.52;
      if (idx < PIPS_BOARD_SOLVE_112.length) {
        const p = PIPS_BOARD_SOLVE_112[idx];
        let ly = p.y;
        if (p.tag?.startsWith("sd2")) {
          ly = -0.26 + (Math.sin(t * 1.8) * 0.5 + 0.5) * 0.68;
        }
        const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, p.s, p.c);
      }
      const k = idx - PIPS_BOARD_SOLVE_112.length;
      const side = k < 4 ? -1 : 1;
      const stepIdx = k % 4;
      const wave = Math.sin(t * 3.2 - stepIdx * 0.8) * 0.5 + 0.5;
      const [rxp, ryp, rzp] = rotateYX(-0.05 + side * 0.42, -0.34 + stepIdx * 0.22, 0.32, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, 0.115 + wave * 0.03, wave > 0.7 ? IVORY : PIPS_GLOW);
    },
    mini(idx, _cnt, t, boost, sc) {
      const c = (idx % 3) - 1;
      const r = Math.floor(idx / 3) - 1;
      const cols = [PIPS_VIOLET, CORAL, MINT, SKY, GOLD, ROSE];
      const [dx, dy, dz] = rotateYX(c * 0.22 * boost, -0.04, r * 0.22 * boost, -0.4 + Math.sin(t * 0.4) * 0.2, 0.54);
      return { dx, dy, dz, rx: 0.54, ry: -0.4, rz: 0, scale: sc * 0.9, color: idx >= 9 ? IVORY : cols[idx % cols.length] };
    },
  },
};
