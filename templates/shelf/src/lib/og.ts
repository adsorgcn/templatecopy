// Share images for products, drawn from the same pottery drawings and turned
// into PNG at build time with sharp. Text is outlined in the site's own fonts
// (see outline.ts). If sharp is not installed the site still builds; products
// then share the default /og.png.
import { drawPot, CLAY_COLOR, type Clay, type Form, type GlazeColors } from './pottery';
import { typesetter } from './outline';

let sharpPromise: Promise<((input: Buffer) => { png: () => { toBuffer: () => Promise<Buffer> } }) | null> | null = null;

export function loadSharp() {
  sharpPromise ??= import('sharp').then((m) => m.default as never).catch(() => null);
  return sharpPromise;
}

/** CSS variables → plain colours, because image renderers do not read CSS. */
function solid(svg: string, g: GlazeColors, clay: string) {
  return svg
    .replaceAll('var(--ge)', g.edge)
    .replaceAll('var(--gi)', g.inside)
    .replaceAll('var(--g)', g.color)
    .replaceAll('var(--he)', g.edge)
    .replaceAll('var(--hi)', g.inside)
    .replaceAll('var(--h)', g.color)
    .replaceAll('var(--c)', clay)
    .replaceAll('var(--font-sans)', 'Arial, Helvetica, sans-serif')
    .replaceAll('currentColor', '#2A1D15');
}

export async function productCard(o: {
  title: string;
  price: string;
  form: Form;
  glaze: GlazeColors & { name: string };
  clay: string;
  seed: string;
  dims: { height: number; width: number };
  brand: string;
}) {
  const t = await typesetter();
  const clay = CLAY_COLOR[o.clay as Clay] ?? o.clay;
  const place = (svg: string, x: number, y: number, size: number) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${size}" height="${size}" `);
  const front = place(solid(drawPot({ form: o.form, uid: 'ogf', seed: o.seed, dims: o.dims, grain: false }, true), o.glaze, clay), 10, -10, 620);
  const section = place(t.outline(solid(drawPot({ form: o.form, uid: 'ogs', view: 'section', dims: o.dims }, true), o.glaze, clay)), 700, 200, 330);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F2ECE3"/>
  <rect width="630" height="630" fill="#E7DDCF"/>
  ${front}
  ${t.text(o.title, 690, 120, 64, { serif: true, weight: 500, tracking: -0.025, fill: '#2A1D15', maxWidth: 460 })}
  ${t.text(`${o.price} · ${o.glaze.name}`, 692, 178, 26, { fill: '#9E421C', maxWidth: 458 })}
  ${t.text(o.brand.toUpperCase(), 1150, 585, 18, { weight: 600, tracking: 0.16, anchor: 'end', fill: '#665040' })}
  ${section}
</svg>`;
}
