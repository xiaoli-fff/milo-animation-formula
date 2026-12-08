// Milo Animation Formula — entry for make.fun competition
// u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d
// Writes the scene-locked prompt formula to /output/entry.txt.
//
// v2: restructured assembly — the text is built from named section
// constants (title, lock, scenes, sound, workflow, look) instead of
// one flat line array. Output bytes are identical to v1.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE =
  "Milo the Orange Cat and the Rain Lantern.";

const LOCK =
  "LOCK (verbatim): Milo is a small orange tabby cat, white chest patch, green eyes, red scarf. Same design and scarf every shot.";

const SCENES: string[] = [
  "1. Rainy street: Milo trots down a wet lane, lantern unlit in his paws.",
  "2. Lantern shop: Milo pushes open a wooden door; paper lanterns glow amber.",
  "3. First light: Milo lifts the lantern; warm glow lights his face.",
  "4. Walk home: Milo carries the lit lantern through the rain, light on stone.",
  "5. The glow: Milo hangs the lantern over his door, curls beneath it.",
];

const SOUND =
  "SOUND: rain -18 dB throughout; lantern hums a 220 Hz drone, rising when it lights; music-box waltz 90 BPM, C major; no dialogue, only Milo's purr in scene 5.";

const WORKFLOW =
  "WORKFLOW: Flux.1-dev keyframes (seed 4242, CFG 3.5, 28 steps, 1024x576); Runway Gen-4 (24 fps, 5 s clips, motion brush: Milo/rain); Resolve edit, amber LUT 35%; H.264 1080p24.";

const LOOK =
  "LOOK: warm amber lantern light vs cool blue rain; soft glow; close-ups on Milo's green eyes; slow push-ins; 2.39:1; grain 8%.";

function buildEntry(): string {
  const sections: string[] = [
    TITLE,
    LOCK,
    SCENES.join("\n"),
    SOUND,
    WORKFLOW,
    LOOK,
  ];
  return sections.join("\n");
}

const text: string = buildEntry();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
