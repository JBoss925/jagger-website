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

// Crisp Swiss-modern NFL + Lean 4 Verification palette tuned for light lavender (#f5f0ff) studio backdrop
const TURF_GREEN = "#2d8a4e";
const TURF_DARK = "#1f6839";
const YARD_WHITE = "#f8fafc";
const GOAL_GOLD = "#eab308";
const GOAL_GOLD_DEEP = "#ca8a04";
const LEATHER = "#8c4620";
const LEATHER_DARK = "#632f13";
const PROOF_EMERALD = "#15803d";
const PROOF_MINT = "#4ade80";
const NAVY = "#1e3a5f";
const CRIMSON = "#dc2626";
const SLATE_BOARD = "#24344d";
const AMBER_FLAG = "#f59e0b";

type VoxelSpec = {
  x: number;
  y: number;
  z: number;
  s: number;
  c: string;
  tag?: string;
};

// ============================================================================
// 1. CHAMPION: GOLDEN NFL GOALPOST ON GREEN YARD-LINE TURF PLINTH +
//    PROLATE FOOTBALL ARCING THROUGH THE UPRIGHTS + EMERALD LEAN PROOF SEAL
//    Exact 120 cubes: Turf Plinth (36) + Golden Goalpost (34) + Football (18) +
//    Emerald Proof Checkmark Badge (20) + Arc Trajectory Trail (12) = 120!
// ============================================================================
const GOALPOST_STATIC_90: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // 1. Green Yard-Line Turf Plinth (6x6 grid = 36 cubes at y = -1.04)
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      const isYardLine = c === 1 || c === 4;
      const isHash = (r === 2 || r === 3) && (c === 2 || c === 3);
      const col = isYardLine
        ? YARD_WHITE
        : isHash
          ? "#dcfce7"
          : (r + c) % 2 === 0
            ? TURF_GREEN
            : TURF_DARK;
      pts.push({
        x: (c - 2.5) * 0.48,
        y: -1.04,
        z: (r - 2.5) * 0.36,
        s: 0.40,
        c: col,
        tag: "turf",
      });
    }
  }

  // 2. Iconic Golden NFL Goalpost (34 cubes: gooseneck base + crossbar + two tall uprights)
  // Base pedestal & gooseneck post (6 cubes)
  pts.push({ x: 0, y: -0.78, z: -0.34, s: 0.25, c: NAVY, tag: "post-pad" });
  pts.push({ x: 0, y: -0.52, z: -0.34, s: 0.24, c: NAVY, tag: "post-pad" });
  pts.push({ x: 0, y: -0.28, z: -0.28, s: 0.23, c: GOAL_GOLD_DEEP, tag: "post" });
  pts.push({ x: 0, y: -0.04, z: -0.18, s: 0.23, c: GOAL_GOLD_DEEP, tag: "post" });
  pts.push({ x: 0, y: 0.16, z: -0.06, s: 0.23, c: GOAL_GOLD, tag: "post" });
  pts.push({ x: 0, y: 0.16, z: 0.04, s: 0.23, c: GOAL_GOLD, tag: "post" });

  // Horizontal Crossbar (10 cubes spanning x = -1.08 .. +1.08 at y = 0.16, z = 0.08)
  for (let i = 0; i < 10; i++) {
    const x = -1.08 + (i / 9) * 2.16;
    pts.push({
      x,
      y: 0.16,
      z: 0.08,
      s: 0.23,
      c: i === 0 || i === 9 ? GOAL_GOLD_DEEP : GOAL_GOLD,
      tag: "crossbar",
    });
  }

  // Left & Right Tall Golden Uprights (9 cubes each = 18 cubes rising y = 0.40 .. 2.08)
  for (let i = 0; i < 9; i++) {
    const y = 0.40 + i * 0.21;
    const isTop = i === 8;
    pts.push({
      x: -1.08,
      y,
      z: 0.08,
      s: isTop ? 0.20 : 0.22,
      c: isTop ? CRIMSON : GOAL_GOLD,
      tag: "upright",
    });
    pts.push({
      x: 1.08,
      y,
      z: 0.08,
      s: isTop ? 0.20 : 0.22,
      c: isTop ? CRIMSON : GOAL_GOLD,
      tag: "upright",
    });
  }

  // 3. Emerald Lean 4 Formal-Proof Checkmark Badge floating at upper-right (20 cubes)
  // Outer navy/emerald shield frame (12 cubes) + bright mint checkmark inlay (8 cubes)
  const badgeCx = 1.56;
  const badgeCy = 0.86;
  const badgeCz = 0.22;
  const shieldRing: Array<[number, number]> = [
    [-0.36, 0.36], [-0.12, 0.36], [0.12, 0.36], [0.36, 0.36],
    [-0.36, 0.12], [0.36, 0.12],
    [-0.36, -0.12], [0.36, -0.12],
    [-0.24, -0.34], [0.24, -0.34],
    [0.0, -0.50], [0.0, 0.46],
  ];
  for (const [bx, by] of shieldRing) {
    pts.push({
      x: badgeCx + bx,
      y: badgeCy + by,
      z: badgeCz - 0.06,
      s: 0.20,
      c: PROOF_EMERALD,
      tag: "badge",
    });
  }
  const checkPts: Array<[number, number]> = [
    [-0.20, 0.02], [-0.10, -0.10], [0.0, -0.20],
    [0.10, -0.08], [0.20, 0.04], [0.30, 0.16],
    [0.0, -0.02], [0.10, 0.08],
  ];
  for (const [kx, ky] of checkPts) {
    pts.push({
      x: badgeCx + kx,
      y: badgeCy + ky,
      z: badgeCz + 0.10,
      s: 0.16,
      c: YARD_WHITE,
      tag: "badge-check",
    });
  }

  return pts; // 36 + 34 + 20 = 90 exact!
})();

