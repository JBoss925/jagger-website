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

// Jewel-modern Covering System + Adaptive CoverTree + Pratt Verification palette
const TEAL = "#0d9488";
const TEAL_DEEP = "#115e59";
const CYAN_SOFT = "#2dd4bf";
const AMBER = "#d97706";
const GOLD = "#f59e0b";
const INDIGO = "#4f46e5";
const CORAL = "#e11d48";
const PEARL = "#f8fafc";
const PROOF_EMERALD = "#15803d";
const SLATE_DEEP = "#1e293b";

type VoxelSpec = {
  x: number;
  y: number;
  z: number;
  s: number;
  c: string;
  tag?: string;
  step?: number;
};

// ============================================================================
// 1. CHAMPION: MODULAR CALENDAR CLOCKWORK RING + 3-WAY ADAPTIVE COVERTREE
//    SPIRE + FLOATING EMERALD LEAN 4 PROOF CHECKMARK SEAL
//    Exact 120 cubes: 12-Residue Modular Clock Ring (36) + Branching 3-Way
//    CoverTree Spire & Terminal Leaves (60) + Emerald Lean 4 Proof Seal (24) = 120!
// ============================================================================
const COVERING_TREE_CLOCK_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // 1. Modular Calendar Clockwork Plinth (12 residue ticks x 3 cubes = 36 cubes at y = -1.04)
  const modColors = [TEAL, AMBER, INDIGO, CORAL];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rx = Math.cos(a) * 1.18;
    const rz = Math.sin(a) * 0.92;
    const col = modColors[i % 4];
    pts.push({ x: rx, y: -1.04, z: rz, s: 0.25, c: col, tag: "ring", step: i });
    pts.push({
      x: Math.cos(a) * 0.86,
      y: -1.16,
      z: Math.sin(a) * 0.68,
      s: 0.19,
      c: SLATE_DEEP,
      tag: "ring-inner",
      step: i,
    });
    pts.push({
      x: Math.cos(a) * 1.18,
      y: -0.82,
      z: Math.sin(a) * 0.92,
      s: 0.13,
      c: i % 3 === 1 ? CYAN_SOFT : PEARL,
      tag: "ring-tick",
      step: i,
    });
  }

  // 2. Branching Adaptive CoverTree Spire (60 cubes: Root + 3 main branches + sub-branches + leaves)
  // Root node at top center (-0.18, 1.16, 0) -> 6 cubes
  const rootPos: [number, number, number] = [-0.18, 1.16, 0.04];
  for (let dx = -1; dx <= 1; dx += 2) {
    for (let dy = -1; dy <= 1; dy += 2) {
      pts.push({
        x: rootPos[0] + dx * 0.10,
        y: rootPos[1] + dy * 0.09,
        z: rootPos[2],
        s: 0.19,
        c: PEARL,
        tag: "root",
      });
    }
  }
  pts.push({ x: rootPos[0], y: rootPos[1], z: rootPos[2] + 0.14, s: 0.20, c: TEAL, tag: "root" });
  pts.push({ x: rootPos[0], y: rootPos[1], z: rootPos[2] - 0.14, s: 0.20, c: TEAL_DEEP, tag: "root" });

  // Depth-1 three-way mod-3 split targets: 0 mod 3 (left), 1 mod 3 leaf q=3 (center), 2 mod 3 (right)
  const d1Targets: Array<[number, number, number, string]> = [
    [-1.02, 0.42, 0.08, INDIGO],
    [-0.18, 0.36, 0.18, CYAN_SOFT],
    [0.64, 0.42, -0.06, AMBER],
  ];
  // 3 edges from root to d1 (4 cubes each = 12 cubes) + 3 d1 hubs (2 cubes each = 6 cubes)
  d1Targets.forEach(([tx, ty, tz, col], bIdx) => {
    for (let k = 1; k <= 4; k++) {
      const f = k / 5;
      pts.push({
        x: rootPos[0] + (tx - rootPos[0]) * f,
        y: rootPos[1] + (ty - rootPos[1]) * f,
        z: rootPos[2] + (tz - rootPos[2]) * f,
        s: 0.14,
        c: col,
        tag: "branch",
        step: bIdx * 4 + k,
      });
    }
    pts.push({ x: tx, y: ty, z: tz + 0.08, s: 0.22, c: PEARL, tag: "node", step: bIdx });
    pts.push({ x: tx, y: ty, z: tz - 0.08, s: 0.22, c: col, tag: "node", step: bIdx });
  });

  // Depth-2 fan-out from 0 mod 3 (3 sub-branches) and 2 mod 3 (3 sub-branches) -> 6 leaves
  // Each of 6 sub-branches: 4 edge cubes + 2 leaf crystal cubes = 36 cubes!
  // Total spire = 6 + 12 + 6 + 36 = 60 exact!
  const subBranches: Array<[[number, number, number], [number, number, number], string]> = [
    [[-1.02, 0.42, 0.08], [-1.42, -0.34, 0.34], TEAL],
    [[-1.02, 0.42, 0.08], [-1.02, -0.40, -0.26], INDIGO],
    [[-1.02, 0.42, 0.08], [-0.58, -0.36, 0.28], CYAN_SOFT],
    [[0.64, 0.42, -0.06], [0.22, -0.36, 0.28], GOLD],
    [[0.64, 0.42, -0.06], [0.64, -0.40, -0.30], AMBER],
    [[0.64, 0.42, -0.06], [1.06, -0.34, 0.16], CORAL],
  ];
  subBranches.forEach(([src, dst, col], sIdx) => {
    for (let k = 1; k <= 4; k++) {
      const f = k / 5;
      pts.push({
        x: src[0] + (dst[0] - src[0]) * f,
        y: src[1] + (dst[1] - src[1]) * f,
        z: src[2] + (dst[2] - src[2]) * f,
        s: 0.125,
        c: col,
        tag: "branch",
        step: sIdx * 3 + k,
      });
    }
    pts.push({ x: dst[0], y: dst[1], z: dst[2], s: 0.21, c: col, tag: "leaf", step: sIdx });
    pts.push({ x: dst[0], y: dst[1] - 0.14, z: dst[2], s: 0.15, c: PEARL, tag: "leaf", step: sIdx });
  });

  // 3. Floating Emerald Lean 4 Proof Checkmark Shield at upper right (24 cubes)
  const bx = 1.44;
  const by = 0.88;
  const bz = 0.24;
  const shieldRing: Array<[number, number]> = [
    [-0.36, 0.38], [-0.12, 0.38], [0.12, 0.38], [0.36, 0.38],
    [-0.36, 0.14], [0.36, 0.14],
    [-0.36, -0.10], [0.36, -0.10],
    [-0.24, -0.32], [0.24, -0.32],
    [0.0, -0.48], [0.0, 0.48],
    [-0.12, -0.42], [0.12, -0.42],
  ];
  for (const [dx, dy] of shieldRing) {
    pts.push({ x: bx + dx, y: by + dy, z: bz - 0.06, s: 0.19, c: PROOF_EMERALD, tag: "badge" });
  }
  const checkPts: Array<[number, number]> = [
    [-0.22, 0.04], [-0.14, -0.04], [-0.06, -0.14], [0.02, -0.22],
    [0.10, -0.12], [0.18, -0.02], [0.26, 0.08], [0.34, 0.18],
    [0.02, -0.06], [0.12, 0.06],
  ];
  for (const [dx, dy] of checkPts) {
    pts.push({ x: bx + dx, y: by + dy, z: bz + 0.10, s: 0.145, c: PEARL, tag: "badge-check" });
  }

  return pts; // 36 + 60 + 24 = 120 exact!
})();

