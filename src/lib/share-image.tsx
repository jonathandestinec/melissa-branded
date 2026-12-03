import "server-only";
/* eslint-disable @next/next/no-img-element -- ImageResponse (satori) needs plain <img>. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * Branded share image (1200x630, PNG). Matches the "Share image" board on the design
 * canvas: white ground, logo, headline, the three package photo shapes.
 * Every page gets one: add an opengraph-image.tsx + twitter-image.tsx next to a new page
 * and call renderShareImage("<that page's headline>").
 */
export const shareImageSize = { width: 1200, height: 630 };

async function dataUri(path: string, type: "jpeg" | "png") {
  const buf = await readFile(join(process.cwd(), "public", path));
  return `data:image/${type};base64,${buf.toString("base64")}`;
}

async function serif(text: string) {
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400&text=" +
      encodeURIComponent(text),
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\)/)?.[1];
  return url ? fetch(url).then((r) => r.arrayBuffer()) : null;
}

export async function renderShareImage(headline = "Your business, beautifully branded.") {
  const [logo, a, b, c, font] = await Promise.all([
    dataUri("brand/logo-mark.png", "png"),
    dataUri("work/birthday-towels.jpg", "jpeg"),
    dataUri("work/hand-fans.jpg", "jpeg"),
    dataUri("work/gift-boxes.jpg", "jpeg"),
    serif(headline).catch(() => null),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#f2eee6",
        color: "#1f1d1b",
        padding: "56px 0 0 64px",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, fontWeight: 600 }}
      >
        <img src={logo} width={52} height={34} alt="" />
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
