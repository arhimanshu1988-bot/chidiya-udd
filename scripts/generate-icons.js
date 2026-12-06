#!/usr/bin/env node
'use strict';
// Pure Node.js PNG icon generator — no npm dependencies

const fs   = require('fs');
const zlib = require('zlib');
const path = require('path');

// ── CRC32 ──────────────────────────────────────────────────────────
const CRC = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function chunk(type, data) {
  const len  = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const typ  = Buffer.from(type, 'ascii');
  const crcB = Buffer.alloc(4); crcB.writeUInt32BE(crc32(Buffer.concat([typ, data])));
  return Buffer.concat([len, typ, data, crcB]);
}

function writePNG(w, h, getPixel) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB (not RGBA, solid icons)

  const raw = Buffer.alloc(h * (w * 3 + 1));
  for (let y = 0; y < h; y++) {
    raw[y * (w * 3 + 1)] = 0; // filter: None
    for (let x = 0; x < w; x++) {
      const [r, g, b] = getPixel(x, y, w, h);
      const o = y * (w * 3 + 1) + 1 + x * 3;
      raw[o] = r; raw[o+1] = g; raw[o+2] = b;
    }
  }

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 6 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// ── Shape helpers ──────────────────────────────────────────────────
function inPolygon(px, py, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (((yi > py) !== (yj > py)) &&
        (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}

function inEllipse(px, py, cx, cy, rx, ry) {
  return ((px-cx)/rx)**2 + ((py-cy)/ry)**2 <= 1;
}

function isBird(nx, ny) {
  // Bird silhouette in normalised [0,1] coordinates
  // Left wing (sweeps up-left)
  if (inPolygon(nx, ny, [[0.50,0.52],[0.13,0.25],[0.09,0.37],[0.33,0.56]])) return true;
  // Right wing (mirror)
  if (inPolygon(nx, ny, [[0.50,0.52],[0.87,0.25],[0.91,0.37],[0.67,0.56]])) return true;
  // Body oval
  if (inEllipse(nx, ny, 0.50, 0.52, 0.065, 0.088)) return true;
  // Head circle
  if (Math.hypot(nx - 0.50, ny - 0.415) <= 0.044) return true;
  // Beak (tiny triangle pointing right/forward)
  if (inPolygon(nx, ny, [[0.52,0.405],[0.59,0.415],[0.52,0.425]])) return true;
  // Tail feathers
  if (inPolygon(nx, ny, [[0.44,0.60],[0.56,0.60],[0.53,0.73],[0.47,0.73]])) return true;
  return false;
}

// ── Pixel colour with 2×2 super-sample anti-aliasing ──────────────
function getPixel(x, y, w, h) {
  let sr = 0, sg = 0, sb = 0;
  const N = 4;

  for (let sy = 0; sy < 2; sy++) {
    for (let sx = 0; sx < 2; sx++) {
      const nx = (x + (sx + 0.25) / 2) / w;
      const ny = (y + (sy + 0.25) / 2) / h;

      // Warm orange→amber gradient (top→bottom)
      const t  = ny;
      const bgR = Math.round(228 * (1-t) + 174 * t);
      const bgG = Math.round(110 * (1-t) +  70 * t);
      const bgB = Math.round( 50 * (1-t) +  24 * t);

      if (isBird(nx, ny)) {
        sr += 255; sg += 240; sb += 215; // warm cream-white
      } else {
        sr += bgR; sg += bgG; sb += bgB;
      }
    }
  }

  return [Math.round(sr/N), Math.round(sg/N), Math.round(sb/N)];
}

// ── Generate all sizes ─────────────────────────────────────────────
const SIZES  = [72, 96, 128, 144, 152, 192, 384, 512];
const outDir = path.join(__dirname, '..', 'public', 'icons');

fs.mkdirSync(outDir, { recursive: true });

for (const size of SIZES) {
  process.stdout.write(`  icon-${size}.png ... `);
  const buf = writePNG(size, size, getPixel);
  fs.writeFileSync(path.join(outDir, `icon-${size}.png`), buf);
  console.log(`${buf.length} bytes`);
}
console.log('\nDone! Icons saved to public/icons/');
