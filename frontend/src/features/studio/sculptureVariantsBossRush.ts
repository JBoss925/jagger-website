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

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// High-contrast game-art palette tuned for light lavender (#f5f0ff) studio backdrop
const BOSS_DARK = "#2d1736";
const BOSS_ARMOR = "#5a1d3e";
const BOSS_CRIMSON = "#b8203c";
const BOSS_BRIGHT = "#e6324c";
const HORN_IVORY = "#fff3d6";
const CROWN_GOLD = "#ffca3a";
const EYE_GLOW = "#ffe95c";
const LAVA_ORANGE = "#ff6d1f";
const FLOOR_DARK = "#2a243d";
const FLOOR_MID = "#3c3457";
const HP_FRAME = "#1f1930";
const HP_RED = "#e82c4a";
const HP_EMPTY = "#473c5e";
const HERO_CYAN = "#1cb5e8";
const HERO_GREEN = "#1ec786";
const HERO_BLUE = "#4965ed";
const HERO_SKIN = "#ffe5cc";
const BOLT_CYAN = "#5ce8ff";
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
// 1. CHAMPION: BOSS OVERLORD + RED HP BAR + 3 HEROES TRADING FIRE — 120 cubes
//    Red Boss HP Bar (14) + Horned Boss Entity (58) + Arena Floor (20)
//    + 3 Heroes (15) + Projectile Exchange (13) = 120 exact
//    Generous open battlefield Z-depth (Boss z=-0.82 vs Heroes z=+1.26) so
//    boss fireballs & cyan hero shots streak cleanly through open air!
// ============================================================================
const BOSS_Z = -0.82;

