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

// Jewel-modern Ramsey Graph + Symmetric GH + Lean 4 Verification palette for light lavender (#f5f0ff) studio backdrop
const INDIGO = "#4f46e5";
const INDIGO_DEEP = "#312e81";
const VIOLET = "#7c3aed";
const CORAL = "#e11d48";
const CORAL_SOFT = "#fb7185";
const TEAL = "#0d9488";
const GOLD = "#eab308";
const PEARL = "#f8fafc";
const PROOF_EMERALD = "#15803d";
const PROOF_MINT = "#4ade80";
const SLATE_DEEP = "#262347";

type VoxelSpec = {
  x: number;
  y: number;
  z: number;
  s: number;
  c: string;
  tag?: string;
  edgeIdx?: number;
  step?: number;
};

// ============================================================================
// 1. CHAMPION: 2-COLORED K5 RAMSEY POLYTOPE OVER SYMMETRIC GH MATRIX PLINTH +
//    FLOATING EMERALD LEAN 4 PROOF CHECKMARK SEAL
//    Exact 120 cubes: GH Matrix Plinth (36) + 5 Pentagon Vertices (20) +
//    10 Colored K5 Edges (40) + Emerald Proof Checkmark Seal (24) = 120!
// ============================================================================
const RAMSEY_POLYTOPE_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // 1. 6x6 Symmetric Generalized Hadamard Matrix Plinth (36 cubes at y = -1.08)
  const ghPalette = [INDIGO, CORAL, TEAL];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const symColorIdx = (r * c + r + c) % 3;
      const isDiag = r === c;
      pts.push({
        x: (c - 2.5) * 0.44,
        y: -1.08,
        z: (r - 2.5) * 0.36,
        s: 0.36,
        c: isDiag ? GOLD : ghPalette[symColorIdx],
        tag: "plinth",
      });
    }
  }

  // 2. Five Vertices of K5 arranged in an upright pentagon (5 x 4 = 20 cubes)
  const verts: Array<[number, number, number]> = [];
  const R = 1.06;
  const cy = 0.42;
  for (let v = 0; v < 5; v++) {
    const a = Math.PI / 2 + (v * 2 * Math.PI) / 5;
    verts.push([Math.cos(a) * R - 0.16, cy + Math.sin(a) * R, 0.08]);
  }
  for (const [vx, vy, vz] of verts) {
    pts.push({ x: vx, y: vy, z: vz + 0.12, s: 0.21, c: PEARL, tag: "vertex" });
    pts.push({ x: vx, y: vy, z: vz - 0.12, s: 0.21, c: INDIGO_DEEP, tag: "vertex" });
    pts.push({ x: vx + 0.11, y: vy, z: vz, s: 0.16, c: VIOLET, tag: "vertex" });
    pts.push({ x: vx - 0.11, y: vy, z: vz, s: 0.16, c: VIOLET, tag: "vertex" });
  }

  // 3. All 10 Edges of K5: 5 Outer Pentagon Edges (Indigo C5) + 5 Inner Star Edges (Coral C5)
  //    4 evenly-spaced cubes per edge = 40 cubes!
  const edges: Array<[number, number, string, number]> = [
    // Outer C5 (Indigo)
    [0, 1, INDIGO, 0],
    [1, 2, INDIGO, 1],
    [2, 3, INDIGO, 2],
    [3, 4, INDIGO, 3],
    [4, 0, INDIGO, 4],
    // Inner complementary C5 star (Coral-Rose)
    [0, 2, CORAL, 5],
    [2, 4, CORAL, 6],
    [4, 1, CORAL, 7],
    [1, 3, CORAL, 8],
    [3, 0, CORAL, 9],
  ];
  for (const [aIdx, bIdx, col, edgeIdx] of edges) {
    const [ax, ay, az] = verts[aIdx];
    const [bx, by, bz] = verts[bIdx];
    const zOffset = edgeIdx >= 5 ? -0.14 : 0.14;
    for (let k = 1; k <= 4; k++) {
      const f = k / 5;
      pts.push({
        x: ax + (bx - ax) * f,
        y: ay + (by - ay) * f,
        z: az + (bz - az) * f + zOffset,
        s: edgeIdx >= 5 ? 0.135 : 0.15,
        c: col,
        tag: edgeIdx >= 5 ? "star-edge" : "ring-edge",
        edgeIdx,
        step: k,
      });
    }
  }

  // 4. Floating Emerald Lean 4 Proof Checkmark Shield at upper-right (24 cubes)
  const bx = 1.48;
  const by = 0.86;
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
    pts.push({
      x: bx + dx,
      y: by + dy,
      z: bz - 0.06,
      s: 0.19,
      c: PROOF_EMERALD,
      tag: "badge",
    });
  }
  const checkPts: Array<[number, number]> = [
    [-0.22, 0.04], [-0.14, -0.04], [-0.06, -0.14], [0.02, -0.22],
    [0.10, -0.12], [0.18, -0.02], [0.26, 0.08], [0.34, 0.18],
    [0.02, -0.06], [0.12, 0.06],
  ];
  for (const [dx, dy] of checkPts) {
    pts.push({
      x: bx + dx,
      y: by + dy,
      z: bz + 0.10,
      s: 0.145,
      c: PEARL,
      tag: "badge-check",
    });
  }

  return pts; // 36 + 20 + 40 + 24 = 120 exact!
})();

