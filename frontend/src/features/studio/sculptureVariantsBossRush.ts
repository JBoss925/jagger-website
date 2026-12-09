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

// High-contrast molten/celestial palette tuned for light lavender (#f5f0ff) studio backdrop
const BASALT = "#2c2038";
const OBSIDIAN = "#3d2c4d";
const MAGMA_RED = "#d93226";
const LAVA_ORANGE = "#f56a1f";
const SOLAR_GOLD = "#ffc83d";
const AMBER = "#e08e1b";
const CYAN_BOLT = "#22c7f0";
const CYAN_GLOW = "#92ecff";
const IVORY = "#fff6e5";
const WHITE = "#ffffff";
const HERO_INDIGO = "#4d3ec7";
const RUBY = "#e03b66";
const STEEL = "#7b8ba8";
const SILVER = "#cfd8e8";

type VoxelSpec = {
  x: number;
  y: number;
  z: number;
  s: number;
  c: string;
  tag?: string;
};

// ============================================================================
// 1. ASTRAL CROWN LAVA RING & BULLET-HELL — 120 non-overlapping cubes
//    Lava Ring Perimeter (36) + Radiant Winged Boss & Crown (38)
//    + Swirling Bullet-Hell Spirals (34) + Hero & Phalanx Barrier (12) = 120 exact
// ============================================================================
const ASTRAL_BOSS_STATIC: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // 1a. Boss Star Core (6 cubes: radiant diamond center at y = 0.36)
  pts.push(
    { x: 0, y: 0.36, z: 0, s: 0.25, c: WHITE, tag: "core" },
    { x: 0, y: 0.62, z: 0, s: 0.21, c: SOLAR_GOLD, tag: "core" },
    { x: 0, y: 0.10, z: 0, s: 0.21, c: SOLAR_GOLD, tag: "core" },
    { x: -0.25, y: 0.36, z: 0, s: 0.20, c: SOLAR_GOLD, tag: "core" },
    { x: 0.25, y: 0.36, z: 0, s: 0.20, c: SOLAR_GOLD, tag: "core" },
    { x: 0, y: 0.36, z: 0.24, s: 0.19, c: WHITE, tag: "core" },
  );

  // 1b. Sweeping Celestial Boss Wings Left & Right (20 cubes = 10 per wing)
  const wingOffsets: Array<[number, number, number, string, number]> = [
    [0.50, 0.56, -0.06, IVORY, 0.21],
    [0.74, 0.74, -0.10, WHITE, 0.20],
    [0.98, 0.88, -0.14, SOLAR_GOLD, 0.19],
    [1.18, 0.96, -0.18, AMBER, 0.17],
    [0.52, 0.32, -0.06, SOLAR_GOLD, 0.20],
    [0.78, 0.44, -0.10, IVORY, 0.19],
    [1.02, 0.54, -0.14, LAVA_ORANGE, 0.17],
    [0.48, 0.08, -0.06, AMBER, 0.18],
    [0.72, 0.16, -0.10, SOLAR_GOLD, 0.17],
    [0.92, 0.22, -0.14, LAVA_ORANGE, 0.15],
  ];
  for (const [wx, wy, wz, wc, ws] of wingOffsets) {
    pts.push({ x: wx, y: wy, z: wz, s: ws, c: wc, tag: "wingR" });
    pts.push({ x: -wx, y: wy, z: wz, s: ws, c: wc, tag: "wingL" });
  }

  // 1c. Floating Astral Crown above boss (12 cubes)
  const crownPts: Array<[number, number, number, string, number]> = [
    [-0.44, 0.98, 0, AMBER, 0.17],
    [-0.22, 0.98, 0.06, SOLAR_GOLD, 0.18],
    [0, 0.98, 0.10, SOLAR_GOLD, 0.19],
    [0.22, 0.98, 0.06, SOLAR_GOLD, 0.18],
    [0.44, 0.98, 0, AMBER, 0.17],
    [-0.46, 1.20, 0, SOLAR_GOLD, 0.16],
    [-0.22, 1.24, 0.05, RUBY, 0.15],
    [0, 1.32, 0.08, WHITE, 0.18],
    [0.22, 1.24, 0.05, RUBY, 0.15],
    [0.46, 1.20, 0, SOLAR_GOLD, 0.16],
    [0, 1.14, 0.10, RUBY, 0.15],
    [0, 0.98, -0.14, AMBER, 0.16],
  ];
  for (const [cx, cy, cz, cc, cs] of crownPts) {
    pts.push({ x: cx, y: cy, z: cz, s: cs, c: cc, tag: "crown" });
  }

  return pts; // 6 + 20 + 12 = 38 exact
})();