// Prolate leather football local cluster (18 cubes: body + white laces + end tips)
const FOOTBALL_LOCAL_18: VoxelSpec[] = [
  // Center body ring (8 cubes)
  { x: 0, y: 0.13, z: 0.13, s: 0.18, c: LEATHER },
  { x: 0, y: 0.13, z: -0.13, s: 0.18, c: LEATHER },
  { x: 0, y: -0.13, z: 0.13, s: 0.18, c: LEATHER_DARK },
  { x: 0, y: -0.13, z: -0.13, s: 0.18, c: LEATHER_DARK },
  { x: -0.16, y: 0.08, z: 0, s: 0.17, c: LEATHER },
  { x: 0.16, y: 0.08, z: 0, s: 0.17, c: LEATHER },
  { x: -0.16, y: -0.08, z: 0, s: 0.17, c: LEATHER_DARK },
  { x: 0.16, y: -0.08, z: 0, s: 0.17, c: LEATHER_DARK },
  // Tapered shoulders (4 cubes)
  { x: -0.30, y: 0, z: 0.06, s: 0.14, c: LEATHER },
  { x: -0.30, y: 0, z: -0.06, s: 0.14, c: LEATHER_DARK },
  { x: 0.30, y: 0, z: 0.06, s: 0.14, c: LEATHER },
  { x: 0.30, y: 0, z: -0.06, s: 0.14, c: LEATHER_DARK },
  // Pointed nose tips (2 cubes)
  { x: -0.42, y: 0, z: 0, s: 0.11, c: LEATHER_DARK },
  { x: 0.42, y: 0, z: 0, s: 0.11, c: LEATHER_DARK },
  // Crisp white laces on top face (4 cubes)
  { x: -0.12, y: 0.21, z: 0.02, s: 0.09, c: YARD_WHITE },
  { x: -0.04, y: 0.22, z: 0.02, s: 0.09, c: YARD_WHITE },
  { x: 0.04, y: 0.22, z: 0.02, s: 0.09, c: YARD_WHITE },
  { x: 0.12, y: 0.21, z: 0.02, s: 0.09, c: YARD_WHITE },
];