// ============================================================================
// 2. MUSEUM VARIANT A: FORBIDDEN K_{2,5} BIPARTITE LATTICE + RAINBOW PARTITION
//    Exact 120 cubes
// ============================================================================
const BIPARTITE_K25_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  // Left part (2 large anchor hubs x 6 cubes = 12)
  const leftY = [0.58, -0.58];
  for (const ly of leftY) {
    for (let dx = -1; dx <= 1; dx += 2) {
      for (let dz = -1; dz <= 1; dz++) {
        pts.push({
          x: -1.16 + dx * 0.10,
          y: ly,
          z: dz * 0.14,
          s: 0.21,
          c: PEARL,
          tag: "left-node",
        });
      }
    }
  }
  // Right part (5 target hubs x 6 cubes = 30)
  const rightY = [1.16, 0.58, 0.0, -0.58, -1.16];
  for (const ry of rightY) {
    for (let dx = -1; dx <= 1; dx += 2) {
      for (let dz = -1; dz <= 1; dz++) {
        pts.push({
          x: 1.16 + dx * 0.09,
          y: ry,
          z: dz * 0.13,
          s: 0.19,
          c: INDIGO_DEEP,
          tag: "right-node",
        });
      }
    }
  }
  // 10 complete bipartite edges K_{2,5} (6 cubes each = 60 cubes), 3-colored without monochromatic K_{2,5}
  const edgeColors = [INDIGO, CORAL, TEAL];
  let edgeIdx = 0;
  for (let li = 0; li < 2; li++) {
    for (let ri = 0; ri < 5; ri++) {
      const col = edgeColors[(li * 2 + ri) % 3];
      for (let step = 1; step <= 6; step++) {
        const f = step / 7;
        pts.push({
          x: -1.16 + 2.32 * f,
          y: leftY[li] + (rightY[ri] - leftY[li]) * f,
          z: (li === 0 ? 0.14 : -0.14) + Math.sin(f * Math.PI) * 0.08,
          s: 0.13,
          c: col,
          tag: "bip-edge",
          edgeIdx,
          step,
        });
      }
      edgeIdx++;
    }
  }
  // Base plinth (6x3 = 18 cubes)
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      pts.push({
        x: (c - 2.5) * 0.48,
        y: -1.52,
        z: (r - 1) * 0.34,
        s: 0.32,
        c: (r + c) % 2 === 0 ? SLATE_DEEP : VIOLET,
        tag: "base",
      });
    }
  }
  return pts; // 12 + 30 + 60 + 18 = 120 exact!
})();