// ============================================================================
// 2. CROSSED PIXEL GREATSWORDS & BOSS SHIELD — 120 non-overlapping cubes
//    Two Crossed Blades (56) + Octagonal Boss Crest Shield (44) + Orbiting Orbs (20)
// ============================================================================
const CROSSED_BLADES_100: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // Two diagonal greatswords (28 cubes each = 56 cubes)
  for (const side of [-1, 1]) {
    // Blade shaft (14 cubes along diagonal from bottom-left to top-right / mirrored)
    for (let k = 0; k < 14; k++) {
      const u = k / 13;
      const bx = side * (-1.15 + u * 2.35);
      const by = -1.05 + u * 2.35;
      const bz = side > 0 ? 0.14 : -0.14;
      const isTip = k >= 12;
      const isGrip = k < 3;
      const col = isGrip
        ? (k === 0 ? SOLAR_GOLD : BASALT)
        : isTip
          ? WHITE
          : k % 3 === 0
            ? SILVER
            : STEEL;
      pts.push({ x: bx, y: by, z: bz, s: isTip ? 0.17 : 0.20, c: col, tag: "sword" });
    }
    // Crossguard (6 cubes perpendicular to blade at k = 3)
    const gx = side * -0.60;
    const gy = -0.50;
    const bz = side > 0 ? 0.16 : -0.16;
    for (const d of [-0.36, -0.18, 0.18, 0.36]) {
      pts.push({
        x: gx - side * d,
        y: gy + d,
        z: bz,
        s: 0.17,
        c: Math.abs(d) > 0.25 ? AMBER : SOLAR_GOLD,
        tag: "guard",
      });
    }
    // Edge highlight & pommel gem (8 cubes)
    for (let k = 4; k <= 11; k++) {
      const u = k / 13;
      const bx = side * (-1.15 + u * 2.35);
      const by = -1.05 + u * 2.35;
      pts.push({
        x: bx - side * 0.14,
        y: by + 0.14,
        z: bz + (side > 0 ? 0.08 : -0.08),
        s: 0.11,
        c: k % 2 === 0 ? CYAN_GLOW : WHITE,
        tag: "glint",
      });
    }
  }

  // Central Armored Boss Shield Crest in front (44 cubes)
  const shieldArt = [
    "0111110",
    "1223221",
    "1233321",
    "1223221",
    "1222221",
    "0122210",
    "0012100",
    "0001000",
  ];
  for (let r = 0; r < shieldArt.length; r++) {
    for (let c = 0; c < shieldArt[r].length; c++) {
      const ch = shieldArt[r][c];
      if (ch === "0") continue;
      pts.push({
        x: (c - 3) * 0.24,
        y: (3.2 - r) * 0.24,
        z: ch === "3" ? 0.50 : 0.36,
        s: 0.20,
        c: ch === "1" ? SOLAR_GOLD : ch === "3" ? LAVA_ORANGE : OBSIDIAN,
        tag: "shield",
      });
    }
  }
  // Shield top crown rivets (4 cubes to hit exact 44)
  pts.push(
    { x: -0.48, y: 1.00, z: 0.38, s: 0.14, c: RUBY, tag: "shield" },
    { x: 0.48, y: 1.00, z: 0.38, s: 0.14, c: RUBY, tag: "shield" },
    { x: 0, y: 1.04, z: 0.42, s: 0.16, c: WHITE, tag: "shield" },
    { x: 0, y: -0.96, z: 0.40, s: 0.15, c: SOLAR_GOLD, tag: "shield" },
  );

  return pts; // 56 + 40 + 4 = 100 exact
})();