// ============================================================================
// 2. MUSEUM VARIANT A: X'S & O'S PLAYBOOK CHALKBOARD + REF A VS. REF B FLAGS
//    Exact 120 cubes
// ============================================================================
const PLAYBOOK_BOARD_108: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  // 9x6 tactical field chalkboard slab (54 cubes)
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 9; c++) {
      const isBorder = r === 0 || r === 5 || c === 0 || c === 8;
      const isLOS = c === 4 && !isBorder;
      pts.push({
        x: (c - 4) * 0.34,
        y: (2.5 - r) * 0.34,
        z: 0,
        s: 0.30,
        c: isBorder ? NAVY : isLOS ? GOAL_GOLD : SLATE_BOARD,
        tag: "board",
      });
    }
  }
  // Offense 'O' cluster on left (12 cubes) + Defense 'X' cluster on right (12 cubes)
  const oMarks: Array<[number, number]> = [
    [-0.78, 0.38], [-0.78, 0.0], [-0.78, -0.38],
    [-0.44, 0.18], [-0.44, -0.18], [-1.05, 0.0],
  ];
  for (const [ox, oy] of oMarks) {
    pts.push({ x: ox, y: oy, z: 0.22, s: 0.18, c: YARD_WHITE, tag: "off" });
    pts.push({ x: ox, y: oy, z: 0.34, s: 0.11, c: PROOF_MINT, tag: "off" });
  }
  const xMarks: Array<[number, number]> = [
    [0.54, 0.42], [0.54, -0.42], [0.88, 0.16],
    [0.88, -0.16], [1.14, 0.38], [1.14, -0.38],
  ];
  for (const [xx, xy] of xMarks) {
    pts.push({ x: xx, y: xy, z: 0.22, s: 0.18, c: CRIMSON, tag: "def" });
    pts.push({ x: xx, y: xy, z: 0.34, s: 0.11, c: YARD_WHITE, tag: "def" });
  }
  // Ref A (Crimson) & Ref B (Navy) split markers + yellow penalty flag at bottom (30 cubes)
  for (let i = 0; i < 10; i++) {
    pts.push({ x: -1.10 + i * 0.10, y: -1.22, z: 0.16, s: 0.16, c: CRIMSON, tag: "refA" });
    pts.push({ x: 0.20 + i * 0.10, y: -1.22, z: 0.16, s: 0.16, c: NAVY, tag: "refB" });
  }
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    pts.push({
      x: Math.cos(a) * 0.24,
      y: -1.22 + Math.sin(a) * 0.14,
      z: 0.22,
      s: 0.13,
      c: AMBER_FLAG,
      tag: "flag",
    });
  }
  return pts; // 54 + 12 + 12 + 30 = 108 exact!
})();

// ============================================================================
// 3. MUSEUM VARIANT B: STADIUM SCOREBOARD PROVING "6 - 1" LEGAL SCORE
//    Exact 120 cubes
// ============================================================================
const SCOREBOARD_6_1_120: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
  // Dark navy scoreboard frame (11x7 outer perimeter = 32 cubes) + back panel fill (24 cubes)
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 11; c++) {
      const isEdge = r === 0 || r === 6 || c === 0 || c === 10;
      if (isEdge) {
        pts.push({
          x: (c - 5) * 0.28,
          y: (3 - r) * 0.28 + 0.26,
          z: 0.04,
          s: 0.25,
          c: r === 0 ? GOAL_GOLD : NAVY,
          tag: "frame",
        });
      }
    }
  }
  // Digit "6" (left side, 14 cubes) + dash (2 cubes) + Digit "1" (right side, 7 cubes) = 23 cubes
  const digit6 = [
    "111",
    "100",
    "111",
    "101",
    "111",
  ];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 3; c++) {
      if (digit6[r][c] === "1") {
        pts.push({
          x: -0.84 + c * 0.24,
          y: 0.78 - r * 0.24,
          z: 0.26,
          s: 0.21,
          c: PROOF_MINT,
          tag: "digit6",
        });
      }
    }
  }
  pts.push({ x: -0.06, y: 0.30, z: 0.26, s: 0.18, c: YARD_WHITE, tag: "dash" });
  pts.push({ x: 0.12, y: 0.30, z: 0.26, s: 0.18, c: YARD_WHITE, tag: "dash" });

  const digit1: Array<[number, number]> = [
    [0.54, 0.78], [0.74, 0.78], [0.74, 0.54], [0.74, 0.30], [0.74, 0.06],
    [0.54, -0.18], [0.74, -0.18], [0.94, -0.18],
  ];
  for (const [dx, dy] of digit1) {
    pts.push({ x: dx, y: dy, z: 0.26, s: 0.21, c: GOAL_GOLD, tag: "digit1" });
  }

  // Green turf base underneath + two support pylons (65 remaining -> exact 120!)
  // Wait: count so far = 32 + 12 (digit6) + 2 + 8 = 54. Add 66 cubes: 12 support pylons + 54 turf/backing!
  for (let i = 0; i < 6; i++) {
    pts.push({ x: -0.96, y: -0.68 - i * 0.14, z: 0, s: 0.19, c: SLATE_BOARD, tag: "pylon" });
    pts.push({ x: 0.96, y: -0.68 - i * 0.14, z: 0, s: 0.19, c: SLATE_BOARD, tag: "pylon" });
  }
  // Backplate (3x9 = 27 cubes) + Green turf base (3x9 = 27 cubes) -> 54 + 12 + 54 = 120 exact!
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 9; c++) {
      pts.push({
        x: (c - 4) * 0.28,
        y: (1 - r) * 0.36 + 0.26,
        z: -0.06,
        s: 0.26,
        c: SLATE_BOARD,
        tag: "back",
      });
      pts.push({
        x: (c - 4) * 0.34,
        y: -1.46,
        z: (r - 1) * 0.34,
        s: 0.30,
        c: c === 2 || c === 6 ? YARD_WHITE : TURF_GREEN,
        tag: "turf",
      });
    }
  }
  return pts; // 120 exact!
})();