// ============================================================================
// 3. MUSEUM VARIANT B: SYMMETRIC GH MATRIX RELIEF + SPECTRAL TRACE HALO
//    Exact 120 cubes
// ============================================================================
const HADAMARD_SPECTRAL_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  const cols = [INDIGO, CORAL, TEAL, GOLD];
  // 6x6 double-sided Symmetric GH relief tablet (72 cubes)
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const g = (r * c + (r ^ c)) % 4;
      const px = (c - 2.5) * 0.34;
      const py = (2.5 - r) * 0.34;
      pts.push({ x: px, y: py, z: 0.12, s: 0.27, c: cols[g], tag: "cell-front" });
      pts.push({ x: px, y: py, z: -0.12, s: 0.25, c: SLATE_DEEP, tag: "cell-back" });
    }
  }
  // 24 spectral trace vertical pillars behind/below
  for (let i = 0; i < 24; i++) {
    const colIdx = i % 6;
    const tier = Math.floor(i / 6);
    pts.push({
      x: (colIdx - 2.5) * 0.42,
      y: -1.36 + tier * 0.16,
      z: 0.42,
      s: 0.14,
      c: tier === 3 ? PROOF_MINT : VIOLET,
      tag: "spectrum",
      step: colIdx,
    });
  }
  // 24 orbiting spectral halo cubes around the matrix
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    pts.push({
      x: Math.cos(a) * 1.48,
      y: Math.sin(a) * 1.48,
      z: 0.0,
      s: 0.115,
      c: i % 3 === 0 ? PEARL : i % 2 === 0 ? CORAL_SOFT : INDIGO,
      tag: "halo",
      step: i,
    });
  }
  return pts; // 72 + 24 + 24 = 120 exact!
})();

