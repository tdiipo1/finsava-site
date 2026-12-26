import { ImageResponse } from "next/og";
import { OG, ogFonts, ogMark, ogScene } from "@/lib/og-brand";

export const alt = "Finsava: will your lifestyle let you retire?";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", color: OG.ink, padding: "56px 72px", position: "relative", fontFamily: "Plus Jakarta Sans" }}>
        <img src={await ogScene()} alt="" width={1200} height={630} style={{ position: "absolute", left: 0, top: 0 }} />
        <img src={await ogMark()} alt="" width={120} height={120} style={{ marginLeft: -14 }} />
        <span style={{ marginTop: 22, fontSize: 72, fontWeight: 600, letterSpacing: "-0.04em" }}>Will your lifestyle let you retire?</span>
        <span style={{ marginTop: 14, fontSize: 30, fontWeight: 500, color: OG.ink }}>Retirement planning built on how you actually spend.</span>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
