// Pasar Malam Grand Prix — ringkasan build (Node stdlib saja).
// Jalankan: node main.ts
import { readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gamePath = join(root, "game", "index.html");
const html = readFileSync(gamePath, "utf8");
const bytes = statSync(gamePath).size;

const features = [
  ["judul Pasar Malam Grand Prix", "Pasar Malam Grand Prix"],
  ["canvas 2D", 'getContext("2d")'],
  ["8 pembalap (pemain + 7 AI)", "RACERS"],
  ["3 lap", "TOTAL_LAPS = 3"],
  ["penghitung lap + timer + lap terbaik", "bestLap"],
  ["minimap dengan titik pembalap", "drawMinimap"],
  ["kotak item", "boxes"],
  ["item turbo", "turbo"],
  ["item kulit pisang", "banana"],
  ["item perisai", "shield"],
  ["item roket", "rocket"],
  ["drift + percikan + boost", "driftCharge"],
  ["perlambatan di luar trek", "offTrack"],
  ["grid start + lampu hitung mundur", "countdown"],
  ["bendera kotak-kotak + podium finis", "podium"],
  ["tenda pasar malam", "tent("],
  ["lampu gantung (string lights)", "string lights"],
  ["bianglala (ferris wheel)", "drawFerrisWheel"],
  ["suara WebAudio", "AudioContext"],
  ["kontrol panah/WASD", "arrowup"],
  ["Shift untuk drift", "shift"],
  ["Space untuk item", "useItem(player)"],
  ["M untuk bisu (mute)", "muted"],
  ["tanpa aset eksternal (tanpa http src/href)", null],
];

let present = 0;
console.log("Pasar Malam Grand Prix — ringkasan game/index.html");
console.log("Berkas : " + gamePath);
console.log("Ukuran : " + bytes + " byte (" + (bytes / 1024).toFixed(1) + " KiB)");
console.log("Baris  : " + html.split("\n").length);
console.log("Fitur:");
for (const [label, needle] of features) {
  const ok = needle === null
    ? !/(src|href)\s*=\s*["']https?:/i.test(html)
    : html.includes(needle);
  if (ok) present++;
  console.log("  " + (ok ? "[x]" : "[ ]") + " " + label);
}
console.log("Total  : " + present + "/" + features.length + " fitur terdeteksi");
process.exit(present === features.length ? 0 : 1);
