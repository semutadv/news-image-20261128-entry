// Hand-in program for the "world of Saturday 28 November 2026" news poster.
//
// What it does, plainly:
//   1. Finds the poster image (entry.png) sitting next to this file.
//   2. Copies it into the output directory — the folder named by the
//      MAKEFUN_OUTPUT_DIR environment variable when that is set, and
//      /output otherwise. The folder is created when it does not exist.
//   3. Re-reads the copied file and measures it against the three limits
//      of the brief: at most 1,048,576 bytes, at most 1024 pixels wide
//      and at most 1024 pixels high. Every limit the file breaks is
//      reported with one short line on stderr; the exit code stays 0,
//      because the copy itself is the deliverable and the lines are a
//      maker's warning, not a failure of the hand-in.
//
// Run it with Node 22:  node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BYTE_LIMIT = 1_048_576;
const WIDTH_LIMIT = 1024;
const HEIGHT_LIMIT = 1024;

const folderHere = dirname(fileURLToPath(import.meta.url));
const folderOut = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const posterSource = join(folderHere, 'entry.png');
const posterDest = join(folderOut, 'entry.png');

mkdirSync(folderOut, { recursive: true });
copyFileSync(posterSource, posterDest);

// Measure the copy that was just handed in, not the original, so the
// numbers describe exactly what landed in the output folder.
const handedIn = readFileSync(posterDest);
const byteSize = statSync(posterDest).size;
if (byteSize > BYTE_LIMIT) {
  console.error(`entry.png is ${byteSize} bytes, over the ${BYTE_LIMIT}-byte limit`);
}

const size = imageSize(handedIn);
if (size !== null) {
  if (size.width > WIDTH_LIMIT) {
    console.error(`entry.png is ${size.width}px wide, over the ${WIDTH_LIMIT}px limit`);
  }
  if (size.height > HEIGHT_LIMIT) {
    console.error(`entry.png is ${size.height}px high, over the ${HEIGHT_LIMIT}px limit`);
  }
}

// Pixel dimensions, read straight from the image header.
//
// PNG: the format opens with an 8-byte signature, then the IHDR chunk —
// a 4-byte length, the letters "IHDR", and then width and height as
// big-endian 32-bit integers, in that order.
//
// JPEG: the file starts with the bytes FF D8 and continues as a walk of
// segments, each introduced by FF and a marker byte, most carrying a
// 2-byte big-endian length. The Start Of Frame markers (C0 and C2 are
// the common ones) hold, after that length, one precision byte and then
// height and width as big-endian 16-bit integers. A few markers — the
// restart markers D0–D9 and the lone FF padding bytes — carry no length
// and are stepped over.
function imageSize(bytes: Buffer): { width: number; height: number } | null {
  const isPng =
    bytes.length > 24 &&
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
    bytes[12] === 0x49 && bytes[13] === 0x48 && bytes[14] === 0x44 && bytes[15] === 0x52;
  if (isPng) {
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }

  const isJpeg = bytes.length > 4 && bytes[0] === 0xff && bytes[1] === 0xd8;
  if (isJpeg) {
    let at = 2;
    while (at + 4 <= bytes.length) {
      if (bytes[at] !== 0xff) return null;
      const marker = bytes[at + 1];
      if (marker === 0xc0 || marker === 0xc2) {
        if (at + 9 > bytes.length) return null;
        return { height: bytes.readUInt16BE(at + 5), width: bytes.readUInt16BE(at + 7) };
      }
      if (marker >= 0xd0 && marker <= 0xd9) {
        at += 2; // standalone marker: no length field follows it
        continue;
      }
      const segmentLength = bytes.readUInt16BE(at + 2);
      if (segmentLength < 2) return null;
      at += 2 + segmentLength;
    }
  }
  return null;
}
