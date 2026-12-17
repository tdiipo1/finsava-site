import { ImageResponse } from "next/og";

export const alt = "Finsava: see when you can retire, and know what you can spend today";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "80px",
        }}
      >
        <span style={{ fontSize: "40px", fontWeight: 700 }}>Finsava</span>
        <div style={{ display: "flex", flexDirection: "column", fontSize: "66px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          <span>See when you can retire.</span>
          <span>Know what you can spend today.</span>
        </div>
        <span style={{ fontSize: "30px", color: "#a1a1aa" }}>All your accounts in one place. Free to use.</span>
      </div>
    ),
    { ...size },
  );
}
