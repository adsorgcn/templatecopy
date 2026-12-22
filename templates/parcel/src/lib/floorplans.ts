/**
 * Parametric architectural floorplan geometries for Cornerstone properties.
 * Coordinates live in a 560x440 survey sheet viewBox; the interior envelope
 * occupies x:[110..450], y:[80..350] so the surrounding margin holds the
 * dimension ticks and the rotating true-azimuth sun-path compass ring.
 */
import type { floorplanArchetypes } from '../content.config';

export type FloorplanArchetype = (typeof floorplanArchetypes)[number];

export interface PlanRoom {
  id: string;
  label: string;
  dims: string;
  x: number;
  y: number;
  w: number;
  h: number;
  outdoor?: boolean;
}

export interface PlanWindow {
  id: string;
  /** Outward wall direction in plan coordinates: top (0° rel), right (+90°), bottom (+180°), left (-90°) */
  wall: 'top' | 'right' | 'bottom' | 'left';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  roomId: string;
  roomName: string;
}

export interface PlanDoor {
  /** Hinge x, y and arc endpoint + sweep */
  hx: number;
  hy: number;
  lx: number;
  ly: number;
  ax: number;
  ay: number;
}

export interface FloorplanSpec {
  id: FloorplanArchetype;
  typology: string;
  widthLabel: string;
  depthLabel: string;
  envelope: { x: number; y: number; w: number; h: number };
  rooms: PlanRoom[];
  windows: PlanWindow[];
  doors: PlanDoor[];
  columns?: { x: number; y: number }[];
}

