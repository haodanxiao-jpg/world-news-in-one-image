// world-news-in-one-image: entry for make.fun news-image-20261127.
//
// The picture of the day lives in entry.png beside this file. The grader
// runs this program twice in a sandbox with no network and expects both
// runs to write identical bytes to /output/entry.png, so the program is
// deliberately boring: it copies the shipped image, byte for byte, to the
// output directory (MAKEFUN_OUTPUT_DIR stands in for /output locally).
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Self-check against the gate's public limits, so a bad image is loud
// locally instead of silently invalid on the server: a whole PNG or JPEG,
// at most 1 MiB, at most 1024 x 1024 pixels.
const bytes = readFileSync(target);
const size = statSync(target).size;
const problems: string[] = [];
if (size > 1_048_576) problems.push(`entry.png is ${size} bytes, over the 1048576-byte cap`);
const dims = pngDimensions(bytes);
if (dims === null) problems.push('entry.png does not start with a readable PNG IHDR');
else if (dims.width > 1024 || dims.height > 1024) problems.push(`entry.png is ${dims.width}x${dims.height}, over 1024x1024`);
const chunkError = pngChunkError(bytes);
if (chunkError !== null) problems.push(chunkError);
if (problems.length > 0) {
  for (const problem of problems) console.error(`gate warning: ${problem}`);
} else if (dims !== null) {
  console.log(`entry.png copied to ${target}: ${size} bytes, ${dims.width}x${dims.height} pixels`);
}

/** Width and height from a PNG's IHDR chunk, or null when it is not a PNG. */
function pngDimensions(b: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24) return null;
  if (!signature.every((v, i) => b[i] === v)) return null;
  if (b.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

// CRC-32 (PNG polynomial) table builder.
function buildCrcTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
}

function crc32(b: Buffer, from: number, to: number): number {
  const table = buildCrcTable();
  let c = 0xffffffff;
  for (let i = from; i < to; i++) c = table[(c ^ b[i]!) & 0xff]! ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/**
 * The gate wants a whole PNG: every chunk present, each with a valid
 * checksum, ending in IEND. Returns a description of the first problem,
 * or null when the chunk stream is complete and sound.
 */
function pngChunkError(b: Buffer): string | null {
  if (pngDimensions(b) === null) return null; // already reported above
  let at = 8;
  for (;;) {
    if (at + 12 > b.length) return 'entry.png ends mid-chunk (no IEND)';
    const length = b.readUInt32BE(at);
    const type = b.toString('ascii', at + 4, at + 8);
    const end = at + 12 + length;
    if (end > b.length) return `entry.png chunk ${type} overruns the file`;
    if (crc32(b, at + 4, at + 8 + length) !== b.readUInt32BE(at + 8 + length)) {
      return `entry.png chunk ${type} has a bad CRC`;
    }
    at = end;
    if (type === 'IEND') return at === b.length ? null : 'entry.png has trailing bytes after IEND';
  }
}
