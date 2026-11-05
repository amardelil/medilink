import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-mark";
import { siteConfig } from "@/lib/site";

export const alt = "MediLink: compassionate multi-specialty care in Addis Ababa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const fontData = await fetch(new URL("./assets/plus-jakarta-sans-latin-700-normal.woff", import.meta.url)).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, color: "#ffffff", fontFamily: "Jakarta", background: "linear-gradient(135deg, #2563eb 0%, #1e3a8a 100%)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <BrandMark size={84} inverted />
          <div style={{ display: "flex", fontSize: 56, fontWeight: 700 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", fontSize: 78, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, maxWidth: 940 }}>
          Healthcare that feels as caring as it is capable.
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 32 }}>
          <div style={{ display: "flex", padding: "14px 32px", borderRadius: 999, background: "#ffffff", color: "#2563eb", fontWeight: 700 }}>Book your visit online</div>
          <div style={{ display: "flex", opacity: 0.85 }}>Addis Ababa, Ethiopia</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Jakarta", data: fontData, weight: 700, style: "normal" }] },
  );
}