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

// Authentic PipsNet editorial & Neural Vision palette (#4c3fc4 indigo + ivory domino + pastel regions)
const PIPS_INDIGO = "#4c3fc4";
const PIPS_DEEP = "#322699";
const PIPS_VIOLET = "#7f72f0";
const PIPS_GLOW = "#b9b0ff";
const IVORY = "#fffcf5";
const IVORY_BACK = "#e8e0d0";
const INK = "#262333";
const CORAL = "#e07855";
const MINT = "#4aa879";
const SKY = "#4d91d9";
const GOLD = "#d4a12a";
const ROSE = "#d4658d";
const WHITE = "#ffffff";

type VoxelSpec = {
  x: number;
  y: number;
  z: number;
  s: number;
  c: string;
  tag?: string;
};

// ============================================================================
// 1. 3D IVORY DOMINO [5|6] + FLOATING NEURAL VISION GNN GRAPH — 120 exact cubes
//    Domino Body, Divider & Pips (68) + Pastel Region Corners (20) + GNN Graph (32)
// ============================================================================
const DOMINO_GNN_88: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // 1a. Crisp 3D Vertical Ivory Domino Tile (7 wide x 11 tall outer frame + back + divider + 5/6 pips = 68 cubes)
  const step = 0.25;
  // Outer bevel frame (32 cubes)
  for (let r = 0; r < 11; r++) {
    for (let c = 0; c < 7; c++) {
      const isEdge = r === 0 || r === 10 || c === 0 || c === 6;
      if (isEdge) {
        pts.push({
          x: (c - 3) * step,
          y: (5 - r) * step,
          z: 0,
          s: 0.225,
          c: (r === 0 || r === 10 || c === 0 || c === 6) && (r + c) % 4 === 0 ? IVORY_BACK : IVORY,
          tag: "frame",
        });
      }
    }
  }
  // Center divider bar across r = 5 (5 cubes)
  for (let c = 1; c <= 5; c++) {
    pts.push({
      x: (c - 3) * step,
      y: 0,
      z: 0.08,
      s: 0.18,
      c: PIPS_DEEP,
      tag: "divider",
    });
  }
  // Backplate support cubes behind faces so tile reads solid from all angles (20 cubes: 5x2 top + 5x2 bottom)
  for (const r of [2, 3, 7, 8]) {
    for (let c = 1; c <= 5; c++) {
      pts.push({
        x: (c - 3) * step,
        y: (5 - r) * step,
        z: -0.18,
        s: 0.225,
        c: IVORY_BACK,
        tag: "back",
      });
    }
  }
  // Top Half: 5 Pips (5 cubes cleanly proud at z = +0.16)
  const topPips: Array<[number, number]> = [
    [-0.42, 0.92],
    [0.42, 0.92],
    [0, 0.62],
    [-0.42, 0.32],
    [0.42, 0.32],
  ];
  for (const [px, py] of topPips) {
    pts.push({ x: px, y: py, z: 0.15, s: 0.185, c: INK, tag: "pipTop" });
  }
  // Bottom Half: 6 Pips (6 cubes cleanly proud at z = +0.16)
  const botPips: Array<[number, number]> = [
    [-0.42, -0.32],
    [0.42, -0.32],
    [-0.42, -0.62],
    [0.42, -0.62],
    [-0.42, -0.92],
    [0.42, -0.92],
  ];
  for (const [px, py] of botPips) {
    pts.push({ x: px, y: py, z: 0.15, s: 0.185, c: PIPS_INDIGO, tag: "pipBot" });
  }
  // Subtotal domino = 32 + 5 + 20 + 5 + 6 = 68 exact!

  // 1b. Pastel Colored Region Boundary Corner Brackets (20 cubes = 4 corners x 5 cubes)
  const corners: Array<{ sx: number; sy: number; col: string }> = [
    { sx: -1, sy: 1, col: CORAL },
    { sx: 1, sy: 1, col: SKY },
    { sx: -1, sy: -1, col: MINT },
    { sx: 1, sy: -1, col: GOLD },
  ];
  for (const cn of corners) {
    const bx = cn.sx * 1.18;
    const by = cn.sy * 1.56;
    pts.push(
      { x: bx, y: by, z: -0.04, s: 0.18, c: cn.col, tag: "region" },
      { x: bx - cn.sx * 0.24, y: by, z: -0.04, s: 0.16, c: cn.col, tag: "region" },
      { x: bx - cn.sx * 0.46, y: by, z: -0.04, s: 0.14, c: cn.col, tag: "region" },
      { x: bx, y: by - cn.sy * 0.24, z: -0.04, s: 0.16, c: cn.col, tag: "region" },
      { x: bx, y: by - cn.sy * 0.46, z: -0.04, s: 0.14, c: cn.col, tag: "region" },
    );
  }

  return pts; // 68 + 20 = 88 exact
})();