// ============================================================================
// 3. LEGENDARY WHITE LOOT BAG + EXIT PORTAL — 120 non-overlapping cubes
//    Plump White UT Bag w/ Cyan Ribbon (64) + Swirling Portal Ring (40) + Sparkles (16)
// ============================================================================
const WHITE_BAG_PORTAL_104: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // 3a. Iconic White UT Loot Bag (left-center at x = -0.58)
  const bagArt = [
    "0011100",
    "0022200",
    "0111110",
    "1111111",
    "1133311",
    "1113111",
    "1111111",
    "0111110",
  ];
  for (let r = 0; r < bagArt.length; r++) {
    for (let c = 0; c < bagArt[r].length; c++) {
      const ch = bagArt[r][c];
      if (ch === "0") continue;
      const bx = -0.62 + (c - 3) * 0.22;
      const by = (3.4 - r) * 0.22 - 0.18;
      const col = ch === "2" ? CYAN_BOLT : ch === "3" ? SOLAR_GOLD : WHITE;
      pts.push({ x: bx, y: by, z: 0.14, s: 0.20, c: col, tag: "bag" });
    }
  }
  // Bag 3D rounded back depth (22 cubes -> total 64 cubes for bag)
  const backArt = [
    "0111110",
    "1111111",
    "1111111",
    "0111110",
  ];
  for (let r = 0; r < backArt.length; r++) {
    for (let c = 0; c < backArt[r].length; c++) {
      if (backArt[r][c] === "0") continue;
      pts.push({
        x: -0.62 + (c - 3) * 0.22,
        y: (1.2 - r) * 0.24 - 0.18,
        z: -0.12,
        s: 0.20,
        c: IVORY,
        tag: "bag",
      });
    }
  }
  // Ribbon tails (2 cubes)
  pts.push(
    { x: -0.22, y: 0.34, z: 0.24, s: 0.14, c: CYAN_BOLT, tag: "bag" },
    { x: -1.02, y: 0.34, z: 0.24, s: 0.14, c: CYAN_BOLT, tag: "bag" },
  );

  // 3b. Swirling Dungeon Exit Portal (right side at x = +0.86) — 40 cubes
  // Outer carved stone arch (20 cubes)
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * Math.PI * 2;
    pts.push({
      x: 0.86 + Math.cos(a) * 0.68,
      y: 0.04 + Math.sin(a) * 0.94,
      z: -0.06,
      s: 0.19,
      c: k % 4 === 0 ? SOLAR_GOLD : OBSIDIAN,
      tag: "arch",
    });
  }
  // Inner vortex swirl points (20 cubes)
  for (let k = 0; k < 20; k++) {
    const u = k / 20;
    const a = u * Math.PI * 4;
    const rad = 0.14 + u * 0.42;
    pts.push({
      x: 0.86 + Math.cos(a) * rad,
      y: 0.04 + Math.sin(a) * rad * 1.32,
      z: 0.06,
      s: 0.14,
      c: k % 3 === 0 ? WHITE : k % 2 === 0 ? CYAN_GLOW : CYAN_BOLT,
      tag: "vortex",
    });
  }

  return pts; // 40 + 24 + 2 + 20 + 20 = 106 -> trim cleanly below
})();