export const VARIANTS_ERDOS_558: Record<string, VariantEvaluator> = {
  // 1. CHAMPION: 2-Colored K5 Ramsey Polytope + Symmetric GH Matrix Plinth + Lean 4 Proof Seal
  "erdos-ramsey-polytope": {
    hero(idx, _count, t) {
      const rotY = -0.22 + Math.sin(t * 0.34) * 0.28;
      const rotX = 0.20;
      const p = RAMSEY_POLYTOPE_120[idx % RAMSEY_POLYTOPE_120.length];

      let ly = p.y;
      let sc = p.s;
      let col = p.c;

      if (p.tag === "badge" || p.tag === "badge-check") {
        ly += Math.sin(t * 2.1) * 0.08;
      } else if (p.tag === "ring-edge" || p.tag === "star-edge") {
        const wave = Math.sin(t * 2.8 - (p.edgeIdx ?? 0) * 0.6 - (p.step ?? 0) * 0.5) * 0.5 + 0.5;
        sc = p.s * (0.92 + wave * 0.18);
        if (wave > 0.86) col = PEARL;
      } else if (p.tag === "vertex") {
        const pulse = Math.sin(t * 1.8 + idx * 0.4) * 0.03;
        ly += pulse;
      }

      const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.55, rotY, 0, sc, col);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.20 + Math.sin(t * 0.48) * 0.30;
      // Unmistakable mini K5 Ramsey ring + Symmetric GH 3-color plinth + floating emerald proof gem (12 cubes)
      const pts: Array<[number, number, number, string, number]> = [
        // 3-color Symmetric GH plinth base (3 cubes)
        [-0.24, -0.30, 0.0, INDIGO, 0.94],
        [0.0, -0.30, 0.0, CORAL, 0.94],
        [0.24, -0.30, 0.0, TEAL, 0.94],
        // 5 pentagon vertices of K5 (5 cubes)
        [0.0, 0.36, 0.02, PEARL, 0.92],
        [0.30, 0.14, 0.02, PEARL, 0.90],
        [0.19, -0.10, 0.02, PEARL, 0.90],
        [-0.19, -0.10, 0.02, PEARL, 0.90],
        [-0.30, 0.14, 0.02, PEARL, 0.90],
        // 3 colored Ramsey edge highlights inside the pentagon (3 cubes)
        [-0.14, 0.24, 0.08, INDIGO, 0.78],
        [0.14, 0.24, 0.08, CORAL, 0.78],
        [0.0, 0.04, -0.06, GOLD, 0.80],
        // Floating emerald Lean 4 proof seal gem at upper right (1 cube)
        [0.34, 0.36 + Math.sin(t * 2.2) * 0.05, 0.10, PROOF_EMERALD, 0.94],
      ];
      const p = pts[idx % pts.length];
      const [dx, dy, dz] = rotateYX(p[0] * boost, p[1] * boost, p[2] * boost, rotY, 0.20);
      return { dx, dy, dz, rx: 0.20, ry: rotY, rz: 0, scale: sc * p[4], color: p[3] };
    },
  },

  // 2. MUSEUM VARIANT A: Forbidden K_{2,5} Bipartite Lattice
  "erdos-bipartite-grid": {
    hero(idx, _count, t) {
      const rotY = -0.18 + Math.sin(t * 0.32) * 0.24;
      const rotX = 0.16;
      const p = BIPARTITE_K25_120[idx % BIPARTITE_K25_120.length];
      let sc = p.s;
      let col = p.c;
      if (p.tag === "bip-edge") {
        const wave = Math.sin(t * 2.6 - (p.step ?? 0) * 0.7 - (p.edgeIdx ?? 0) * 0.4) * 0.5 + 0.5;
        sc = p.s * (0.9 + wave * 0.22);
        if (wave > 0.88) col = PEARL;
      }
      const [rxp, ryp, rzp] = rotateYX(p.x, p.y, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, sc, col);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.18 + Math.sin(t * 0.45) * 0.26;
      const pts: Array<[number, number, number, string]> = [
        [-0.30, 0.16, 0, PEARL], [-0.30, -0.16, 0, PEARL],
        [0.30, 0.32, 0, INDIGO_DEEP], [0.30, 0.16, 0, INDIGO_DEEP], [0.30, 0.0, 0, INDIGO_DEEP],
        [0.30, -0.16, 0, INDIGO_DEEP], [0.30, -0.32, 0, INDIGO_DEEP],
        [0.0, 0.24, 0.06, INDIGO], [0.0, 0.08, -0.06, CORAL], [0.0, -0.08, 0.06, TEAL],
        [0.0, -0.24, -0.06, GOLD], [0.0, 0.0, 0.12, PROOF_MINT],
      ];
      const p = pts[idx % pts.length];
      const [dx, dy, dz] = rotateYX(p[0] * boost, p[1] * boost, p[2] * boost, rotY, 0.18);
      return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * 0.88, color: p[3] };
    },
  },

  // 3. MUSEUM VARIANT B: Symmetric GH Matrix Relief + Spectral Eigenvalue Halo
  "erdos-hadamard-cube": {
    hero(idx, _count, t) {
      const rotY = -0.16 + Math.sin(t * 0.30) * 0.26;
      const rotX = 0.18;
      const p = HADAMARD_SPECTRAL_120[idx % HADAMARD_SPECTRAL_120.length];
      let lx = p.x;
      let ly = p.y;
      if (p.tag === "halo") {
        const a = ((p.step ?? 0) / 24) * Math.PI * 2 + t * 0.55;
        lx = Math.cos(a) * 1.48;
        ly = Math.sin(a) * 1.48;
      } else if (p.tag === "spectrum") {
        ly += Math.sin(t * 2.4 + (p.step ?? 0) * 0.8) * 0.08;
      }
      const [rxp, ryp, rzp] = rotateYX(lx, ly, p.z, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.16 + Math.sin(t * 0.45) * 0.24;
      const col = (idx % 4) - 1.5;
      const row = Math.floor(idx / 4) - 1;
      const palette = [INDIGO, CORAL, TEAL, GOLD];
      const c = palette[(idx + row + 4) % 4];
      const [dx, dy, dz] = rotateYX(col * 0.19 * boost, row * 0.22 * boost, 0, rotY, 0.18);
      return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * 0.88, color: c };
    },
  },
};
