/* ==========================================================================
   ZX Launcher Web — Zero-Dependency ISO/IEC 18004 QR Code SVG Generator
   Byte mode • Error Correction Level L • Versions 1..14 (up to 458 UTF-8 bytes)
   Ports ZxQrCodeGenerator.kt 1:1 for offline ZX Preset Recipe sharing.
   ========================================================================== */

const VERSION_SPECS = [
  { v: 1, total: 26, ec: 7, g1b: 1, g1d: 19, g2b: 0, g2d: 0, align: [] },
  { v: 2, total: 44, ec: 10, g1b: 1, g1d: 34, g2b: 0, g2d: 0, align: [6, 18] },
  { v: 3, total: 70, ec: 15, g1b: 1, g1d: 55, g2b: 0, g2d: 0, align: [6, 22] },
  { v: 4, total: 100, ec: 20, g1b: 1, g1d: 80, g2b: 0, g2d: 0, align: [6, 26] },
  { v: 5, total: 134, ec: 26, g1b: 1, g1d: 108, g2b: 0, g2d: 0, align: [6, 30] },
  { v: 6, total: 172, ec: 18, g1b: 2, g1d: 68, g2b: 0, g2d: 0, align: [6, 34] },
  { v: 7, total: 196, ec: 20, g1b: 2, g1d: 78, g2b: 0, g2d: 0, align: [6, 22, 38] },
  { v: 8, total: 242, ec: 24, g1b: 2, g1d: 97, g2b: 0, g2d: 0, align: [6, 24, 42] },
  { v: 9, total: 292, ec: 30, g1b: 2, g1d: 116, g2b: 0, g2d: 0, align: [6, 26, 46] },
  { v: 10, total: 346, ec: 18, g1b: 2, g1d: 68, g2b: 2, g2d: 69, align: [6, 28, 50] },
  { v: 11, total: 404, ec: 20, g1b: 4, g1d: 81, g2b: 0, g2d: 0, align: [6, 30, 54] },
  { v: 12, total: 466, ec: 24, g1b: 2, g1d: 92, g2b: 2, g2d: 93, align: [6, 32, 58] },
  { v: 13, total: 532, ec: 26, g1b: 4, g1d: 107, g2b: 0, g2d: 0, align: [6, 34, 62] },
  { v: 14, total: 581, ec: 30, g1b: 3, g1d: 115, g2b: 1, g2d: 116, align: [6, 26, 46, 66] }
];

export const MAX_QR_UTF8_BYTES = 458;

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGenerator(degree) {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data, ecLen) {
  const gen = rsGenerator(ecLen);
  const rem = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    rem.copyWithin(0, 1);
    rem[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) {
        rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return rem;
}

function selectVersion(byteLen) {
  for (const spec of VERSION_SPECS) {
    const dataTotal = spec.g1b * spec.g1d + spec.g2b * spec.g2d;
    const countBits = spec.v <= 9 ? 8 : 16;
    if (4 + countBits + byteLen * 8 <= dataTotal * 8) return spec;
  }
  return null;
}

function buildDataCodewords(payload, spec) {
  const totalData = spec.g1b * spec.g1d + spec.g2b * spec.g2d;
  const totalBits = totalData * 8;
  const bits = [];
  const push = (val, count) => {
    for (let i = count - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };

  push(0b0100, 4); // Byte mode
  push(payload.length, spec.v <= 9 ? 8 : 16);
  for (const b of payload) push(b, 8);
  const term = Math.min(4, totalBits - bits.length);
  for (let i = 0; i < term; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const out = new Uint8Array(totalData);
  const byteLen = bits.length / 8;
  for (let i = 0; i < byteLen; i++) {
    let val = 0;
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i * 8 + b];
    out[i] = val;
  }
  let padToggle = 0;
  for (let i = byteLen; i < totalData; i++) {
    out[i] = padToggle === 0 ? 0xec : 0x11;
    padToggle ^= 1;
  }
  return out;
}

function interleave(dataCodewords, spec) {
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let i = 0; i < spec.g1b; i++) {
    const blk = dataCodewords.subarray(offset, offset + spec.g1d);
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, spec.ec));
    offset += spec.g1d;
  }
  for (let i = 0; i < spec.g2b; i++) {
    const blk = dataCodewords.subarray(offset, offset + spec.g2d);
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, spec.ec));
    offset += spec.g2d;
  }
  const result = [];
  const maxData = Math.max(spec.g1d, spec.g2d);
  for (let i = 0; i < maxData; i++) {
    for (const blk of dataBlocks) if (i < blk.length) result.push(blk[i]);
  }
  for (let i = 0; i < spec.ec; i++) {
    for (const blk of ecBlocks) result.push(blk[i]);
  }
  return new Uint8Array(result);
}

function drawFinder(size, cx, cy, modules, isFunc) {
  for (let dy = -4; dy <= 4; dy++) {
    for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx;
      const y = cy + dy;
      if (x < 0 || y < 0 || x >= size || y >= size) continue;
      const dist = Math.max(Math.abs(dx), Math.abs(dy));
      const idx = y * size + x;
      modules[idx] = dist !== 2 && dist !== 4 ? 1 : 0;
      isFunc[idx] = 1;
    }
  }
}