const BOSS_OVERLORD_STATIC: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // 1a. Floating Red Boss HP Bar above head (14 cubes)
  for (let i = 0; i < 14; i++) {
    const x = (i - 6.5) * 0.175;
    const isCap = i === 0 || i === 13;
    const isFilled = i >= 1 && i <= 9;
    const c = isCap ? HP_FRAME : isFilled ? HP_RED : HP_EMPTY;
    pts.push({
      x,
      y: 1.72,
      z: BOSS_Z + 0.08,
      s: isCap ? 0.175 : 0.165,
      c,
      tag: isFilled ? "hpFill" : "hpBar",
    });
  }

  // 1b. Horned Boss Entity (58 cubes) centered at x = 0, z = BOSS_Z
  // -- Solid 3x3 Demon/Overlord Head (9 front + 4 back depth = 13 cubes)
  for (let r = 0; r < 3; r++) {
    for (let c = -1; c <= 1; c++) {
      pts.push({
        x: c * 0.25,
        y: 1.06 - r * 0.24,
        z: BOSS_Z + 0.04,
        s: 0.24,
        c: r === 0 ? BOSS_ARMOR : BOSS_CRIMSON,
        tag: "bossHead",
      });
    }
  }
  for (const [cx, cy] of [[-0.22, 0.94], [0.22, 0.94], [-0.22, 0.70], [0.22, 0.70]]) {
    pts.push({ x: cx, y: cy, z: BOSS_Z - 0.18, s: 0.23, c: BOSS_DARK, tag: "bossHead" });
  }
  // -- 2 Glowing Angry Eyes + Fierce Fangs (4 cubes cleanly proud on front face!)
  pts.push(
    { x: -0.17, y: 0.86, z: BOSS_Z + 0.22, s: 0.14, c: EYE_GLOW, tag: "bossEye" },
    { x: 0.17, y: 0.86, z: BOSS_Z + 0.22, s: 0.14, c: EYE_GLOW, tag: "bossEye" },
    { x: -0.11, y: 0.56, z: BOSS_Z + 0.20, s: 0.105, c: HORN_IVORY, tag: "bossHead" },
    { x: 0.11, y: 0.56, z: BOSS_Z + 0.20, s: 0.105, c: HORN_IVORY, tag: "bossHead" },
  );
  // -- Sweeping Curved Ivory/Gold Demon Horns + Mini Crown (9 cubes)
  pts.push(
    { x: -0.44, y: 1.12, z: BOSS_Z + 0.04, s: 0.19, c: HORN_IVORY, tag: "bossHead" },
    { x: -0.62, y: 1.28, z: BOSS_Z + 0.08, s: 0.165, c: HORN_IVORY, tag: "bossHead" },
    { x: -0.58, y: 1.46, z: BOSS_Z + 0.12, s: 0.135, c: WHITE, tag: "bossHead" },
    { x: 0.44, y: 1.12, z: BOSS_Z + 0.04, s: 0.19, c: HORN_IVORY, tag: "bossHead" },
    { x: 0.62, y: 1.28, z: BOSS_Z + 0.08, s: 0.165, c: HORN_IVORY, tag: "bossHead" },
    { x: 0.58, y: 1.46, z: BOSS_Z + 0.12, s: 0.135, c: WHITE, tag: "bossHead" },
    { x: -0.18, y: 1.32, z: BOSS_Z + 0.08, s: 0.145, c: CROWN_GOLD, tag: "bossHead" },
    { x: 0, y: 1.38, z: BOSS_Z + 0.10, s: 0.165, c: CROWN_GOLD, tag: "bossHead" },
    { x: 0.18, y: 1.32, z: BOSS_Z + 0.08, s: 0.145, c: CROWN_GOLD, tag: "bossHead" },
  );

  // -- Broad Hulking Armored Torso + Glowing Molten Core (20 cubes)
  for (let r = 0; r < 3; r++) {
    for (let c = -2; c <= 2; c++) {
      const isShoulder = r === 0 && Math.abs(c) === 2;
      const isCore = r === 1 && c === 0;
      const col = isCore
        ? LAVA_ORANGE
        : isShoulder
          ? CROWN_GOLD
          : Math.abs(c) === 2
            ? BOSS_DARK
            : r === 0
              ? BOSS_ARMOR
              : BOSS_CRIMSON;
      pts.push({
        x: c * 0.25,
        y: 0.30 - r * 0.25,
        z: isCore ? BOSS_Z + 0.12 : BOSS_Z,
        s: isShoulder ? 0.26 : 0.24,
        c: col,
        tag: isCore ? "bossCore" : "bossBody",
      });
    }
  }
  for (const [lx, ly, lc] of [
    [-0.24, -0.46, BOSS_DARK],
    [0, -0.46, BOSS_ARMOR],
    [0.24, -0.46, BOSS_DARK],
    [-0.26, -0.72, BOSS_DARK],
    [0.26, -0.72, BOSS_DARK],
  ] as Array<[number, number, string]>) {
    pts.push({ x: lx, y: ly, z: BOSS_Z, s: 0.24, c: lc, tag: "bossBody" });
  }

  // -- Two Raised Casting Arms / Gauntlets (12 cubes = 6 per side)
  for (const side of [-1, 1]) {
    const tag = side < 0 ? "armL" : "armR";
    pts.push(
      { x: side * 0.74, y: 0.22, z: BOSS_Z + 0.10, s: 0.22, c: BOSS_ARMOR, tag },
      { x: side * 0.90, y: 0.04, z: BOSS_Z + 0.24, s: 0.21, c: BOSS_CRIMSON, tag },
      { x: side * 0.96, y: -0.10, z: BOSS_Z + 0.42, s: 0.20, c: BOSS_DARK, tag },
      { x: side * 0.88, y: -0.08, z: BOSS_Z + 0.60, s: 0.19, c: CROWN_GOLD, tag },
      { x: side * 0.84, y: -0.02, z: BOSS_Z + 0.78, s: 0.15, c: LAVA_ORANGE, tag },
      { x: side * 0.74, y: 0.42, z: BOSS_Z, s: 0.16, c: BOSS_BRIGHT, tag },
    );
  }

  // 1c. Clean Dark Stone Arena Floor Plinth spanning from Boss (z=-0.9) to Heroes (z=+1.3) (20 cubes)
  for (let gx = 0; gx < 4; gx++) {
    for (let gz = 0; gz < 4; gz++) {
      const x = (gx - 1.5) * 0.64;
      const z = (gz - 1.5) * 0.74 + 0.22;
      const checker = (gx + gz) % 2 === 0;
      pts.push({
        x,
        y: -1.04,
        z,
        s: 0.46,
        c: checker ? FLOOR_DARK : FLOOR_MID,
        tag: "floor",
      });
    }
  }
  for (const [bx, bz] of [[-1.26, -1.06], [1.26, -1.06], [-1.26, 1.50], [1.26, 1.50]]) {
    pts.push({ x: bx, y: -0.90, z: bz, s: 0.23, c: LAVA_ORANGE, tag: "brazier" });
  }

  return pts; // 14 + 58 + 20 = 92 exact!
})();

