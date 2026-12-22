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

// Jewel-modern Staggered Polarity Shells + (1,0,3,2) Fractal + Ambient-Halo palette
const INDIGO = "#4f46e5";
const INDIGO_DEEP = "#312e81";
const VIOLET_SOFT = "#a5b4fc";
const TEAL = "#0d9488";
const CYAN_SOFT = "#2dd4bf";
const CORAL = "#e11d48";
const AMBER = "#d97706";
const GOLD = "#f59e0b";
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
// 1. CHAMPION: STAGGERED (R=4, s=2) POLARITY SHELLS + (1,0,3,2) BITFLIP WAVE
//    + AMBIENT-HALO RING + EMERALD LEAN 4 PROOF SEAL
//    Exact 120 cubes: Polarity Shells Plinth (36) + (1,0,3,2) 4-Quadrant Wave
//    Towers (60) + Floating Emerald Lean 4 Proof Seal (24) = 120!
// ============================================================================
const STAGGERED_SHELLS_WAVE_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // 1. Staggered Polarity Shells & Halo Ring Base (36 cubes)
  const ringColors = [INDIGO, TEAL, VIOLET_SOFT, CORAL];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const stagger = i % 2 === 0 ? 1.18 : 0.96;
    pts.push({
      x: Math.cos(a) * stagger,
      y: -1.04,
      z: Math.sin(a) * (stagger * 0.78),
      s: 0.24,
      c: ringColors[i % 4],
      tag: "shell-ring",
      step: i,
    });
    pts.push({
      x: Math.cos(a) * 0.72,
      y: -1.16,
      z: Math.sin(a) * 0.56,
      s: 0.18,
      c: SLATE_DEEP,
      tag: "shell-core",
      step: i,
    });
    pts.push({
      x: Math.cos(a) * stagger,
      y: -0.82,
      z: Math.sin(a) * (stagger * 0.78),
      s: 0.13,
      c: i % 4 === 0 ? GOLD : PEARL,
      tag: "halo-tick",
      step: i,
    });
  }

  // 2. Base-4 (1, 0, 3, 2) Fractal Wave Columns (4 quadrants x 15 cubes = 60 cubes)
  const perm = [1, 0, 3, 2];
  const quadColors = [TEAL, CYAN_SOFT, INDIGO, VIOLET_SOFT];
  for (let q = 0; q < 4; q++) {
    const xBase = -0.96 + q * 0.56;
    const yBase = -0.46 + perm[q] * 0.44;
    const col = quadColors[q];
    // Recursive sub-blocks inside each quadrant (base-4 nested (1,0,3,2) -> 4 sub-steps x 3 cubes + 3 frame cubes = 15)
    for (let sub = 0; sub < 4; sub++) {
      const sx = xBase + (sub - 1.5) * 0.12;
      const sy = yBase + (perm[sub] - 1.5) * 0.11;
      pts.push({ x: sx, y: sy, z: 0.10, s: 0.16, c: col, tag: "wave", step: q * 4 + sub });
      pts.push({ x: sx, y: sy, z: -0.10, s: 0.15, c: INDIGO_DEEP, tag: "wave-back", step: q * 4 + sub });
      pts.push({ x: sx, y: sy + 0.08, z: 0.0, s: 0.11, c: PEARL, tag: "wave-cap", step: q * 4 + sub });
    }
    // Bridge ribbon connecting quadrant centers
    pts.push({ x: xBase + 0.24, y: yBase, z: 0.0, s: 0.12, c: GOLD, tag: "ribbon", step: q });
    pts.push({ x: xBase, y: yBase - 0.22, z: 0.0, s: 0.14, c: col, tag: "pillar", step: q });
    pts.push({ x: xBase, y: yBase + 0.22, z: 0.0, s: 0.13, c: AMBER, tag: "cap", step: q });
  }

  // 3. Floating Emerald Lean 4 Proof Seal at upper right (24 cubes)
  const bx = 0.94;
  const by = 0.88;
  const bz = 0.26;
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      pts.push({
        x: bx + dx * 0.14,
        y: by + dy * 0.14,
        z: bz - 0.08,
        s: 0.14,
        c: PROOF_EMERALD,
        tag: "badge",
      });
    }
  }
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    pts.push({
      x: bx + Math.cos(a) * 0.28,
      y: by + Math.sin(a) * 0.28,
      z: bz,
      s: 0.11,
      c: CYAN_SOFT,
      tag: "badge",
    });
  }
  const checkCoords: Array<[number, number]> = [
    [-0.14, -0.02],
    [-0.07, -0.09],
    [0.0, -0.02],
    [0.07, 0.05],
    [0.14, 0.12],
    [0.19, 0.17],
  ];
  for (const [cx, cy] of checkCoords) {
    pts.push({
      x: bx + cx,
      y: by + cy,
      z: bz + 0.10,
      s: 0.12,
      c: PEARL,
      tag: "badge-check",
    });
  }

  return pts;
})();

