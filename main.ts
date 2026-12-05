// One Egg, One Legendary Breakfast — entry program.
//
// "Sunrise over garlic rice": one perfect egg, soft-folded with a glossy
// glistening yolk, draped over crispy pan-fried garlic rice with toast
// soldiers on a rustic ceramic plate. The photo lives in assets/ and this
// program copies it byte-for-byte to $MAKEFUN_OUTPUT_DIR/entry.png.
//
// Deterministic by design: the same input bytes are written on every run,
// so repeated runs produce byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ASSET_RELATIVE_PATH = join("assets", "breakfast.png");
const OUTPUT_FILE_NAME = "entry.png";
const MAX_BYTES = 1_048_576;

// PNG signature: 89 50 4E 47 0D 0A 1A 0A
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function resolveAssetPath(): string {
  // Resolve relative to THIS script file, never process.cwd(), so the
  // program works no matter where the grader invokes it from.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return join(scriptDir, ASSET_RELATIVE_PATH);
}

function resolveOutputDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return outDir;
}

function loadPhoto(): Buffer {
  const bytes = readFileSync(resolveAssetPath());
  if (bytes.length > MAX_BYTES) {
    throw new Error(`breakfast.png is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  if (!bytes.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
    throw new Error("breakfast.png is not a valid PNG");
  }
  return bytes;
}

function main(): void {
  const photo = loadPhoto();
  const outDir = resolveOutputDir();
  // Create the output directory if needed; never delete anything in it.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE_NAME), photo);
}

main();