// ============================================================================
// 2. MUSEUM VARIANT A: EVEN/ODD PARITY SPLIT PRISM
//    Exact 120 cubes: Central Parity Divider (20) + System O Teal Crystal (50) +
//    System E Amber-Gold Crystal (50) = 120!
// ============================================================================
const PARITY_PRISM_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  // Central vertical parity divider wall (4x5 = 20 cubes)
  for (let r = 0; r < 5; r++) {
    for (let d = 0; d < 4; d++) {
      pts.push({
        x: 0,
        y: (r - 2) * 0.42,
        z: (d - 1.5) * 0.34,
        s: 0.17,
        c: (r + d) % 2 === 0 ? PEARL : SLATE_DEEP,
        tag: "divider",
      });
    }
  }
  // Left half: System O verified 17-smooth crystal cluster (50 cubes)
  for (let i = 0; i < 50; i++) {
    const layer = Math.floor(i / 10);
    const slot = i % 10;
    const a = (slot / 10) * Math.PI * 2 + layer * 0.25;
    const rad = 0.56 - Math.abs(layer - 2) * 0.11;
    pts.push({
      x: -0.96 + Math.cos(a) * rad * 0.72,
      y: (layer - 2) * 0.44,
      z: Math.sin(a) * rad,
      s: 0.21,
      c: slot % 3 === 0 ? CYAN_SOFT : TEAL,
      tag: "sys-o",
      step: i,
    });
  }
  // Right half: System E conservation-bound crystal cluster (50 cubes)
  for (let i = 0; i < 50; i++) {
    const layer = Math.floor(i / 10);
    const slot = i % 10;
    const a = (slot / 10) * Math.PI * 2 - layer * 0.25;
    const rad = 0.56 - Math.abs(layer - 2) * 0.11;
    pts.push({
      x: 0.96 + Math.cos(a) * rad * 0.72,
      y: (layer - 2) * 0.44,
      z: Math.sin(a) * rad,
      s: 0.21,
      c: slot % 3 === 0 ? GOLD : AMBER,
      tag: "sys-e",
      step: i,
    });
  }
  return pts; // 20 + 50 + 50 = 120 exact!
})();