// ============================================================================
// 2. MUSEUM VARIANT: BOSS + LAVA RING ARENA + 2 HEROES & SHIELD WALL — 120 cubes
// ============================================================================
const LAVA_BOSS_Z = -0.62;

const LAVA_RING_BOSS_STATIC: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];

  // HP Bar above (10 cubes)
  for (let i = 0; i < 10; i++) {
    pts.push({
      x: (i - 4.5) * 0.19,
      y: 1.54,
      z: LAVA_BOSS_Z,
      s: 0.16,
      c: i === 0 || i === 9 ? HP_FRAME : i <= 7 ? HP_RED : HP_EMPTY,
      tag: "hp",
    });
  }
  // Head (9) + 2 Eyes + 4 Horns (15 cubes)
  for (let r = 0; r < 3; r++) {
    for (let c = -1; c <= 1; c++) {
      pts.push({ x: c * 0.23, y: 0.96 - r * 0.22, z: LAVA_BOSS_Z, s: 0.22, c: BOSS_CRIMSON, tag: "boss" });
    }
  }
  pts.push(
    { x: -0.16, y: 0.78, z: LAVA_BOSS_Z + 0.18, s: 0.135, c: EYE_GLOW, tag: "boss" },
    { x: 0.16, y: 0.78, z: LAVA_BOSS_Z + 0.18, s: 0.135, c: EYE_GLOW, tag: "boss" },
    { x: -0.42, y: 1.06, z: LAVA_BOSS_Z, s: 0.17, c: HORN_IVORY, tag: "boss" },
    { x: -0.56, y: 1.24, z: LAVA_BOSS_Z + 0.04, s: 0.14, c: WHITE, tag: "boss" },
    { x: 0.42, y: 1.06, z: LAVA_BOSS_Z, s: 0.17, c: HORN_IVORY, tag: "boss" },
    { x: 0.56, y: 1.24, z: LAVA_BOSS_Z + 0.04, s: 0.14, c: WHITE, tag: "boss" },
  );
  // Broad Body + Shoulders + Arms (21 cubes)
  for (let r = 0; r < 3; r++) {
    for (let c = -2; c <= 2; c++) {
      pts.push({
        x: c * 0.24,
        y: 0.22 - r * 0.24,
        z: LAVA_BOSS_Z,
        s: 0.23,
        c: r === 1 && c === 0 ? LAVA_ORANGE : Math.abs(c) === 2 && r === 0 ? CROWN_GOLD : BOSS_ARMOR,
        tag: "boss",
      });
    }
  }
  for (const side of [-1, 1]) {
    pts.push(
      { x: side * 0.72, y: 0.10, z: LAVA_BOSS_Z + 0.14, s: 0.20, c: BOSS_CRIMSON, tag: "boss" },
      { x: side * 0.78, y: -0.06, z: LAVA_BOSS_Z + 0.36, s: 0.19, c: CROWN_GOLD, tag: "boss" },
      { x: side * 0.24, y: -0.52, z: LAVA_BOSS_Z, s: 0.22, c: BOSS_DARK, tag: "boss" },
    );
  }

  // Wide Octagonal Lava Ring Perimeter (32 cubes) at y = -0.84
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    pts.push({
      x: Math.cos(a) * 1.62,
      y: -0.84,
      z: Math.sin(a) * 1.62 + 0.18,
      s: 0.23,
      c: k % 3 === 0 ? CROWN_GOLD : k % 2 === 0 ? LAVA_ORANGE : BOSS_CRIMSON,
      tag: "lavaRing",
    });
  }
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    pts.push({
      x: Math.cos(a) * 0.96,
      y: -0.88,
      z: Math.sin(a) * 0.96 + 0.18,
      s: 0.36,
      c: FLOOR_DARK,
      tag: "floor",
    });
  }

  return pts; // 10 + 15 + 21 + 32 = 78 exact
})();

