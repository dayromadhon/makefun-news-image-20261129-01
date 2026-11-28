// The World Today — 29 November 2026.
//
// This entry ships as a finished front page: entry.png, drawn as an HTML
// page and rendered once to a 1024x1024 PNG. The program below is only the
// hand-in step. It copies entry.png into the grader's output folder,
// byte for byte, after checking the file really is a PNG.
//
// The copy is the whole job on purpose. Rendering happens at build time, so
// a run needs no network, no clock and no random numbers: run it twice and
// both outputs are identical. The output folder is created when missing and
// never removed first, because the grader may mount it.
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
