// The Cat Who Definitely Didn't Touch the Sofa
//
// One-image entry for make.fun. The picture lives in this repo as
// entry.png: a chubby orange tabby sits bolt upright beside a sofa
// that has plainly been shredded — claw tears down the armrest,
// white stuffing bursting out, a cushion toppled onto the rug, a
// cat-shaped dent pressed into the seat, orange fur tufts drifting
// through the air, and one long strand of torn upholstery still
// hooked on the cat's raised paw. The cat stares straight into the
// camera with huge, wide, completely innocent eyes, as if to say
// it has never seen this sofa before in its life. No text anywhere
// in the frame; the face tells one story, the cushion another.
//
// This program is only the delivery mechanism: it checks that
// entry.png really is a PNG inside the competition gate (at most
// 1 MiB, at most 1024x1024), then copies it byte for byte into
// MAKEFUN_OUTPUT_DIR (default /output) and re-reads the copy to
// prove the judged frame is exactly the shipped frame, every run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(HERE, "entry.png");
const TARGET = join(OUT_DIR, "entry.png");

const BYTE_LIMIT = 1_048_576; // 1 MiB gate
const SIDE_LIMIT = 1024; // pixels, either side
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(reason: string): never {
  throw new Error(`cat-sofa-image: ${reason}`);
}

function pngSize(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 24) fail("entry.png is too short to be a PNG");
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) fail("entry.png lacks a PNG signature");
  }
  // IHDR is the first chunk: width and height are big-endian u32
  // at offsets 16 and 20.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) fail("entry.png has a zero side");
  return { width, height };
}

function main(): void {
  const bytes = readFileSync(SOURCE);
  if (bytes.length === 0) fail("entry.png is empty");
  if (bytes.length > BYTE_LIMIT) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  const { width, height } = pngSize(bytes);
  if (width > SIDE_LIMIT || height > SIDE_LIMIT) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
  }
  // The shipped frame is square by design: cat left, wreckage
  // right, joke readable at thumbnail size. Refuse a swapped-in
  // non-square frame rather than silently judging a crop.
  if (width !== height) {
    fail(`entry.png is ${width}x${height}, expected a square frame`);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  copyFileSync(SOURCE, TARGET);

  const delivered = readFileSync(TARGET);
  if (!delivered.equals(bytes)) {
    fail("delivered entry.png differs from the shipped frame");
  }
  console.log(
    `definitely innocent: entry.png ${width}x${height}, ` +
      `${bytes.length} bytes, verified byte for byte`,
  );
}

main();
