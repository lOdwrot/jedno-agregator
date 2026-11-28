/**
 * Renders the premium sleeves (koszulki) of "Walka o duszę" to `public/soul/sleeves/<id>.webp`.
 *   PW_CHROMIUM_PATH=/opt/pw-browsers/chromium npm run soul-sleeves [ids…]
 * The display font is embedded into each SVG (an SVG drawn as an image can't load web fonts).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { SLEEVE_ART } from "./sleeveArt";

const OUT = resolve(import.meta.dirname, "../../public/soul/sleeves");
const FONTS = resolve(
  import.meta.dirname,
  "../../node_modules/@fontsource-variable/bricolage-grotesque/files",
);
const W = 500;
const H = 700;

const face = (file: string) =>
  `@font-face{font-family:"Bricolage Grotesque";font-weight:200 800;src:url(data:font/woff2;base64,${readFileSync(`${FONTS}/${file}`).toString("base64")}) format("woff2")}`;
const style = `<style>${face("bricolage-grotesque-latin-standard-normal.woff2")}${face("bricolage-grotesque-latin-ext-standard-normal.woff2")}</style>`;

const only = process.argv.slice(2);
const ids = Object.keys(SLEEVE_ART).filter((id) => !only.length || only.includes(id));
const browser = await chromium.launch(
  process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
);
const page = await browser.newPage();
await page.setContent("<html><body></body></html>");
mkdirSync(OUT, { recursive: true });

for (const id of ids) {
  const svg = SLEEVE_ART[id]!().replace(/(<svg[^>]*>)/, `$1${style}`);
  const data = await page.evaluate(
    async ({ svg, w, h }) => {
      const img = new Image();
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      await img.decode();
      // give the embedded font a moment, then draw
      await new Promise((r) => setTimeout(r, 150));
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      c.getContext("2d")!.drawImage(img, 0, 0, w, h);
      return c.toDataURL("image/webp", 0.85).split(",")[1]!;
    },
    { svg, w: W, h: H },
  );
  writeFileSync(`${OUT}/${id}.webp`, Buffer.from(data, "base64"));
}
console.log(`rendered ${ids.length} sleeves`);
await browser.close();
