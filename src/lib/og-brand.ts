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

/** The home page's scene, with the sun up. */
export const ogScene = async () => "data:image/jpeg;base64," + (await readFile(join(process.cwd(), "src/assets/share-scene.jpg"))).toString("base64");
