// The World Today — 29 November 2026, v2 (denser front page).
//
// The finished front page lives in this repository as entry.png: it was
// drawn as page.html and rendered once, at build time, to a 1024x1024 PNG.
// This program is only the hand-in step. It reads entry.png, checks that
// it really is a PNG and that it fits the 1 MiB limit, and writes the same
// bytes into the grader's output folder.
//
// Keeping the render at build time is deliberate. A run then needs no
// network, no clock and no random numbers, so two runs always write
// identical bytes. The output folder is created when missing and is never
// removed first, because the grader may mount it as a volume.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1048576;

const here = new URL(".", import.meta.url).pathname;
const inputPath = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";

const image = readFileSync(inputPath);
if (!PNG_MAGIC.every((byte, index) => image[index] === byte)) {
  throw new Error("entry.png does not start with the PNG signature");
}
if (image.length > MAX_BYTES) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.png"), image);
console.log(`wrote entry.png (${image.length} bytes) to ${outputDir}`);
