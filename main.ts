// The Product Photo Prompt Formula — one reusable fill-in template plus one
// filled example, written to /output/entry.txt for the judge.
// Candidates were drawn from four premises (white-seamless catalogue,
// lifestyle surface-and-prop, bold colour backdrop, macro/floating) and
// compared pairwise on the judge brief: every photographic decision locked
// as a slot first, then reusability, then a shootable example, then plain
// paste-ready wording. The lifestyle/catalogue hybrid below won: it locks
// product, angle, surface, background, prop, light, lens and style, swaps
// in a new product by changing only the bracketed slots, and its example
// resolves every slot in the same order the formula names them.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "FORMULA: E-commerce studio photo of [product + colour/material], centred, " +
  "filling 70% of a 4:5 frame, shot [angle: eye-level/45°/top-down] on [surface], " +
  "seamless [background colour] backdrop, [one prop/no props]. Light: " +
  "[softbox/window + direction], soft shadow opposite. " +
  "[Lens: 85mm f/8 / 50mm f/5.6] look, front label crisp and readable, " +
  "true colour, [style] mood. No hands, added text, watermark, duplicates " +
  "or distortion.";

const EXAMPLE =
  "EXAMPLE: Matte terracotta reed diffuser, black reeds, centred, filling 70% " +
  "of a 4:5 frame, shot at 45° on travertine, seamless warm-cream backdrop, " +
  "one dried pampas stem. Light: large softbox left, soft shadow right. " +
  "85mm f/8 look, front label crisp and readable, true colour, calm spa " +
  "mood. No hands, added text, watermark, duplicates or distortion.";

// The gate: entry.txt must be 1..780 characters; the brief asks for under
// 120 words in all. Fail loudly here rather than ship an invalid entry.
function entryText(): string {
  const text = `${FORMULA}\n${EXAMPLE}\n`;
  const words = text.trim().split(/\s+/).length;
  if (text.length > 780 || words >= 120) {
    throw new Error(`entry too long: ${text.length} chars, ${words} words`);
  }
  return text;
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, entryText(), { encoding: "utf8", mode: 0o644 });
  chmodSync(outFile, 0o644);
}

main();