// ============================================================================
// 3. MUSEUM VARIANT: LEGENDARY WHITE UT LOOT BAG + EXIT PORTAL — 120 cubes
// ============================================================================
const WHITE_BAG_STATIC: VoxelSpec[] = (() => {
  const pts: VoxelSpec[] = [];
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
      pts.push({
        x: -0.62 + (c - 3) * 0.22,
        y: (3.4 - r) * 0.22 - 0.14,
        z: 0.14,
        s: 0.21,
        c: ch === "2" ? HERO_CYAN : ch === "3" ? CROWN_GOLD : WHITE,
        tag: "bag",
      });
    }
  }
  for (let r = 0; r < 4; r++) {
    for (let c = -2; c <= 2; c++) {
      pts.push({
        x: -0.62 + c * 0.22,
        y: (1.2 - r) * 0.23 - 0.14,
        z: -0.10,
        s: 0.21,
        c: HORN_IVORY,
        tag: "bag",
      });
    }
  }
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * Math.PI * 2;
    pts.push({
      x: 0.86 + Math.cos(a) * 0.66,
      y: 0.04 + Math.sin(a) * 0.92,
      z: -0.06,
      s: 0.20,
      c: k % 4 === 0 ? CROWN_GOLD : FLOOR_MID,
      tag: "arch",
    });
  }
  for (let k = 0; k < 20; k++) {
    const u = k / 20;
    const a = u * Math.PI * 4;
    const rad = 0.14 + u * 0.40;
    pts.push({
      x: 0.86 + Math.cos(a) * rad,
      y: 0.04 + Math.sin(a) * rad * 1.28,
      z: 0.06,
      s: 0.15,
      c: k % 3 === 0 ? WHITE : k % 2 === 0 ? BOLT_CYAN : HERO_CYAN,
      tag: "vortex",
    });
  }
  return pts; // 100 exact
})();