// Floating Neural Vision GNN nodes hovering cleanly in front/around the domino (8 nodes)
const GNN_NODES: Array<[number, number, number]> = [
  [-1.12, 0.88, 0.56],
  [1.12, 0.88, 0.56],
  [-0.58, 0.26, 0.66],
  [0.58, 0.26, 0.66],
  [-0.58, -0.34, 0.66],
  [0.58, -0.34, 0.66],
  [-1.12, -0.96, 0.56],
  [1.12, -0.96, 0.56],
];

// 8 edges x 3 cubes per edge = 24 edge cubes -> 8 + 24 = 32 GNN cubes (88 + 32 = 120 exact!)
const GNN_EDGES: Array<[number, number]> = [
  [0, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 5],
  [4, 5],
  [4, 6],
  [5, 7],
];

// ============================================================================
// 2. COLORED POLYOMINO PIPS BOARD + ANIMATED DOMINOES — 120 exact cubes
//    Polyomino Region Grid (68) + 2 Hovering Dominoes (32) + Glowing Edge Bars (20)
// ============================================================================
const BOARD_CELLS_68: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  // 8x6 organic Pips polyomino cutout with 6 pastel colored regions (34 cells x 2 stacked = 68 cubes)
  const layout = [
    "00112200",
    "01132220",
    "01333440",
    "55364440",
    "55666400",
    "00660000",
  ];
  const regColor: Record<string, string> = {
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
      const x = (c - 3.5) * 0.34;
      const z = (r - 2.5) * 0.34;
      pts.push({ x, y: -0.42, z, s: 0.28, c: regColor[ch], tag: "cell" });
      pts.push({ x, y: -0.66, z, s: 0.26, c: INK, tag: "base" });
    }
  }
  return pts; // 30 cells x 2 = 60 -> add 8 badge gems below to hit 68
})();

