import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Share cards take the logo's greens, never the interface blue. */
export const OG = { sky: "linear-gradient(#e3f0eb, #a9d1c2)", deep: "#0c5247", fold: "#17654f", mid: "#47907c", light: "#6dbba3", ink: "#020817" };

const font = (weight: 500 | 600) => readFile(join(process.cwd(), `src/assets/PlusJakartaSans-${weight}.ttf`));

export async function ogFonts() {
  const [medium, semibold] = await Promise.all([font(500), font(600)]);
  return [
    { name: "Plus Jakarta Sans", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "Plus Jakarta Sans", data: semibold, weight: 600 as const, style: "normal" as const },
  ];
}

const svg = (markup: string) => "data:image/svg+xml;base64," + Buffer.from(markup).toString("base64");

/** The logo, in its light-mode greens. */
export const ogMark = async () => svg(await readFile(join(process.cwd(), "public/favicon.svg"), "utf8"));

/** The home page's hills with the sun up behind them. */
export const ogHills = svg(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 300" width="1200" height="300">
    <g fill="#fff"><circle cx="905" cy="140" r="138" opacity=".28"/><circle cx="905" cy="140" r="102" opacity=".34"/><circle cx="905" cy="140" r="68"/></g>
    <path fill="${OG.light}" d="M0 210C130 150 250 150 390 190S640 230 780 180 1040 130 1200 190V300H0Z"/>
    <path fill="${OG.mid}" d="M0 240C160 200 300 250 450 236S720 180 880 214 1090 250 1200 220V300H0Z"/>
    <path fill="${OG.fold}" d="M0 256C180 290 330 236 520 256S860 290 1200 250V300H0Z"/>
    <path fill="${OG.deep}" d="M0 284C240 270 420 296 640 280S980 270 1200 286V300H0Z"/>
  </svg>`,
);