export const VARIANTS_BOSS_RUSH: Record<string, VariantEvaluator> = {
  // 1. CHAMPION: Big Horned Boss Overlord + Red HP Bar + 3 Heroes Trading Projectiles
  "boss-rush-overlord-duel": {
    hero(idx, _count, t) {
      // Angled isometric 3/4 view so open battlefield between Boss (back) & Heroes (front) reads clearly!
      const rotY = -0.44 + Math.sin(t * 0.34) * 0.24;
      const rotX = 0.28;

      if (idx < BOSS_OVERLORD_STATIC.length) {
        const p = BOSS_OVERLORD_STATIC[idx];
        const lx = p.x;
        let ly = p.y;
        let lz = p.z;
        let sc = p.s;
        let col = p.c;

        if (p.tag === "bossHead" || p.tag === "bossBody" || p.tag === "bossCore" || p.tag === "bossEye") {
          ly += Math.sin(t * 2.2) * 0.05;
          if (p.tag === "bossCore") {
            const pulse = Math.sin(t * 4.0) * 0.5 + 0.5;
            sc = p.s * (0.96 + pulse * 0.14);
            col = pulse > 0.72 ? EYE_GLOW : LAVA_ORANGE;
          }
        } else if (p.tag === "armL" || p.tag === "armR") {
          const phase = p.tag === "armL" ? 0 : Math.PI;
          ly += Math.sin(t * 3.0 + phase) * 0.09;
          lz += Math.cos(t * 3.0 + phase) * 0.06;
        } else if (p.tag === "hpFill" || p.tag === "hpBar") {
          ly += Math.sin(t * 2.2) * 0.03;
        } else if (p.tag === "brazier") {
          const flick = Math.sin(t * 5.2 + idx * 1.7) * 0.5 + 0.5;
          col = flick > 0.65 ? CROWN_GOLD : LAVA_ORANGE;
          sc = p.s * (0.92 + flick * 0.18);
        }

        const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.6, rotY, 0, sc, col);
      }

      // 92..106: 3 Distinct Pixel Heroes on front arena rim (z = +1.24)
      if (idx < 107) {
        const hAll = idx - 92;
        const heroId = Math.floor(hAll / 5);
        const part = hAll % 5;
        const baseX = (heroId - 1) * 0.88;
        const strafe = Math.sin(t * 1.9 + heroId * 2.1) * 0.14;
        const bob = Math.abs(Math.sin(t * 4.2 + heroId)) * 0.04;
        const hx = baseX + strafe;
        const hz = 1.24 + (heroId === 1 ? 0.14 : 0);
        const tunicCol = heroId === 0 ? HERO_CYAN : heroId === 1 ? HERO_GREEN : HERO_BLUE;

        let lx = hx;
        let ly = -0.68 + bob;
        let lz = hz;
        let sc = 0.175;
        let col = tunicCol;

        if (part === 0) {
          ly = -0.78 + bob * 0.3;
          sc = 0.165;
          col = BOSS_DARK;
        } else if (part === 1) {
          ly = -0.60 + bob;
          sc = 0.19;
          col = tunicCol;
        } else if (part === 2) {
          ly = -0.41 + bob;
          sc = 0.175;
          col = HERO_SKIN;
        } else if (part === 3) {
          ly = -0.26 + bob;
          sc = 0.155;
          col = tunicCol;
        } else {
          lx = hx + 0.16;
          ly = -0.54 + bob;
          lz = hz - 0.18;
          sc = 0.125;
          col = CROWN_GOLD;
        }

        const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, sc, col);
      }

      // 107..119: Clean Projectile Exchange across the open mid-arena (z = -0.35 to +1.05)
      const pIdx = idx - 107;
      if (pIdx < 7) {
        const lane = (pIdx % 3) - 1;
        const waveSlot = Math.floor(pIdx / 3);
        const u = (t * 0.72 + waveSlot * 0.42 + pIdx * 0.11) % 1;
        const env = smoothstep(0.0, 0.14, u) * smoothstep(1.0, 0.84, u);
        const lx = lane * (0.16 + u * 0.92);
        const ly = -0.02 - u * 0.42 + Math.sin(u * Math.PI) * 0.12;
        const lz = -0.32 + u * 1.38;
        const col = u < 0.35 ? EYE_GLOW : LAVA_ORANGE;
        const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, t * 2.2, t * 1.8, 0, 0.16 * env, col);
      }

      const sIdx = pIdx - 7;
      const heroId = sIdx % 3;
      const slot = Math.floor(sIdx / 3);
      const u = (t * 0.92 + slot * 0.5 + heroId * 0.17) % 1;
      const env = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.86, u);
      const startX = (heroId - 1) * 0.88 + Math.sin(t * 1.9 + heroId * 2.1) * 0.14 + 0.10;
      const lx = startX * (1 - u);
      const ly = -0.46 + u * 0.68;
      const lz = 1.06 - u * 1.54;
      const col = u > 0.7 ? WHITE : BOLT_CYAN;
      const [rxp, ryp, rzp] = rotateYX(lx, ly, lz, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, 0.3, rotY, 0, 0.14 * env, col);
    },
    mini(idx, _cnt, t, boost, sc) {
      const rotY = -0.26 + Math.sin(t * 0.48) * 0.28;
      // Tight, unmistakable Horned Red Boss + Red HP Bar + 2 Heroes & Shots!
      const pts: Array<[number, number, number, string, number]> = [
        // Compact Red HP bar tightly over boss
        [-0.17, 0.36, -0.06, HP_RED, 0.72],
        [0, 0.36, -0.06, HP_RED, 0.72],
        [0.17, 0.36, -0.06, HP_EMPTY, 0.72],
        // Boss head, horns, glowing eyes & crimson chest
        [0, 0.12, -0.08, BOSS_CRIMSON, 1.24],
        [-0.22, 0.24, -0.08, HORN_IVORY, 0.76],
        [0.22, 0.24, -0.08, HORN_IVORY, 0.76],
        [0, 0.15, 0.06, EYE_GLOW, 0.62],
        [0, -0.10, -0.08, BOSS_ARMOR, 1.15],
        // 2 Little colorful heroes at front bottom
        [-0.26, -0.26, 0.24, HERO_CYAN, 0.84],
        [0.26, -0.26, 0.24, HERO_GREEN, 0.84],
        // Mid-air cyan & orange projectiles
        [-0.14, -0.08, 0.12, BOLT_CYAN, 0.60],
        [0.14, -0.08, 0.12, LAVA_ORANGE, 0.60],
      ];
      const p = pts[idx % pts.length];
      const [dx, dy, dz] = rotateYX(p[0] * boost, p[1] * boost, p[2] * boost, rotY, 0.22);
      return { dx, dy, dz, rx: 0.22, ry: rotY, rz: 0, scale: sc * p[4], color: p[3] };
    },
  },

  // 2. MUSEUM VARIANT: Horned Boss in Molten Lava Ring + 2 Heroes & Phalanx Barrier
  "boss-rush-lava-duel": {
    hero(idx, _count, t) {
      const rotY = -0.38 + Math.sin(t * 0.34) * 0.24;
      const rotX = 0.30;
      if (idx < LAVA_RING_BOSS_STATIC.length) {
        const p = LAVA_RING_BOSS_STATIC[idx];
        let ly = p.y;
        if (p.tag === "boss") ly += Math.sin(t * 2.2) * 0.05;
        if (p.tag === "lavaRing") ly += Math.sin(t * 2.8 + idx * 0.6) * 0.03;
        const [rxp, ryp, rzp] = rotateYX(p.x, ly, p.z, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.6, rotY, 0, p.s, p.c);
      }
      if (idx < 100) {
        const k = idx - 78;
        if (k < 10) {
          const heroId = Math.floor(k / 5);
          const part = k % 5;
          const hx = (heroId === 0 ? -0.62 : 0.62) + Math.sin(t * 1.8 + heroId * 2) * 0.12;
          const hz = 1.18;
          const col = part === 0 ? BOSS_DARK : part === 2 ? HERO_SKIN : part === 4 ? CROWN_GOLD : (heroId === 0 ? HERO_CYAN : HERO_GREEN);
          const ly = part === 0 ? -0.68 : part === 1 ? -0.50 : part === 2 ? -0.32 : part === 3 ? -0.18 : -0.46;
          const [rxp, ryp, rzp] = rotateYX(hx + (part === 4 ? 0.14 : 0), ly, hz - (part === 4 ? 0.16 : 0), rotY, rotX);
          return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, part === 4 ? 0.12 : 0.17, col);
        }
        const w = k - 10;
        const colIdx = w % 6;
        const rowIdx = Math.floor(w / 6);
        const [rxp, ryp, rzp] = rotateYX((colIdx - 2.5) * 0.21, -0.56 + rowIdx * 0.21, 0.80, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, rotX * 0.5, rotY, 0, 0.16, (colIdx + rowIdx) % 2 === 0 ? BOLT_CYAN : HERO_CYAN);
      }
      const b = idx - 100;
      if (b < 12) {
        const arm = b % 4;
        const slot = Math.floor(b / 4);
        const u = (t * 0.68 + slot * 0.33 + arm * 0.08) % 1;
        const env = smoothstep(0, 0.14, u) * smoothstep(1, 0.84, u);
        const ang = (arm - 1.5) * 0.44;
        const lx = Math.sin(ang) * (0.2 + u * 1.05);
        const lz = -0.32 + Math.cos(ang) * (0.1 + u * 1.15);
        const [rxp, ryp, rzp] = rotateYX(lx, -0.05 - u * 0.35, lz, rotY, rotX);
        return makeTarget(rxp, ryp, rzp, t, ang, 0, 0.145 * env, slot % 2 === 0 ? EYE_GLOW : LAVA_ORANGE);
      }
      const s = b - 12;
      const heroId = s % 2;
      const u = (t * 0.92 + Math.floor(s / 2) * 0.25 + heroId * 0.12) % 1;
      const env = smoothstep(0, 0.12, u) * smoothstep(1, 0.86, u);
      const sx = heroId === 0 ? -0.62 : 0.62;
      const [rxp, ryp, rzp] = rotateYX(sx * (1 - u), -0.44 + u * 0.64, 1.06 - u * 1.48, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, 0.3, rotY, 0, 0.13 * env, BOLT_CYAN);
    },
    mini(idx, _cnt, t, boost, sc) {
      const a = (idx / 12) * Math.PI * 2 + t * 0.5;
      const isRing = idx < 6;
      const [dx, dy, dz] = rotateYX(
        isRing ? Math.cos(a) * 0.34 * boost : (idx === 6 ? 0 : (idx % 2 === 0 ? -0.18 : 0.18)) * boost,
        isRing ? -0.16 * boost : (idx === 6 ? 0.16 : -0.04) * boost,
        isRing ? Math.sin(a) * 0.34 * boost : 0,
        0.2,
        0.38,
      );
      return { dx, dy, dz, rx: 0.35, ry: a * 0.4, rz: 0, scale: sc * 0.9, color: isRing ? LAVA_ORANGE : idx === 6 ? BOSS_CRIMSON : BOLT_CYAN };
    },
  },

  // 3. MUSEUM VARIANT: Legendary White UT Loot Bag + Swirling Dungeon Portal
  "boss-rush-white-bag": {
    hero(idx, _count, t) {
      const rotY = -0.18 + Math.sin(t * 0.36) * 0.28;
      const rotX = 0.22;
      if (idx < WHITE_BAG_STATIC.length) {
        const p = WHITE_BAG_STATIC[idx];
        let lx = p.x;
        let ly = p.y;
        const lz = p.z;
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
      const k = idx - WHITE_BAG_STATIC.length;
      const a = (k / 20) * Math.PI * 2 + t * 0.9;
      const r = 0.88 + (k % 3) * 0.14;
      const [rxp, ryp, rzp] = rotateYX(-0.62 + Math.cos(a) * r, 0.06 + Math.sin(a * 1.5) * 0.70, Math.sin(a) * 0.48, rotY, rotX);
      return makeTarget(rxp, ryp, rzp, t * 1.2, a, 0, 0.115, k % 2 === 0 ? CROWN_GOLD : BOLT_CYAN);
    },
    mini(idx, _cnt, t, boost, sc) {
      const a = (idx / 12) * Math.PI * 2 + t * 0.5;
      const isBag = idx < 6;
      const [dx, dy, dz] = rotateYX((isBag ? -0.18 : 0.22) * boost + Math.cos(a) * 0.12 * boost, Math.sin(a) * 0.16 * boost, 0, 0.2, 0.25);
      return { dx, dy, dz, rx: 0.2, ry: t * 0.5, rz: 0, scale: sc * 0.9, color: isBag ? WHITE : HERO_CYAN };
    },
  },
};