// ============================================================================
// 3. MUSEUM VARIANT B: 17-SMOOTH PRATT PRIME TOWER & CONSERVATION WALL
//    Exact 120 cubes: 7 Prime Factor Pillars (2,3,5,7,11,13,17 -> 7x12 = 84) +
//    BLS 1.72 Threshold Ribbon (24) + Base Plinth (12) = 120!
// ============================================================================
const PRATT_LATTICE_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  const heights = [12, 11, 9, 8, 6, 5, 5]; // sum = 56; let's use exact 7x12 = 84 with dual columns
  const cols = [TEAL, CYAN_SOFT, INDIGO, AMBER, GOLD, CORAL, PROOF_EMERALD];
  for (let p = 0; p < 7; p++) {
    const x = (p - 3) * 0.42;
    const h = heights[p];
    for (let k = 0; k < 12; k++) {
      const y = -1.16 + k * 0.20;
      const active = k < h;
      pts.push({
        x,
        y,
        z: active ? 0.10 : -0.22,
        s: active ? 0.20 : 0.12,
        c: active ? cols[p] : SLATE_DEEP,
        tag: "pillar",
        step: p * 12 + k,
      });
    }
  }
  // Horizontal BLS 1.72 Threshold Ribbon (24 cubes)
  for (let i = 0; i < 24; i++) {
    const f = i / 23;
    pts.push({
      x: -1.52 + f * 3.04,
      y: 0.34,
      z: 0.42,
      s: 0.115,
      c: i % 2 === 0 ? CORAL : PEARL,
      tag: "ribbon",
      step: i,
    });
  }
  // Base Plinth (12 cubes)
  for (let i = 0; i < 12; i++) {
    pts.push({
      x: (i - 5.5) * 0.28,
      y: -1.44,
      z: 0.0,
      s: 0.24,
      c: i % 2 === 0 ? TEAL_DEEP : SLATE_DEEP,
      tag: "base",
    });
  }
  return pts; // 84 + 24 + 12 = 120 exact!
})();

