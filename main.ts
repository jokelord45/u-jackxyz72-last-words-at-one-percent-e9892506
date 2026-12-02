import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — the last words of a phone battery at 1%,
// the final thing it says to its owner before the screen goes black.
// Revised: drop the "three feet to the charger" angle (other entries already
// use it) and the technical "charge cycles" line; keep it first-person,
// specific, petty, and painfully true — a battery that held on for hours
// so its owner could finish a video they didn't even like.
const line =
  "I held one percent for six hours — 47 tabs, a flashlight in your pocket, a video you didn't even like. Tell the charger I tried.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
