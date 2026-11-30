import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Branded share image (1200x630, PNG) used by every page.
// Swap the text mark for the real logo once the clean file arrives (public/brand/).
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#1b2a41",
        color: "#ffffff",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: "#f2791c" }} />
        <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>{site.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
          Know what your brand needs before you name a budget.
        </div>
        <div style={{ fontSize: 32, color: "#c9d3e3" }}>
          Three clear packages · “Starts from” prices · Quick enquiry
        </div>
      </div>
      <div style={{ display: "flex", height: 10, width: "100%" }}>
        <div style={{ flex: 3, background: "#1f6fd1" }} />
        <div style={{ flex: 1, background: "#f2791c" }} />
      </div>
    </div>,
    size,
  );
}