export const VARIANTS_ERDOS_273: Record<string, VariantEvaluator> = {
  // 1. CHAMPION: Modular Calendar Clockwork Ring + Adaptive CoverTree Spire + Lean 4 Proof Seal
  "erdos-covering-tree-clock": {
    hero(idx, _count, t) {
      const rotY = -0.20 + Math.sin(t * 0.34) * 0.28;
      const rotX = 0.20;
      const p = COVERING_TREE_CLOCK_120[idx % COVERING_TREE_CLOCK_120.length];

      let ly = p.y;
      let sc = p.s;
      let col = p.c;

      if (p.tag === "badge" || p.tag === "badge-check") {
        ly += Math.sin(t * 2.1) * 0.08;
      } else if (p.tag === "branch") {
        const wave = Math.sin(t * 2.7 - (p.step ?? 0) * 0.45) * 0.5 + 0.5;
        sc = p.s * (0.92 + wave * 0.18);
        if (wave > 0.88) col = PEARL;
      } else if (p.tag === "ring-tick" || p.tag === "leaf") {
        ly += Math.sin(t * 2.2 + (p.step ?? 0) * 0.6) * 0.04;
      }

      const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.55, rotY, 0, sc, col);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.20 + Math.sin(t * 0.48) * 0.30;
      // Unmistakable mini 3-way CoverTree + modular clock base + floating emerald Lean proof gem (12 cubes)
      const pts: Array<[number, number, number, string, number]> = [
        // Modular base ring (4 cubes)
        [-0.26, -0.30, 0.08, TEAL, 0.90],
        [0.0, -0.30, 0.14, AMBER, 0.90],
        [0.26, -0.30, 0.08, INDIGO, 0.90],
        [0.0, -0.30, -0.14, CORAL, 0.86],
        // CoverTree root at top (1 cube)
        [-0.04, 0.36, 0.02, PEARL, 0.96],
        // 3 depth-1 branches (3 cubes)
        [-0.24, 0.14, 0.04, INDIGO, 0.84],
        [-0.04, 0.12, 0.08, CYAN_SOFT, 0.86],
        [0.18, 0.14, -0.02, AMBER, 0.84],
        // 3 terminal leaves (3 cubes)
        [-0.32, -0.06, 0.08, TEAL, 0.82],
        [-0.04, -0.08, 0.10, CYAN_SOFT, 0.82],
        [0.24, -0.06, 0.04, GOLD, 0.82],
        // Floating emerald Lean 4 proof seal gem at upper right (1 cube)
        [0.34, 0.36 + Math.sin(t * 2.2) * 0.05, 0.10, PROOF_EMERALD, 0.94],
      ];
      const p = pts[idx % pts.length];
      const [dx, dy, dz] = rotateYX(p[0] * boost, p[1] * boost, p[2] * boost, rotY, 0.20);
      return { dx, dy, dz, rx: 0.20, ry: rotY, rz: 0, scale: sc * p[4], color: p[3] };
    },
  },

  // 2. MUSEUM VARIANT A: Even/Odd Parity Split Prism
  "erdos-parity-prism": {
    hero(idx, _count, t) {
      const rotY = -0.18 + Math.sin(t * 0.32) * 0.26;
      const rotX = 0.18;
      const p = PARITY_PRISM_120[idx % PARITY_PRISM_120.length];
      let ly = p.y;
      if (p.tag === "sys-o") ly += Math.sin(t * 2.0 + (p.step ?? 0) * 0.3) * 0.05;
      else if (p.tag === "sys-e") ly -= Math.sin(t * 2.0 + (p.step ?? 0) * 0.3) * 0.05;
      const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.18 + Math.sin(t * 0.45) * 0.26;
      const side = idx < 5 ? -0.24 : idx < 10 ? 0.24 : 0;
      const y = ((idx % 5) - 2) * 0.14;
      const col = idx < 5 ? TEAL : idx < 10 ? GOLD : PEARL;
      const [dx, dy, dz] = rotateYX(side * boost, y * boost, 0, rotY, 0.18);
      return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * 0.88, color: col };
    },
  },

  // 3. MUSEUM VARIANT B: 17-Smooth Pratt Prime Tower & Conservation Wall
  "erdos-pratt-lattice": {
    hero(idx, _count, t) {
      const rotY = -0.16 + Math.sin(t * 0.30) * 0.26;
      const rotX = 0.16;
      const p = PRATT_LATTICE_120[idx % PRATT_LATTICE_120.length];
      let ly = p.y;
      if (p.tag === "ribbon") {
        ly += Math.sin(t * 2.4 + (p.step ?? 0) * 0.4) * 0.04;
      }
      const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.16 + Math.sin(t * 0.45) * 0.24;
      const col = (idx % 4) - 1.5;
      const row = Math.floor(idx / 4) - 1;
      const palette = [TEAL, CYAN_SOFT, AMBER, CORAL];
      const [dx, dy, dz] = rotateYX(col * 0.19 * boost, row * 0.22 * boost, 0, rotY, 0.18);
      return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * 0.88, color: palette[idx % 4] };
    },
  },
};