export const VARIANTS_NFL_RULEBOOK: Record<string, VariantEvaluator> = {
  // 1. CHAMPION: Golden NFL Goalpost on Turf Plinth + Arcing Prolate Football + Emerald Proof Seal
  "nfl-goalpost-proof": {
    hero(idx, _count, t) {
      const rotY = -0.22 + Math.sin(t * 0.34) * 0.28;
      const rotX = 0.20;

      if (idx < GOALPOST_STATIC_90.length) {
        const p = GOALPOST_STATIC_90[idx];
        let ly = p.y;
        if (p.tag === "badge" || p.tag === "badge-check") {
          ly += Math.sin(t * 2.2) * 0.08;
        }
        const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.55, rotY, 0, p.s, p.c);
      }

      // 90..107: Prolate leather football gliding smoothly back-and-forth through the golden uprights
      if (idx < GOALPOST_STATIC_90.length + FOOTBALL_LOCAL_18.length) {
        const f = FOOTBALL_LOCAL_18[idx - GOALPOST_STATIC_90.length];
        const phase = Math.sin(t * 1.45); // smooth -1..1 oscillation, zero flyback!
        const cx = phase * 0.22;
        const cy = 1.08 + Math.cos(phase * Math.PI * 0.5) * 0.22;
        const cz = 0.24 - phase * 0.58;
        const spiral = t * 2.8;
        const sy = f.y * Math.cos(spiral) - f.z * Math.sin(spiral);
        const sz = f.y * Math.sin(spiral) + f.z * Math.cos(spiral);
        const [rxp, ryp, rzp] = rotateYX(cx + f.x, cy + sy, cz + sz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.4, rotY, 0.22, f.s, f.c);
      }

      // 108..119: 12-cube luminous kick-arc trail curving cleanly from turf through the uprights
      const k = idx - (GOALPOST_STATIC_90.length + FOOTBALL_LOCAL_18.length);
      const u = k / 11;
      const ax = (u - 0.5) * 0.42;
      const ay = -0.72 + Math.sin(u * Math.PI * 0.85) * 2.02;
      const az = 1.05 - u * 1.65;
      const wave = Math.sin(t * 3.2 - u * Math.PI * 2.0) * 0.5 + 0.5;
      const col = wave > 0.72 ? YARD_WHITE : u > 0.55 ? PROOF_MINT : GOAL_GOLD;
      const [rxp, ryp, rzp] = rotateYX(ax, ay, az, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, 0.095 + wave * 0.03, col);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.22 + Math.sin(t * 0.48) * 0.30;
      // Unmistakable mini Golden Y-Goalpost + Green Turf Base + Floating Leather Football + Emerald Proof Gem (12 cubes)
      const pts: Array<[number, number, number, string, number]> = [
        // Green turf + yard line base (3 cubes)
        [-0.24, -0.28, 0.0, TURF_GREEN, 0.96],
        [0.0, -0.28, 0.0, YARD_WHITE, 0.96],
        [0.24, -0.28, 0.0, TURF_GREEN, 0.96],
        // Goalpost stem + crossbar (4 cubes)
        [0.0, -0.10, -0.02, GOAL_GOLD_DEEP, 0.88],
        [-0.22, 0.04, 0.0, GOAL_GOLD, 0.88],
        [0.0, 0.04, 0.0, GOAL_GOLD, 0.88],
        [0.22, 0.04, 0.0, GOAL_GOLD, 0.88],
        // Two tall golden uprights (4 cubes)
        [-0.22, 0.22, 0.0, GOAL_GOLD, 0.86],
        [-0.22, 0.38, 0.0, GOAL_GOLD, 0.84],
        [0.22, 0.22, 0.0, GOAL_GOLD, 0.86],
        [0.22, 0.38, 0.0, GOAL_GOLD, 0.84],
        // Leather football hovering cleanly through the uprights (1 cube)
        [0.0, 0.28 + Math.sin(t * 2.2) * 0.05, 0.10, LEATHER, 0.92],
      ];
      const p = pts[idx % pts.length];
      const [dx, dy, dz] = rotateYX(p[0] * boost, p[1] * boost, p[2] * boost, rotY, 0.20);
      return { dx, dy, dz, rx: 0.20, ry: rotY, rz: 0, scale: sc * p[4], color: p[3] };
    },
  },

  // 2. MUSEUM VARIANT A: X's & O's Playbook Chalkboard + Ref A vs. Ref B Split
  "nfl-playbook-chalkboard": {
    hero(idx, _count, t) {
      const rotY = -0.16 + Math.sin(t * 0.32) * 0.24;
      const rotX = 0.16;
      if (idx < PLAYBOOK_BOARD_108.length) {
        const p = PLAYBOOK_BOARD_108[idx];
        const [rxp, ryp, rzp] = rotateYX(p.x, p.y, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
      }
      // 108..119: Animated dashed passing route curving across the LOS
      const k = idx - PLAYBOOK_BOARD_108.length;
      const u = k / 11;
      const wave = Math.sin(t * 3.0 - u * Math.PI * 2) * 0.5 + 0.5;
      const ax = -0.95 + u * 2.05;
      const ay = 0.12 + Math.sin(u * Math.PI) * 0.52;
      const [rxp, ryp, rzp] = rotateYX(ax, ay, 0.38, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, 0.105 + wave * 0.03, wave > 0.72 ? YARD_WHITE : GOAL_GOLD);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.18 + Math.sin(t * 0.45) * 0.26;
      const col = (idx % 3) - 1;
      const row = Math.floor(idx / 3) - 1.5;
      const c = idx === 4 ? GOAL_GOLD : idx < 6 ? SLATE_BOARD : idx % 2 === 0 ? CRIMSON : NAVY;
      const [dx, dy, dz] = rotateYX(col * 0.22 * boost, row * 0.18 * boost, 0, rotY, 0.20);
      return { dx, dy, dz, rx: 0.20, ry: rotY, rz: 0, scale: sc * 0.9, color: c };
    },
  },

  // 3. MUSEUM VARIANT B: Broadcast Scoreboard Proving 6-1 Reachability
  "nfl-scoreboard-6-1": {
    hero(idx, _count, t) {
      const rotY = -0.14 + Math.sin(t * 0.30) * 0.24;
      const rotX = 0.14;
      const p = SCOREBOARD_6_1_120[idx % SCOREBOARD_6_1_120.length];
      const pulse = p.tag === "digit6" || p.tag === "digit1" ? Math.sin(t * 2.6) * 0.03 : 0;
      const [rxp, ryp, rzp] = rotateYX(p.x, p.y, p.z + pulse, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.16 + Math.sin(t * 0.45) * 0.24;
      const col = (idx % 4) - 1.5;
      const row = Math.floor(idx / 4) - 1;
      const c = row === -1 ? TURF_GREEN : col < 0 ? PROOF_MINT : GOAL_GOLD;
      const [dx, dy, dz] = rotateYX(col * 0.19 * boost, row * 0.22 * boost, 0, rotY, 0.18);
      return { dx, dy, dz, rx: 0.18, ry: rotY, rz: 0, scale: sc * 0.88, color: c };
    },
  },
};