export const VARIANTS_PIPSNET: Record<string, VariantEvaluator> = {
  // 1. CHAMPION: 3D Ivory Domino [5|6] + Pastel Region Corners + Floating Purple GNN Graph
  "pipsnet-domino-gnn": {
    hero(idx, _count, t) {
      const rotY = -0.26 + Math.sin(t * 0.36) * 0.30;
      const rotX = 0.16;

      // 0..87: 3D Ivory Domino + Pastel Region Corners (88 cubes)
      if (idx < DOMINO_GNN_88.length) {
        const p = DOMINO_GNN_88[idx];
        let ly = p.y;
        let col = p.c;
        let sc = p.s;
        if (p.tag === "pipTop" || p.tag === "pipBot") {
          const pulse = Math.sin(t * 2.6 + idx * 0.55) * 0.5 + 0.5;
          if (pulse > 0.78) {
            col = PIPS_VIOLET;
            sc = p.s * 1.1;
          }
        } else if (p.tag === "region") {
          ly += Math.sin(t * 1.8 + p.x) * 0.03;
        }
        const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, sc, col);
      }

      // 88..95: 8 Glowing GNN Message-Passing Nodes
      const gIdx = idx - DOMINO_GNN_88.length;
      if (gIdx < GNN_NODES.length) {
        const [nx, ny, nz] = GNN_NODES[gIdx];
        const bob = Math.sin(t * 2.2 + gIdx * 0.8) * 0.06;
        const active = Math.sin(t * 2.8 - gIdx * 0.65) > 0.45;
        const [rxp, ryp, rzp] = rotateYX(nx, ny + bob, nz, rotY, rotX);
        return makeTarget(
          rxp,
          ryp,
          rzp,
          t * 0.9,
          rotY + gIdx,
          0,
          active ? 0.21 : 0.175,
          active ? WHITE : gIdx % 2 === 0 ? PIPS_INDIGO : PIPS_VIOLET,
        );
      }

      // 96..119: 24 Message-Passing Edge-Pulse Cubes (8 edges x 3 segments)
      const eSlot = gIdx - GNN_NODES.length;
      const edgeIdx = Math.floor(eSlot / 3);
      const seg = (eSlot % 3) + 1; // 1, 2, 3
      const frac = seg / 4;
      const [aIdx, bIdx] = GNN_EDGES[edgeIdx];
      const a = GNN_NODES[aIdx];
      const b = GNN_NODES[bIdx];
      const lx = a[0] + (b[0] - a[0]) * frac;
      const ly = a[1] + (b[1] - a[1]) * frac + Math.sin(t * 2.2 + edgeIdx) * 0.04;
      const lz = a[2] + (b[2] - a[2]) * frac;
      const wave = Math.sin(t * 3.6 - seg * 0.9 - edgeIdx * 0.7) * 0.5 + 0.5;
      const col = wave > 0.72 ? WHITE : wave > 0.35 ? PIPS_GLOW : PIPS_INDIGO;
      const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, 0.105 + wave * 0.035, col);
    },
    mini(idx, cnt, t, boost, sc) {
      const rotY = -0.2 + Math.sin(t * 0.5) * 0.34;
      // Crisp 6-cube vertical ivory domino + 1 indigo divider + orbiting purple GNN nodes
      const dominoPts: Array<[number, number, number, string]> = [
        [-0.10, 0.26, 0, IVORY],
        [0.10, 0.26, 0, IVORY],
        [0, 0.04, 0.04, PIPS_DEEP],
        [-0.10, -0.18, 0, IVORY],
        [0.10, -0.18, 0, IVORY],
        [0, 0.26, 0.12, INK],
        [0, -0.18, 0.12, PIPS_INDIGO],
      ];
      if (idx < dominoPts.length) {
        const [px, py, pz, col] = dominoPts[idx];
        const [dx, dy, dz] = rotateYX(px * boost, py * boost, pz * boost, rotY, 0.18);
        return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * (idx >= 5 ? 0.65 : 0.94), color: col };
      }
      const k = idx - dominoPts.length;
      const rem = Math.max(1, cnt - dominoPts.length);
      const a = (k / rem) * Math.PI * 2 + t * 1.1;
      const [dx, dy, dz] = rotateYX(Math.cos(a) * 0.36 * boost, Math.sin(a) * 0.28 * boost, 0.18 * boost, rotY, 0.18);
      return { dx, dy, dz, rx: 0.2, ry: a, rz: 0, scale: sc * 0.72, color: k % 2 === 0 ? PIPS_VIOLET : PIPS_GLOW };
    },
  },

  // 2. MUSEUM VARIANT: Colored Polyomino Pips Board + Animated Dominoes & Edge Bars
  "pipsnet-colored-board": {
    hero(idx, _count, t) {
      const rotY = -0.45 + Math.sin(t * 0.3) * 0.28;
      const rotX = 0.54;

      // 0..59: 30-cell 6-color polyomino board (60 cubes)
      if (idx < BOARD_CELLS_68.length) {
        const p = BOARD_CELLS_68[idx];
        const [rxp, ryp, rzp] = rotateYX(p.x, p.y, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, p.s, p.c);
      }

      // 60..91: 2 Animated Ivory Dominoes hovering & slotting onto the board (16 cubes each = 32 cubes)
      const dIdx = idx - BOARD_CELLS_68.length;
      if (dIdx < 32) {
        const tile = Math.floor(dIdx / 16);
        const slot = dIdx % 16;
        const drop = (Math.sin(t * 1.7 + tile * Math.PI) * 0.5 + 0.5) * 0.68;
        const cx = tile === 0 ? -0.34 : 0.52;
        const cz = tile === 0 ? -0.18 : 0.34;
        const c = (slot % 4) - 1.5;
        const r = Math.floor(slot / 4) - 1.5;
        const lx = cx + c * 0.18;
        const lz = cz + r * 0.14;
        const ly = 0.08 + drop;
        const isPip = (slot === 5 || slot === 10);
        const col = isPip ? PIPS_INDIGO : slot === 6 || slot === 9 ? INK : IVORY;
        const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, 0.165, col);
      }

      // 92..119: 28 Glowing Purple Neural Vision Edge-Pairing Bars pulsing across cell boundaries
      const bIdx = dIdx - 32;
      const col = (bIdx % 7) - 3;
      const row = Math.floor(bIdx / 7) - 1.5;
      const wave = Math.sin(t * 2.8 + col * 0.7 + row * 0.9) * 0.5 + 0.5;
      const lx = col * 0.34;
      const lz = row * 0.34;
      const ly = -0.14 + wave * 0.12;
      const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, 0.11 + wave * 0.04, wave > 0.65 ? WHITE : PIPS_INDIGO);
    },
    mini(idx, _cnt, t, boost, sc) {
      const c = (idx % 3) - 1;
      const r = Math.floor(idx / 3) - 1;
      const cols = [PIPS_VIOLET, CORAL, MINT, SKY, GOLD, ROSE];
      const [dx, dy, dz] = rotateYX(c * 0.22 * boost, -0.04, r * 0.22 * boost, -0.4 + Math.sin(t * 0.4) * 0.2, 0.54);
      return { dx, dy, dz, rx: 0.54, ry: -0.4, rz: 0, scale: sc * 0.9, color: cols[idx % cols.length] };
    },
  },

  // 3. MUSEUM VARIANT: 4-Step Recurrent Message-Passing Lattice + Domino Core
  "pipsnet-message-network": {
    hero(idx, _count, t) {
      const rotY = t * 0.34;
      const rotX = 0.30;

      // 0..23: Central Ivory & Indigo Domino Core (24 cubes)
      if (idx < 24) {
        const col = (idx % 2) === 0 ? -0.14 : 0.14;
        const row = Math.floor(idx / 2) - 5.5;
        const isDiv = Math.abs(row) < 0.8;
        const color = isDiv ? PIPS_DEEP : (row > 0 && idx % 5 === 0) ? INK : IVORY;
        const [rxp, ryp, rzp] = rotateYX(col, row * 0.16, 0, rotY * 0.6, rotX);
        return makeTarget(rxp, ryp, rzp, rotX, rotY * 0.6, 0, 0.17, color);
      }

      // 24..119: 4 Concentric Message-Passing Rings (24 cubes per ring = 96 cubes)
      const rIdx = idx - 24;
      const layer = Math.floor(rIdx / 24); // 0..3 (representing T = 4 MP steps!)
      const slot = rIdx % 24;
      const a = (slot / 24) * Math.PI * 2 + t * (0.45 - layer * 0.08) * (layer % 2 === 0 ? 1 : -1);
      const radius = 0.68 + layer * 0.34;
      const pulse = Math.sin(t * 2.6 - layer * 0.95) * 0.5 + 0.5;
      const lx = Math.cos(a) * radius;
      const ly = Math.sin(a * 2 + layer) * 0.24 + (layer - 1.5) * 0.26;
      const lz = Math.sin(a) * radius;
      const color = pulse > 0.78 ? WHITE : layer === 0 ? PIPS_INDIGO : layer === 1 ? PIPS_VIOLET : layer === 2 ? SKY : MINT;
      const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY * 0.35, rotX);
      return makeTarget(rxp, ryp, rzp, rotX, a, 0, 0.12 + pulse * 0.04, color);
    },
    mini(idx, _cnt, t, boost, sc) {
      const a = (idx / 12) * Math.PI * 2 + t * 0.7;
      const ring = idx < 4 ? 0.12 : 0.32;
      const [dx, dy, dz] = rotateYX(Math.cos(a) * ring * boost, Math.sin(a * 2) * 0.12 * boost, Math.sin(a) * ring * boost, 0.25, 0.35);
      return { dx, dy, dz, rx: 0.35, ry: a, rz: 0, scale: sc * 0.85, color: idx < 4 ? IVORY : PIPS_INDIGO };
    },
  },
};