// 2. MUSEUM VARIANT A: P_16 Ambient-Halo 4-Cycle Ring (120 cubes)
const DIGRAPH_HALO_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  // Inner convex hull core [-14, 9] (40 cubes)
  for (let i = 0; i < 40; i++) {
    const ix = (i % 5) - 2;
    const iy = Math.floor(i / 5) % 4 - 1.5;
    const iz = Math.floor(i / 20) - 0.5;
    pts.push({
      x: ix * 0.20,
      y: iy * 0.20,
      z: iz * 0.26,
      s: 0.16,
      c: i % 2 === 0 ? TEAL : SLATE_DEEP,
      tag: "hull",
      step: i,
    });
  }
  // Outer ambient-halo 4-cycle {-22, -18, -21, -17} orbit (80 cubes)
  const orbitColors = [TEAL, CORAL, AMBER, CORAL];
  for (let i = 0; i < 80; i++) {
    const a = (i / 80) * Math.PI * 2;
    const r = i % 20 < 4 ? 1.24 : 1.08;
    const col = orbitColors[Math.floor(i / 20) % 4];
    pts.push({
      x: Math.cos(a) * r,
      y: Math.sin(a) * r * 0.72,
      z: Math.sin(a * 2) * 0.28,
      s: i % 20 < 4 ? 0.22 : 0.14,
      c: i % 20 < 4 ? PEARL : col,
      tag: "halo",
      step: i,
    });
  }
  return pts;
})();

// 3. MUSEUM VARIANT B: 102-Node 6-Corridor Langlands Knowledge Graph Orbit (120 cubes)
const LANGLANDS_ORBIT_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  const corColors = [TEAL, AMBER, VIOLET_SOFT, CORAL, GOLD, INDIGO];
  // Central #195 hub (12 cubes)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    pts.push({
      x: Math.cos(a) * 0.24,
      y: Math.sin(a) * 0.24,
      z: (i % 3 - 1) * 0.14,
      s: 0.19,
      c: i % 2 === 0 ? PEARL : INDIGO,
      tag: "hub",
    });
  }
  // 6 Langlands corridors radiating outward (6 x 18 = 108 cubes)
  for (let c = 0; c < 6; c++) {
    const baseAngle = (c / 6) * Math.PI * 2;
    const col = corColors[c];
    for (let k = 1; k <= 18; k++) {
      const f = k / 18;
      const r = 0.34 + f * 0.94;
      const twist = baseAngle + f * 0.55;
      pts.push({
        x: Math.cos(twist) * r,
        y: Math.sin(twist) * r * 0.85,
        z: Math.sin(f * Math.PI * 2 + c) * 0.32,
        s: k === 18 ? 0.24 : 0.13,
        c: k % 6 === 0 ? PEARL : col,
        tag: "corridor",
        step: c * 18 + k,
      });
    }
  }
  return pts;
})();