function drawFormatBits(size, mask, modules, isFunc) {
  const setFunc = (x, y, dark) => {
    const idx = y * size + x;
    modules[idx] = dark ? 1 : 0;
    isFunc[idx] = 1;
  };
  const data = (0b01 << 3) | (mask & 7); // EC Level L = 01
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const bits = ((data << 10) | rem) ^ 0x5412;

  for (let i = 0; i <= 5; i++) setFunc(8, i, ((bits >>> i) & 1) !== 0);
  setFunc(8, 7, ((bits >>> 6) & 1) !== 0);
  setFunc(8, 8, ((bits >>> 7) & 1) !== 0);
  setFunc(7, 8, ((bits >>> 8) & 1) !== 0);
  for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((bits >>> i) & 1) !== 0);

  for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, ((bits >>> i) & 1) !== 0);
  for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, ((bits >>> i) & 1) !== 0);
  setFunc(8, size - 8, true);
}

function drawFunctionPatterns(size, spec, modules, isFunc) {
  const setFunc = (x, y, dark) => {
    const idx = y * size + x;
    modules[idx] = dark ? 1 : 0;
    isFunc[idx] = 1;
  };

  for (let i = 0; i < size; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }
  drawFinder(size, 3, 3, modules, isFunc);
  drawFinder(size, size - 4, 3, modules, isFunc);
  drawFinder(size, 3, size - 4, modules, isFunc);

  const centers = spec.align;
  for (let i = 0; i < centers.length; i++) {
    for (let j = 0; j < centers.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === centers.length - 1) || (i === centers.length - 1 && j === 0)) continue;
      const cx = centers[i];
      const cy = centers[j];
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          setFunc(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        }
      }
    }
  }

  drawFormatBits(size, 0, modules, isFunc);

  if (spec.v >= 7) {
    let rem = spec.v;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    const bits = (spec.v << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >>> i) & 1) !== 0;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFunc(a, b, dark);
      setFunc(b, a, dark);
    }
  }
}

function placeDataBits(size, codewords, modules, isFunc) {
  let bitIndex = 0;
  const totalBits = codewords.length * 8;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        const idx = y * size + x;
        if (!isFunc[idx] && bitIndex < totalBits) {
          modules[idx] = (codewords[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1;
          bitIndex++;
        }
      }
    }
  }
}

function maskBit(mask, x, y) {
  switch (mask) {
    case 0: return (x + y) % 2 === 0;
    case 1: return y % 2 === 0;
    case 2: return x % 3 === 0;
    case 3: return (x + y) % 3 === 0;
    case 4: return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0;
    case 5: return ((x * y) % 2) + ((x * y) % 3) === 0;
    case 6: return (((x * y) % 2) + ((x * y) % 3)) % 2 === 0;
    default: return (((x + y) % 2) + ((x * y) % 3)) % 2 === 0;
  }
}

function computePenalty(size, m) {
  let score = 0;
  // Rule 1: runs of 5+
  for (let r = 0; r < size; r++) {
    let runColor = m[r * size];
    let runLen = 1;
    for (let c = 1; c < size; c++) {
      const v = m[r * size + c];
      if (v === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5);
        runColor = v;
        runLen = 1;
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5);
  }
  for (let c = 0; c < size; c++) {
    let runColor = m[c];
    let runLen = 1;
    for (let r = 1; r < size; r++) {
      const v = m[r * size + c];
      if (v === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5);
        runColor = v;
        runLen = 1;
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5);
  }
  // Rule 2: 2x2 blocks
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = m[r * size + c];
      if (v === m[r * size + c + 1] && v === m[(r + 1) * size + c] && v === m[(r + 1) * size + c + 1]) {
        score += 3;
      }
    }
  }
  // Rule 4: dark ratio
  let dark = 0;
  for (let i = 0; i < m.length; i++) dark += m[i];
  const pct = (dark * 100) / m.length;
  score += Math.floor(Math.abs(pct - 50) / 5) * 10;
  return score;
}

export function encodeQr(text) {
  const payload = new TextEncoder().encode(String(text ?? ""));
  if (payload.length === 0 || payload.length > MAX_QR_UTF8_BYTES) return null;
  const spec = selectVersion(payload.length);
  if (!spec) return null;

  const dataCw = buildDataCodewords(payload, spec);
  const finalCw = interleave(dataCw, spec);
  const size = spec.v * 4 + 17;
  const base = new Uint8Array(size * size);
  const isFunc = new Uint8Array(size * size);

  drawFunctionPatterns(size, spec, base, isFunc);
  placeDataBits(size, finalCw, base, isFunc);

  let bestPenalty = Infinity;
  let bestModules = base;
  for (let mask = 0; mask < 8; mask++) {
    const cand = base.slice();
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const idx = y * size + x;
        if (!isFunc[idx] && maskBit(mask, x, y)) cand[idx] ^= 1;
      }
    }
    drawFormatBits(size, mask, cand, isFunc);
    const p = computePenalty(size, cand);
    if (p < bestPenalty) {
      bestPenalty = p;
      bestModules = cand;
    }
  }
  return { size, version: spec.v, modules: bestModules };
}

function escapeXmlAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function renderQrSvg(text, { label = "QR Code", margin = 4 } = {}) {
  const qr = encodeQr(text);
  if (!qr) return "";
  const total = qr.size + margin * 2;
  const cmds = [];
  for (let y = 0; y < qr.size; y++) {
    for (let x = 0; x < qr.size; x++) {
      if (qr.modules[y * qr.size + x]) {
        cmds.push(`M${x + margin},${y + margin}h1v1h-1z`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="${escapeXmlAttr(label)}" shape-rendering="crispEdges"><path fill="currentColor" d="${cmds.join("")}"/></svg>`;
}
