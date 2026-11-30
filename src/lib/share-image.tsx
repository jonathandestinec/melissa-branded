import "server-only";
/* eslint-disable @next/next/no-img-element -- ImageResponse (satori) needs plain <img>. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * Branded share image (1200x630, PNG). Matches the "Share image" board on the design
 * canvas: white ground, headline, the three package photo shapes.
 * Every page gets one: add an opengraph-image.tsx + twitter-image.tsx next to a new page
 * and call renderShareImage("<that page's headline>").
 */
export const shareImageSize = { width: 1200, height: 630 };

async function photo(name: string) {
  const buf = await readFile(join(process.cwd(), "public/photos", name));
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

async function serif(text: string) {
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400&text=" +
      encodeURIComponent(text),
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\)/)?.[1];
  return url ? fetch(url).then((r) => r.arrayBuffer()) : null;
}

export async function renderShareImage(
  headline = "See what your brand needs, and what it starts from",
) {
  const [a, b, c, font] = await Promise.all([
    photo("cards-orange.jpg"),
    photo("process-chart.jpg"),
    photo("desk-card.jpg"),
    serif(headline).catch(() => null),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
        color: "#16213a",
        padding: "56px 0 0 64px",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, fontWeight: 600 }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            background: "#16213a",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "flex-end",
            padding: 5,
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 2, background: "#ef6c1a" }} />
        </div>
        {site.name}
      </div>
      <div
        style={{
          marginTop: 40,
          fontSize: 64,
          lineHeight: 1.05,
          letterSpacing: -1.5,
          maxWidth: 840,
          fontFamily: font ? "Serif" : "serif",
        }}
      >
        {headline}
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 40 }}>
        <img
          src={a}
          width={220}
          height={220}
          style={{ borderRadius: 110, objectFit: "cover" }}
          alt=""
        />
        <img
          src={b}
          width={280}
          height={220}
          style={{ borderRadius: 24, objectFit: "cover" }}
          alt=""
        />
        <img
          src={c}
          width={600}
          height={220}
          style={{ borderRadius: "24px 0 0 24px", objectFit: "cover" }}
          alt=""
        />
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: font ? [{ name: "Serif", data: font, weight: 400, style: "normal" }] : [],
    },
  );
}