export const VARIANTS_ERDOS_195: Record<string, VariantEvaluator> = {
  // 1. CHAMPION: Staggered (R=4, s=2) Polarity Shells + (1,0,3,2) Fractal Wave + Lean 4 Seal
  "erdos-staggered-shells-wave": {
    hero(idx, _count, t) {
      const rotY = -0.22 + Math.sin(t * 0.34) * 0.28;
      const rotX = 0.20;
      const p = STAGGERED_SHELLS_WAVE_120[idx % STAGGERED_SHELLS_WAVE_120.length];

      let ly = p.y;
      let sc = p.s;
      let col = p.c;

      if (p.tag === "badge" || p.tag === "badge-check") {
        ly += Math.sin(t * 2.1) * 0.08;
      } else if (p.tag === "wave" || p.tag === "wave-cap") {
        const pulse = Math.sin(t * 2.5 - (p.step ?? 0) * 0.38) * 0.5 + 0.5;
        ly += (pulse - 0.5) * 0.06;
        sc = p.s * (0.94 + pulse * 0.14);
      } else if (p.tag === "halo-tick") {
        ly += Math.sin(t * 2.0 + (p.step ?? 0) * 0.5) * 0.04;
      }

      const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.55, rotY, 0, sc, col);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.22 + Math.sin(t * 0.48) * 0.30;
      // 12-cube mini silhouette: staggered ring (4) + (1,0,3,2) stepped wave (4) + bridge (3) + emerald seal (1)
      const pts: Array<[number, number, number, string, number]> = [
        [-0.28, -0.30, 0.08, INDIGO, 0.88],
        [0.0, -0.30, 0.14, TEAL, 0.88],
        [0.28, -0.30, 0.08, VIOLET_SOFT, 0.88],
        [0.0, -0.30, -0.14, CORAL, 0.84],
        // (1, 0, 3, 2) wave towers
        [-0.30, 0.02, 0.06, TEAL, 0.90],
        [-0.10, -0.12, 0.08, CYAN_SOFT, 0.90],
        [0.10, 0.30, 0.06, INDIGO, 0.94],
        [0.28, 0.16, 0.04, VIOLET_SOFT, 0.90],
        // Gold connector accents
        [-0.20, -0.04, 0.0, GOLD, 0.72],
        [0.0, 0.10, 0.0, GOLD, 0.72],
        [0.19, 0.23, 0.0, AMBER, 0.72],
        // Floating emerald Lean 4 proof seal
        [0.34, 0.38 + Math.sin(t * 2.2) * 0.05, 0.10, PROOF_EMERALD, 0.94],
      ];
      const p = pts[idx % pts.length];
      const [dx, dy, dz] = rotateYX(p[0] * boost, p[1] * boost, p[2] * boost, rotY, 0.20);
      return { dx, dy, dz, rx: 0.20, ry: rotY, rz: 0, scale: sc * p[4], color: p[3] };
    },
  },

  // 2. MUSEUM VARIANT A: P_16 Ambient-Halo 4-Cycle Orbit
  "erdos-digraph-halo-ring": {
    hero(idx, _count, t) {
      const rotY = -0.18 + Math.sin(t * 0.32) * 0.26;
      const rotX = 0.18;
      const p = DIGRAPH_HALO_120[idx % DIGRAPH_HALO_120.length];
      let ly = p.y;
      if (p.tag === "halo") ly += Math.sin(t * 2.2 + (p.step ?? 0) * 0.2) * 0.05;
      const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.18 + Math.sin(t * 0.45) * 0.26;
      const a = (idx / 12) * Math.PI * 2;
      const r = idx < 4 ? 0.12 : 0.32;
      const col = idx < 4 ? TEAL : idx % 2 === 0 ? CORAL : AMBER;
      const [dx, dy, dz] = rotateYX(Math.cos(a) * r * boost, Math.sin(a) * r * boost, 0, rotY, 0.18);
      return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * 0.86, color: col };
    },
  },

  // 3. MUSEUM VARIANT B: 6-Corridor Langlands Knowledge Graph Spiral
  "erdos-langlands-orbit": {
    hero(idx, _count, t) {
      const rotY = -0.16 + Math.sin(t * 0.30) * 0.26;
      const rotX = 0.16;
      const p = LANGLANDS_ORBIT_120[idx % LANGLANDS_ORBIT_120.length];
      let ly = p.y;
      if (p.tag === "corridor") {
        ly += Math.sin(t * 2.1 + (p.step ?? 0) * 0.15) * 0.04;
      }
      const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.16 + Math.sin(t * 0.45) * 0.24;
      const a = (idx / 12) * Math.PI * 2;
      const r = 0.26;
      const palette = [TEAL, AMBER, VIOLET_SOFT, CORAL, GOLD, INDIGO];
      const [dx, dy, dz] = rotateYX(Math.cos(a) * r * boost, Math.sin(a) * r * boost, 0, rotY, 0.18);
      return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * 0.88, color: palette[idx % 6] };
    },
  },
};
