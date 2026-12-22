import { SITE_URLS } from "@jagger-ui/urls";
import { profileContent } from "../../content/profile";
export const projects = profileContent.projects;
export const clean = (text: string) => text.replace(/\*\*/g, "");
export const summaries: Record<string, string> = {
  "erdos-195":
    "14-module, 14,309-line Lean 4 formalization & 102-node Langlands KG for Erdős #195: Continuous Adenwalla (3 ≤ k_cont^{a.e.} ≤ 4), Mixed-Radix k = 4, 7-line C < 15/7 proof, CEGAR D^(∞), and exact ℚ 3.4708 flag cert.",
  "erdos-273":
    "8-module, 16,632-line Lean 4 formalization of Erdős #273: first Lean 4 BBMST (2022) proof (world-record p_max > 947, ω ≥ 5, 7-smooth impossible) + compact 252-cong System O (max p = 604,801).",
  "erdos-558":
    "Lean 4.35.0 + Mathlib formalization of Erdős Problem #558 (13 modules, 0 sorry, rfl match to DeepMind 558.lean) plus 3 new Symmetric GH frontier records.",
  "nfl-rulebook-verification":
    "All 19 Rules, 116 Sections, and 348 Articles of the 2026 NFL Rulebook verified in Lean 4—571 theorems, 0 sorry, 32 proven defects.",
  ojaml:
    "An ML-family language. From source code to WebAssembly, in your browser.",
  "boss-rush":
    "A 1–4 player rotatable 2.5D cooperative bullet-hell roguelike in Godot 4.5 with an auto-synced 1,145-page wiki.",
  pipsnet:
    "A 15.4K-param recurrent Graph Neural Network solver and live in-browser trainer for NYT Pips.",
  risk:
    "A browser-native quant terminal. 62 WebAssembly indicators, 24 strategies, backtesting, and paper trading.",
  jaggerscript:
    "A typed language, a heap-backed runtime, and a playground to explore both.",
  liveboard: "An infinite canvas built for realtime collaboration.",
  hearth:
    "Warmth, texture, and character. An audio effect grounded in DSP research.",
  "genetic-ts":
    "Watch a population learn. An interactive experiment in evolution and physics.",
  "aixc-compressor":
    "A different approach to compression, built around a shared predictor.",
  "jagger-games":
    "Six small reasons to take a break. Daily puzzles and a strategy game.",
  rengine: "Scenes, entities, and rendering, built from first principles.",
  jetstream: "A weather dashboard powered by Open-Meteo, NestJS, and a PWA shell.",
  "tsxlight-renderer":
    "A custom JSX factory and server-driven rendering engine for web and Electron.",
  "random-arena":
    "Deterministic 60 Hz elastic ball fights with seeded daily matchups and unique kits.",
  chains:
    "A TypeScript monadic abstraction for composable type-changing pipelines and undo.",
  "portfolio-site": "Five different portfolio frontends, all powered by one shared data model.",
};
export const views = [
  {
    title: "Interactive 3D",
    detail: "Spatial storytelling",
    href: SITE_URLS.interactive3d,
    mark: "◇",
  },
  {
    title: "Design",
    detail: "An editorial perspective",
    href: SITE_URLS.design,
    mark: "Aa",
  },
  {
    title: "Editor",
    detail: "Inside the workspace",
    href: SITE_URLS.editor,
    mark: "</>",
  },
  {
    title: "Finance",
    detail: "A terminal for the work",
    href: SITE_URLS.finance,
    mark: "↗",
  },
];