export const FLOORPLANS: Record<FloorplanArchetype, FloorplanSpec> = {
  'sawtooth-loft': {
    id: 'sawtooth-loft',
    typology: 'Corner Saw-Tooth Warehouse Loft',
    widthLabel: '13.20 m',
    depthLabel: '9.80 m',
    envelope: { x: 110, y: 84, w: 340, h: 256 },
    rooms: [
      { id: 'living', label: 'Living & Sawtooth Hall', dims: '7.4 × 5.6 m', x: 110, y: 84, w: 206, h: 152 },
      { id: 'balcony', label: 'Loggia Deck', dims: '4.6 × 1.8 m', x: 316, y: 84, w: 134, h: 64, outdoor: true },
      { id: 'kitchen', label: 'Galley & Dining', dims: '4.6 × 3.8 m', x: 316, y: 148, w: 134, h: 88 },
      { id: 'primary', label: 'Primary Suite', dims: '4.8 × 4.0 m', x: 110, y: 236, w: 142, h: 104 },
      { id: 'study', label: 'Bedroom 2 / Studio', dims: '3.9 × 4.0 m', x: 252, y: 236, w: 112, h: 104 },
      { id: 'bath', label: 'Bath & Utility', dims: '2.9 × 4.0 m', x: 364, y: 236, w: 86, h: 104 },
    ],
    windows: [
      { id: 'w1', wall: 'top', x1: 132, y1: 84, x2: 208, y2: 84, roomId: 'living', roomName: 'Living & Sawtooth Hall' },
      { id: 'w2', wall: 'top', x1: 224, y1: 84, x2: 298, y2: 84, roomId: 'living', roomName: 'Living & Sawtooth Hall' },
      { id: 'w3', wall: 'top', x1: 332, y1: 84, x2: 432, y2: 84, roomId: 'balcony', roomName: 'Loggia Deck' },
      { id: 'w4', wall: 'right', x1: 450, y1: 162, x2: 450, y2: 222, roomId: 'kitchen', roomName: 'Galley & Dining' },
      { id: 'w5', wall: 'left', x1: 110, y1: 112, x2: 110, y2: 196, roomId: 'living', roomName: 'Living & Sawtooth Hall' },
      { id: 'w6', wall: 'bottom', x1: 134, y1: 340, x2: 214, y2: 340, roomId: 'primary', roomName: 'Primary Suite' },
      { id: 'w7', wall: 'bottom', x1: 274, y1: 340, x2: 340, y2: 340, roomId: 'study', roomName: 'Bedroom 2 / Studio' },
    ],
    doors: [
      { hx: 316, hy: 110, lx: 316, ly: 134, ax: 292, ay: 110 },
      { hx: 202, hy: 236, lx: 226, ly: 236, ax: 202, ay: 260 },
      { hx: 282, hy: 236, lx: 306, ly: 236, ax: 282, ay: 260 },
      { hx: 382, hy: 236, lx: 404, ly: 236, ax: 382, ay: 258 },
    ],
    columns: [
      { x: 214, y: 160 },
      { x: 316, y: 160 },
    ],
  },

  'garden-maisonette': {
    id: 'garden-maisonette',
    typology: 'Limestone Garden Maisonette',
    widthLabel: '12.60 m',
    depthLabel: '13.40 m',
    envelope: { x: 116, y: 80, w: 328, h: 264 },
    rooms: [
      { id: 'garden', label: 'Walled Garden Court', dims: '12.6 × 3.0 m', x: 116, y: 80, w: 328, h: 66, outdoor: true },
      { id: 'drawing', label: 'Garden Drawing Room', dims: '6.8 × 4.6 m', x: 116, y: 146, w: 184, h: 102 },
      { id: 'dining', label: 'Kitchen & Limestone Table', dims: '5.8 × 4.6 m', x: 300, y: 146, w: 144, h: 102 },
      { id: 'bed1', label: 'Principal Bedroom', dims: '4.6 × 4.2 m', x: 116, y: 248, w: 122, h: 96 },
      { id: 'bed2', label: 'Bedroom 2', dims: '4.0 × 4.2 m', x: 238, y: 248, w: 108, h: 96 },
      { id: 'bed3', label: 'Study & Bath Hall', dims: '4.0 × 4.2 m', x: 346, y: 248, w: 98, h: 96 },
    ],
    windows: [
      { id: 'w1', wall: 'top', x1: 140, y1: 146, x2: 276, y2: 146, roomId: 'drawing', roomName: 'Garden Drawing Room' },
      { id: 'w2', wall: 'top', x1: 318, y1: 146, x2: 422, y2: 146, roomId: 'dining', roomName: 'Kitchen & Limestone Table' },
      { id: 'w3', wall: 'top', x1: 138, y1: 80, x2: 420, y2: 80, roomId: 'garden', roomName: 'Walled Garden Court' },
      { id: 'w4', wall: 'bottom', x1: 138, y1: 344, x2: 214, y2: 344, roomId: 'bed1', roomName: 'Principal Bedroom' },
      { id: 'w5', wall: 'bottom', x1: 258, y1: 344, x2: 326, y2: 344, roomId: 'bed2', roomName: 'Bedroom 2' },
    ],
    doors: [
      { hx: 300, hy: 184, lx: 300, ly: 210, ax: 274, ay: 184 },
      { hx: 186, hy: 248, lx: 210, ly: 248, ax: 186, ay: 272 },
      { hx: 266, hy: 248, lx: 290, ly: 248, ax: 266, ay: 272 },
      { hx: 364, hy: 248, lx: 388, ly: 248, ax: 364, ay: 272 },
    ],
  },

  'corner-duplex': {
    id: 'corner-duplex',
    typology: 'Cantilevered Corner Loggia Duplex',
    widthLabel: '11.80 m',
    depthLabel: '9.90 m',
    envelope: { x: 118, y: 86, w: 324, h: 252 },
    rooms: [
      { id: 'loggia', label: 'Corner Loggia', dims: '4.2 × 2.4 m', x: 118, y: 86, w: 118, h: 72, outdoor: true },
      { id: 'living', label: 'Double-Aspect Living', dims: '7.6 × 5.2 m', x: 236, y: 86, w: 206, h: 146 },
      { id: 'kitchen', label: 'Open Dining & Stair', dims: '4.2 × 3.8 m', x: 118, y: 158, w: 118, h: 92 },
      { id: 'suite1', label: 'Upper Suite 01', dims: '5.6 × 4.0 m', x: 118, y: 250, w: 154, h: 88 },
      { id: 'suite2', label: 'Suite 02 & Wetroom', dims: '6.2 × 4.4 m', x: 272, y: 232, w: 170, h: 106 },
    ],
    windows: [
      { id: 'w1', wall: 'top', x1: 128, y1: 86, x2: 224, y2: 86, roomId: 'loggia', roomName: 'Corner Loggia' },
      { id: 'w2', wall: 'top', x1: 256, y1: 86, x2: 420, y2: 86, roomId: 'living', roomName: 'Double-Aspect Living' },
      { id: 'w3', wall: 'right', x1: 442, y1: 108, x2: 442, y2: 214, roomId: 'living', roomName: 'Double-Aspect Living' },
      { id: 'w4', wall: 'left', x1: 118, y1: 174, x2: 118, y2: 234, roomId: 'kitchen', roomName: 'Open Dining & Stair' },
      { id: 'w5', wall: 'right', x1: 442, y1: 252, x2: 442, y2: 318, roomId: 'suite2', roomName: 'Suite 02 & Wetroom' },
      { id: 'w6', wall: 'bottom', x1: 142, y1: 338, x2: 244, y2: 338, roomId: 'suite1', roomName: 'Upper Suite 01' },
    ],
    doors: [
      { hx: 236, hy: 114, lx: 236, ly: 138, ax: 260, ay: 114 },
      { hx: 204, hy: 250, lx: 228, ly: 250, ax: 204, ay: 274 },
      { hx: 306, hy: 232, lx: 330, ly: 232, ax: 306, ay: 256 },
    ],
  },

  'through-apartment': {
    id: 'through-apartment',
    typology: 'Dual-Aspect Through-Floor Apartment',
    widthLabel: '10.60 m',
    depthLabel: '9.20 m',
    envelope: { x: 126, y: 88, w: 308, h: 248 },
    rooms: [
      { id: 'reception', label: 'Clerestory Reception', dims: '6.2 × 4.8 m', x: 126, y: 88, w: 184, h: 132 },
      { id: 'kitchen', label: 'Eat-In Kitchen', dims: '4.4 × 4.8 m', x: 310, y: 88, w: 124, h: 132 },
      { id: 'bed1', label: 'Quiet Courtyard Bedroom', dims: '4.8 × 4.1 m', x: 126, y: 220, w: 142, h: 116 },
      { id: 'bed2', label: 'Library / Bedroom 2', dims: '3.6 × 4.1 m', x: 268, y: 220, w: 98, h: 116 },
      { id: 'bath', label: 'Bath & Hall', dims: '2.2 × 4.1 m', x: 366, y: 220, w: 68, h: 116 },
    ],
    windows: [
      { id: 'w1', wall: 'top', x1: 148, y1: 88, x2: 288, y2: 88, roomId: 'reception', roomName: 'Clerestory Reception' },
      { id: 'w2', wall: 'top', x1: 330, y1: 88, x2: 414, y2: 88, roomId: 'kitchen', roomName: 'Eat-In Kitchen' },
      { id: 'w3', wall: 'left', x1: 126, y1: 118, x2: 126, y2: 194, roomId: 'reception', roomName: 'Clerestory Reception' },
      { id: 'w4', wall: 'bottom', x1: 148, y1: 336, x2: 244, y2: 336, roomId: 'bed1', roomName: 'Quiet Courtyard Bedroom' },
      { id: 'w5', wall: 'bottom', x1: 286, y1: 336, x2: 348, y2: 336, roomId: 'bed2', roomName: 'Library / Bedroom 2' },
    ],
    doors: [
      { hx: 310, hy: 158, lx: 310, ly: 184, ax: 284, ay: 158 },
      { hx: 210, hy: 220, lx: 234, ly: 220, ax: 210, ay: 244 },
      { hx: 292, hy: 220, lx: 316, ly: 220, ax: 292, ay: 244 },
      { hx: 382, hy: 220, lx: 404, ly: 220, ax: 382, ay: 242 },
    ],
  },

  'terrace-lateral': {
    id: 'terrace-lateral',
    typology: 'Top-Floor Setback Terrace Lateral',
    widthLabel: '12.20 m',
    depthLabel: '8.60 m',
    envelope: { x: 114, y: 90, w: 332, h: 244 },
    rooms: [
      { id: 'terrace', label: 'Full-Width Roof Terrace', dims: '12.2 × 2.2 m', x: 114, y: 90, w: 332, h: 58, outdoor: true },
      { id: 'living', label: 'Lateral Living & Hearth', dims: '7.4 × 4.4 m', x: 114, y: 148, w: 204, h: 102 },
      { id: 'kitchen', label: 'Skylit Kitchen', dims: '4.8 × 4.4 m', x: 318, y: 148, w: 128, h: 102 },
      { id: 'bedroom', label: 'Primary Bedroom Suite', dims: '6.8 × 3.4 m', x: 114, y: 250, w: 196, h: 84 },
      { id: 'dressing', label: 'Bath & Dressing Room', dims: '5.4 × 3.4 m', x: 310, y: 250, w: 136, h: 84 },
    ],
    windows: [
      { id: 'w1', wall: 'top', x1: 130, y1: 90, x2: 430, y2: 90, roomId: 'terrace', roomName: 'Full-Width Roof Terrace' },
      { id: 'w2', wall: 'top', x1: 136, y1: 148, x2: 294, y2: 148, roomId: 'living', roomName: 'Lateral Living & Hearth' },
      { id: 'w3', wall: 'top', x1: 336, y1: 148, x2: 426, y2: 148, roomId: 'kitchen', roomName: 'Skylit Kitchen' },
      { id: 'w4', wall: 'bottom', x1: 144, y1: 334, x2: 274, y2: 334, roomId: 'bedroom', roomName: 'Primary Bedroom Suite' },
    ],
    doors: [
      { hx: 318, hy: 192, lx: 318, ly: 216, ax: 294, ay: 192 },
      { hx: 244, hy: 250, lx: 268, ly: 250, ax: 244, ay: 274 },
      { hx: 310, hy: 278, lx: 310, ly: 302, ax: 334, ay: 278 },
    ],
  },

  'courtyard-mews': {
    id: 'courtyard-mews',
    typology: 'Brick & CLT Courtyard Mews House',
    widthLabel: '11.40 m',
    depthLabel: '12.60 m',
    envelope: { x: 118, y: 82, w: 324, h: 260 },
    rooms: [
      { id: 'kitchen', label: 'Front Kitchen & Bench', dims: '6.2 × 4.6 m', x: 118, y: 82, w: 184, h: 108 },
      { id: 'court', label: 'Lightwell Patio', dims: '5.2 × 4.6 m', x: 302, y: 82, w: 140, h: 108, outdoor: true },
      { id: 'living', label: 'Timber-Span Living Hall', dims: '11.4 × 3.8 m', x: 118, y: 190, w: 324, h: 74 },
      { id: 'bed1', label: 'Upper Bedroom 1', dims: '4.2 × 3.6 m', x: 118, y: 264, w: 114, h: 78 },
      { id: 'bed2', label: 'Upper Bedroom 2', dims: '3.8 × 3.6 m', x: 232, y: 264, w: 106, h: 78 },
      { id: 'bed3', label: 'Bedroom 3 & Bath', dims: '3.4 × 3.6 m', x: 338, y: 264, w: 104, h: 78 },
    ],
    windows: [
      { id: 'w1', wall: 'top', x1: 140, y1: 82, x2: 278, y2: 82, roomId: 'kitchen', roomName: 'Front Kitchen & Bench' },
      { id: 'w2', wall: 'top', x1: 318, y1: 82, x2: 426, y2: 82, roomId: 'court', roomName: 'Lightwell Patio' },
      { id: 'w3', wall: 'right', x1: 442, y1: 198, x2: 442, y2: 254, roomId: 'living', roomName: 'Timber-Span Living Hall' },
      { id: 'w4', wall: 'left', x1: 118, y1: 198, x2: 118, y2: 254, roomId: 'living', roomName: 'Timber-Span Living Hall' },
      { id: 'w5', wall: 'bottom', x1: 138, y1: 342, x2: 212, y2: 342, roomId: 'bed1', roomName: 'Upper Bedroom 1' },
      { id: 'w6', wall: 'bottom', x1: 250, y1: 342, x2: 320, y2: 342, roomId: 'bed2', roomName: 'Upper Bedroom 2' },
    ],
    doors: [
      { hx: 302, hy: 132, lx: 302, ly: 156, ax: 278, ay: 132 },
      { hx: 176, hy: 264, lx: 200, ly: 264, ax: 176, ay: 288 },
      { hx: 268, hy: 264, lx: 292, ly: 264, ax: 268, ay: 288 },
      { hx: 364, hy: 264, lx: 388, ly: 264, ax: 364, ay: 288 },
    ],
  },

  'atelier-studio': {
    id: 'atelier-studio',
    typology: 'Clear-Span Daylight Workshop & Studio',
    widthLabel: '15.00 m',
    depthLabel: '10.00 m',
    envelope: { x: 108, y: 84, w: 344, h: 256 },
    rooms: [
      { id: 'atelier', label: 'Clear-Span Work Floor', dims: '10.4 × 6.8 m', x: 108, y: 84, w: 236, h: 172 },
      { id: 'meeting', label: 'Pin-Up & Model Library', dims: '4.6 × 6.8 m', x: 344, y: 84, w: 108, h: 172 },
      { id: 'loading', label: 'Step-Free Loading Bay', dims: '5.2 × 3.2 m', x: 108, y: 256, w: 124, h: 84 },
      { id: 'pantry', label: 'Tea Galley & Shower WCs', dims: '9.8 × 3.2 m', x: 232, y: 256, w: 220, h: 84 },
    ],
    windows: [
      { id: 'w1', wall: 'top', x1: 128, y1: 84, x2: 224, y2: 84, roomId: 'atelier', roomName: 'Clear-Span Work Floor' },
      { id: 'w2', wall: 'top', x1: 238, y1: 84, x2: 326, y2: 84, roomId: 'atelier', roomName: 'Clear-Span Work Floor' },
      { id: 'w3', wall: 'top', x1: 358, y1: 84, x2: 436, y2: 84, roomId: 'meeting', roomName: 'Pin-Up & Model Library' },
      { id: 'w4', wall: 'right', x1: 452, y1: 112, x2: 452, y2: 228, roomId: 'meeting', roomName: 'Pin-Up & Model Library' },
      { id: 'w5', wall: 'left', x1: 108, y1: 112, x2: 108, y2: 228, roomId: 'atelier', roomName: 'Clear-Span Work Floor' },
    ],
    doors: [
      { hx: 344, hy: 184, lx: 344, ly: 212, ax: 316, ay: 184 },
      { hx: 162, hy: 256, lx: 190, ly: 256, ax: 162, ay: 284 },
      { hx: 274, hy: 256, lx: 300, ly: 256, ax: 274, ay: 282 },
    ],
    columns: [
      { x: 226, y: 170 },
      { x: 344, y: 170 },
    ],
  },
};
