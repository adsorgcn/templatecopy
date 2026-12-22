/**
 * Zero-dependency ISO/IEC 18004 QR matrix generator (Version 4-L, 33×33 modules,
 * up to 78 UTF-8 bytes — covers download and store URLs without external requests).
 * For inputs longer than 78 bytes, encodes the origin + path prefix up to 78 bytes.
 */

const SIZE = 33; // Version 4: 17 + 4 * 4 = 33
const DATA_BYTES = 80;
const EC_BYTES = 20;
// Format bits for Error Correction Level L (01) + Mask 0 (000), BCH + XOR 0x5412: 0b111011111000100
const FORMAT_L_MASK0 = 0x77c4;

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
{
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    EXP[i + 255] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
}

const gfMul = (a: number, b: number) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

const GEN = (() => {
  let poly = [1];
  for (let i = 0; i < EC_BYTES; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], EXP[i]);
    }
    poly = next;
  }
  return poly;
})();

function reedSolomon(data: Uint8Array): Uint8Array {
  const rem = new Uint8Array(EC_BYTES);
  for (const byte of data) {
    const factor = byte ^ rem[0];
    rem.copyWithin(0, 1);
    rem[EC_BYTES - 1] = 0;
    for (let j = 0; j < EC_BYTES; j++) {
      rem[j] ^= gfMul(GEN[j + 1], factor);
    }
  }
  return rem;
}

export interface QrMatrix {
  size: number;
  /** Compact SVG path drawing every dark module as a 1×1 unit square. */
  path: string;
}

export function encodeQrSvgPath(input: string): QrMatrix {
  const raw = new TextEncoder().encode(input).slice(0, 78);
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  // Byte mode indicator (0100) + 8-bit character count
  pushBits(0b0100, 4);
  pushBits(raw.length, 8);
  for (const b of raw) pushBits(b, 8);
  // Terminator up to 4 zero bits
  const maxBits = DATA_BYTES * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const data = new Uint8Array(DATA_BYTES);
  for (let i = 0; i < bits.length / 8; i++) {
    let byte = 0;
    for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i * 8 + b];
    data[i] = byte;
  }
  const pads = [0xec, 0x11];
  for (let i = bits.length / 8, p = 0; i < DATA_BYTES; i++, p++) {
    data[i] = pads[p & 1];
  }

  const ec = reedSolomon(data);
  const codewords = new Uint8Array(DATA_BYTES + EC_BYTES);
  codewords.set(data, 0);
  codewords.set(ec, DATA_BYTES);

  const grid = Array.from({ length: SIZE }, () => new Int8Array(SIZE));
  const reserved = Array.from({ length: SIZE }, () => new Uint8Array(SIZE));

  const setModule = (r: number, c: number, dark: boolean) => {
    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) return;
    grid[r][c] = dark ? 1 : 0;
    reserved[r][c] = 1;
  };

  const placeFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onRing = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setModule(top + dr, left + dc, inOuter && (onRing || inCore));
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, SIZE - 7);
  placeFinder(SIZE - 7, 0);

  // Alignment pattern for Version 4 at center (24, 24)
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const d = Math.max(Math.abs(dr), Math.abs(dc));
      setModule(24 + dr, 24 + dc, d === 2 || d === 0);
    }
  }

  // Timing patterns
  for (let i = 8; i < SIZE - 8; i++) {
    if (!reserved[6][i]) setModule(6, i, i % 2 === 0);
    if (!reserved[i][6]) setModule(i, 6, i % 2 === 0);
  }

  // Dark module & reserve format information slots
  setModule(SIZE - 8, 8, true);
  for (let i = 0; i < 9; i++) {
    if (!reserved[8][i]) reserved[8][i] = 1;
    if (!reserved[i][8]) reserved[i][8] = 1;
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][SIZE - 1 - i] = 1;
    reserved[SIZE - 1 - i][8] = 1;
  }

  // Place data + EC bits in two-column upward/downward zigzag with Mask 0: (r + c) % 2 === 0
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let upward = true;
  for (let right = SIZE - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5; // Skip vertical timing column
    for (let step = 0; step < SIZE; step++) {
      const r = upward ? SIZE - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = right - dc;
        if (reserved[r][c]) continue;
        let bit = 0;
        if (bitIdx < totalBits) {
          bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
        }
        if ((r + c) % 2 === 0) bit ^= 1;
        grid[r][c] = bit;
      }
    }
    upward = !upward;
  }

  // Write 15-bit format string (MSB = bit 14, LSB = bit 0)
  const fmtBit = (i: number) => ((FORMAT_L_MASK0 >> i) & 1) === 1;
  const topLeftCols = [0, 1, 2, 3, 4, 5, 7, 8];
  for (let i = 0; i < 8; i++) grid[8][topLeftCols[i]] = fmtBit(14 - i) ? 1 : 0;
  const topLeftRows = [7, 5, 4, 3, 2, 1, 0];
  for (let i = 0; i < 7; i++) grid[topLeftRows[i]][8] = fmtBit(6 - i) ? 1 : 0;
  for (let i = 0; i < 7; i++) grid[SIZE - 1 - i][8] = fmtBit(14 - i) ? 1 : 0;
  for (let i = 0; i < 8; i++) grid[8][SIZE - 8 + i] = fmtBit(7 - i) ? 1 : 0;

  // Merge contiguous horizontal dark runs into crisp SVG subpaths
  const parts: string[] = [];
  for (let r = 0; r < SIZE; r++) {
    let c = 0;
    while (c < SIZE) {
      if (grid[r][c] === 1) {
        let end = c + 1;
        while (end < SIZE && grid[r][end] === 1) end++;
        parts.push(`M${c} ${r}h${end - c}v1H${c}Z`);
        c = end;
      } else {
        c++;
      }
    }
  }

  return { size: SIZE, path: parts.join('') };
}
