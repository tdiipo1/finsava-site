import { ImageResponse } from "next/og";
import { OG, ogFonts, ogMark } from "./og-brand";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface BlogOgProps {
  title: string;
  category?: string;
  readTime?: string;
}

export async function blogOgImage({ title, category = "Blog", readTime }: BlogOgProps) {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          backgroundImage: OG.sky,
          padding: "80px",
          position: "relative",
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        {/* Top: brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <img src={await ogMark()} alt="Finsava" width={96} height={96} />
          <span
            style={{
              fontSize: "26px",
              color: OG.deep,
              fontWeight: 500,
            }}
          >
            {category}
          </span>
        </div>

        {/* Middle: title */}
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            marginTop: "60px",
            marginBottom: "60px",
          }}
        >
          <span
            style={{
              fontSize: title.length > 80 ? "52px" : "62px",
              fontWeight: 600,
              color: OG.ink,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </span>
        </div>

        {/* Bottom: meta + tagline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: "20px",
              color: OG.deep,
            }}
          >
            {readTime ? `${readTime} read` : "finsava.com"}
          </span>
          <span
            style={{
              fontSize: "20px",
              color: OG.deep,
            }}
          >
            Your money. Your intelligence. Your rules.
          </span>
        </div>

        {/* Bottom accent bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "10px", backgroundColor: OG.deep }} />
      </div>
    ),
    { ...ogSize, fonts: await ogFonts() },
  );
}