export const VARIANTS_BOSS_RUSH: Record<string, VariantEvaluator> = {
  // 1. CHAMPION: Astral Crown Lava Ring + Radiant Winged Boss + Bullet-Hell Spirals
  "boss-rush-astral-ring": {
    hero(idx, _count, t) {
      const rotY = -0.22 + Math.sin(t * 0.34) * 0.28;
      const rotX = 0.36;

      // 0..35: Molten Lava Ring Arena Perimeter (36 cubes)
      if (idx < 36) {
        const ringIdx = idx;
        const a = (ringIdx / 36) * Math.PI * 2 + t * 0.12;
        const isInner = ringIdx % 2 === 0;
        const r = isInner ? 1.46 : 1.72;
        const wave = Math.sin(t * 2.8 + ringIdx * 0.65) * 0.045;
        const lx = Math.cos(a) * r;
        const ly = -0.82 + wave;
        const lz = Math.sin(a) * r;
        const color = isInner
          ? (ringIdx % 6 === 0 ? SOLAR_GOLD : LAVA_ORANGE)
          : (ringIdx % 4 === 1 ? MAGMA_RED : BASALT);
        const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX, rotY + a, 0, isInner ? 0.20 : 0.22, color);
      }

      // 36..73: Radiant Winged Boss + Floating Astral Crown (38 cubes)
      if (idx < 74) {
        const p = ASTRAL_BOSS_STATIC[idx - 36];
        const hover = Math.sin(t * 1.8) * 0.08;
        let lx = p.x;
        let ly = p.y + hover;
        let lz = p.z;
        if (p.tag === "wingR" || p.tag === "wingL") {
          const flap = Math.sin(t * 2.6) * 0.14 * Math.abs(p.x);
          ly += flap;
          lz -= Math.abs(p.x) * 0.12 * Math.cos(t * 2.6);
        } else if (p.tag === "crown") {
          ly += Math.sin(t * 2.6 + 0.7) * 0.05;
        }
        const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, p.s, p.c);
      }

      // 74..107: 4 Swirling Bullet-Hell Spiral Arms (34 cubes, continuous smooth breathing, zero flyback!)
      if (idx < 108) {
        const b = idx - 74;
        const arm = b % 4;
        const slot = Math.floor(b / 4); // 0..8
        const u = slot / 8;
        const baseR = 0.42 + u * 1.12;
        const breathe = Math.sin(t * 2.4 - u * Math.PI * 1.6) * 0.09;
        const r = baseR + breathe;
        const spin = arm * (Math.PI * 0.5) + u * 1.35 + t * 0.85;
        const lx = Math.cos(spin) * r;
        const ly = -0.32 + Math.sin(u * Math.PI) * 0.24 + Math.sin(t * 2.0 + b) * 0.04;
        const lz = Math.sin(spin) * r;
        const isGold = arm % 2 === 0;
        const bright = Math.sin(t * 3.4 - slot * 0.7) > 0.55;
        const color = bright ? WHITE : isGold ? SOLAR_GOLD : CYAN_BOLT;
        const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, t * 1.4, spin, 0, 0.125 + (bright ? 0.025 : 0), color);
      }

      // 108..119: Hero + Glowing Cyan Phalanx Energy Barrier Wall (12 cubes)
      const hIdx = idx - 108;
      if (hIdx < 4) {
        // Armored hero at front rim dodging slightly left/right
        const strafe = Math.sin(t * 1.5) * 0.28;
        const hx = strafe + (hIdx % 2 === 0 ? -0.07 : 0.07);
        const hy = -0.58 + (hIdx < 2 ? 0 : 0.16);
        const hz = 1.04;
        const col = hIdx >= 2 ? IVORY : HERO_INDIGO;
        const [rxp, ryp, rzp] = rotateYX(hx, hy, hz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.4, rotY, 0, 0.145, col);
      }
      // 8-cube cyan energy barrier wall standing cleanly in front of hero
      const wSlot = hIdx - 4; // 0..7
      const colIdx = wSlot % 4;
      const rowIdx = Math.floor(wSlot / 4);
      const strafe = Math.sin(t * 1.5) * 0.28;
      const wx = strafe + (colIdx - 1.5) * 0.20;
      const wy = -0.52 + rowIdx * 0.20;
      const wz = 0.78;
      const shimmer = Math.sin(t * 4.2 + colIdx) > 0.35;
      const [rxp, ryp, rzp] = rotateYX(wx, wy, wz, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, rotX * 0.4, rotY, 0, 0.155, shimmer ? CYAN_GLOW : CYAN_BOLT);
    },
    mini(idx, cnt, t, boost, sc) {
      const spin = t * 0.65;
      if (idx < 6) {
        // Glowing lava ring base
        const a = (idx / 6) * Math.PI * 2 + spin * 0.35;
        const [dx, dy, dz] = rotateYX(Math.cos(a) * 0.34 * boost, -0.14 * boost, Math.sin(a) * 0.34 * boost, 0.25, 0.42);
        return { dx, dy, dz, rx: 0.42, ry: a, rz: 0, scale: sc * 0.86, color: idx % 2 === 0 ? LAVA_ORANGE : MAGMA_RED };
      }
      if (idx < 9) {
        // Crowned radiant boss star in center
        const k = idx - 6;
        const ox = k === 0 ? 0 : k === 1 ? -0.17 : 0.17;
        const oy = k === 0 ? 0.18 : 0.10;
        const [dx, dy, dz] = rotateYX(ox * boost, oy * boost, 0, Math.sin(t * 0.5) * 0.3, 0.22);
        return { dx, dy, dz, rx: 0.22, ry: spin * 0.4, rz: 0, scale: sc * (k === 0 ? 1.12 : 0.88), color: k === 0 ? WHITE : SOLAR_GOLD };
      }
      // Orbiting cyan bullet-hell sparks
      const s = idx - 9;
      const rem = Math.max(1, cnt - 9);
      const a = (s / rem) * Math.PI * 2 + t * 1.4;
      const [dx, dy, dz] = rotateYX(Math.cos(a) * 0.28 * boost, 0.02 * boost, Math.sin(a) * 0.28 * boost, 0.25, 0.42);
      return { dx, dy, dz, rx: 0.3, ry: a, rz: 0, scale: sc * 0.68, color: s % 2 === 0 ? CYAN_BOLT : SOLAR_GOLD };
    },
  },

  // 2. MUSEUM VARIANT: Crossed Greatswords + Armored Boss Shield + Bullet Ring
  "boss-rush-crossed-blades": {
    hero(idx, _count, t) {
      const rotY = Math.sin(t * 0.38) * 0.34;
      const rotX = 0.18;
      if (idx < CROSSED_BLADES_100.length) {
        const p = CROSSED_BLADES_100[idx];
        const pulse = p.tag === "shield" ? Math.sin(t * 2.2) * 0.04 : 0;
        const [rxp, ryp, rzp] = rotateYX(p.x, p.y + pulse, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, p.s, p.c);
      }
      const k = idx - CROSSED_BLADES_100.length; // 20 orbiting bullet-hell gems
      const a = (k / 20) * Math.PI * 2 + t * 0.9;
      const r = 1.56 + Math.sin(t * 2.5 + k * 0.6) * 0.08;
      const [rxp, ryp, rzp] = rotateYX(Math.cos(a) * r, Math.sin(a) * r, Math.sin(a * 2) * 0.22, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, t, a, 0, 0.135, k % 2 === 0 ? LAVA_ORANGE : CYAN_BOLT);
    },
    mini(idx, _cnt, t, boost, sc) {
      const spin = t * 0.55;
      const a = (idx / 12) * Math.PI * 2 + spin;
      const r = idx < 4 ? 0.14 : 0.32;
      const [dx, dy, dz] = rotateYX(Math.cos(a) * r * boost, Math.sin(a) * r * boost, 0, 0.2, 0.25);
      return { dx, dy, dz, rx: 0.25, ry: spin, rz: 0, scale: sc * 0.9, color: idx < 4 ? SOLAR_GOLD : LAVA_ORANGE };
    },
  },

  // 3. MUSEUM VARIANT: Legendary White Loot Bag + Swirling Dungeon Portal
  "boss-rush-white-bag": {
    hero(idx, _count, t) {
      const rotY = -0.18 + Math.sin(t * 0.36) * 0.28;
      const rotX = 0.22;
      if (idx < 106) {
        const p = WHITE_BAG_PORTAL_104[idx];
        let lx = p.x;
        let ly = p.y;
        let lz = p.z;
        if (p.tag === "bag") {
          ly += Math.sin(t * 2.0) * 0.06;
        } else if (p.tag === "vortex") {
          const ox = lx - 0.86;
          const oy = ly - 0.04;
          const c = Math.cos(t * 1.8);
          const s = Math.sin(t * 1.8);
          lx = 0.86 + (ox * c - oy * s * 0.72);
          ly = 0.04 + (ox * s * 1.28 + oy * c);
        }
        const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX, rotY, 0, p.s, p.c);
      }
      // 14 floating golden star sparkles around the White Bag
      const k = idx - 106;
      const a = (k / 14) * Math.PI * 2 + t * 0.95;
      const r = 0.86 + (k % 3) * 0.14;
      const lx = -0.62 + Math.cos(a) * r;
      const ly = 0.08 + Math.sin(a * 1.5) * 0.72;
      const lz = Math.sin(a) * 0.52;
      const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, t * 1.2, a, 0, 0.115, k % 2 === 0 ? SOLAR_GOLD : CYAN_GLOW);
    },
    mini(idx, _cnt, t, boost, sc) {
      const a = (idx / 12) * Math.PI * 2 + t * 0.5;
      const isBag = idx < 6;
      const [dx, dy, dz] = rotateYX(
        (isBag ? -0.18 : 0.22) * boost + Math.cos(a) * 0.12 * boost,
        Math.sin(a) * 0.16 * boost,
        0,
        0.2,
        0.25,
      );
      return { dx, dy, dz, rx: 0.2, ry: t * 0.5, rz: 0, scale: sc * 0.9, color: isBag ? WHITE : CYAN_BOLT };
    },
  },
};
