import "server-only";
/* eslint-disable @next/next/no-img-element -- ImageResponse (satori) needs plain <img>. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * Branded share image (1200x630, PNG). Matches the "Share image" board on the dark
 * redesign canvas.
 * Every page gets one: add an opengraph-image.tsx + twitter-image.tsx next to a new page
 * and call renderShareImage("<that page's headline>").
 */
export const shareImageSize = { width: 1200, height: 630 };

async function dataUri(path: string, type: "jpeg" | "png") {
  const buf = await readFile(join(process.cwd(), "public", path));
  return `data:image/${type};base64,${buf.toString("base64")}`;
}

async function grotesk(text: string) {
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@600&text=" +
      encodeURIComponent(text),
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\)/)?.[1];
  return url ? fetch(url).then((r) => r.arrayBuffer()) : null;
}

/**
 * The dark share card, in the hero's look: black ground, the headline, and the
 * collage (a portrait card, the orange "Hello" bubble, Melissa's hand fans on an
 * orange card and a round portrait).
 */
export async function renderShareImage(headline = "One studio. Every surface.") {
  const sub = "Branding and print packages for every business.";
  const [logo, logoDark, gele, fans, man, font] = await Promise.all([
    dataUri("brand/logo-mark-light.png", "png"),
    dataUri("brand/logo-mark.png", "png"),
    dataUri("photos/portrait-gele.jpg", "jpeg"),
    dataUri("work/hand-fans.jpg", "jpeg"),
    dataUri("photos/portrait-man.jpg", "jpeg"),
    grotesk(`${headline}${sub}Brand identityHellomelissa branded`).catch(() => null),
  ]);
  const family = font ? "Grotesk" : "sans-serif";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#000",
        color: "#fff",
        fontFamily: family,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 60,
          width: 560,
          display: "flex",
          fontSize: 84,
          lineHeight: 0.98,
          letterSpacing: -3.5,
          fontWeight: 600,
        }}
      >
        {headline}
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 300,
          width: 470,
          display: "flex",
          fontSize: 26,
          lineHeight: 1.35,
          color: "rgba(255,255,255,.66)",
        }}
      >
        {sub}
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          bottom: 56,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <img src={logo} width={58} height={38} alt="" />
        <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: -1 }}>
          {site.name.toLowerCase()}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 640,
          top: 70,
          width: 290,
          height: 400,
          background: "#fff",
          borderRadius: 24,
          padding: 20,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ fontSize: 30, color: "#111", letterSpacing: -1, fontWeight: 600 }}>
          Brand identity
        </div>
        <img
          src={gele}
          width={250}
          height={316}
          style={{ marginTop: 14, borderRadius: 14, objectFit: "cover", objectPosition: "50% 22%" }}
          alt=""
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 150,
          width: 190,
          height: 116,
          borderRadius: 58,
          background: "#ef6c1a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 40,
          fontWeight: 600,
          letterSpacing: -1,
        }}
      >
        Hello
      </div>
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 300,
          width: 280,
          height: 380,
          background: "#ef6c1a",
          borderRadius: 24,
          padding: "22px 0 0 24px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", background: "#fff", borderRadius: 6, padding: "3px 5px" }}>
            <img src={logoDark} width={23} height={15} alt="" />
          </div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>{site.name.toLowerCase()}</div>
        </div>
        <img
          src={fans}
          width={240}
          height={300}
          style={{ marginTop: 18, marginLeft: 16, borderRadius: "16px 0 0 0", objectFit: "cover" }}
          alt=""
        />
      </div>
      <img
        src={man}
        width={140}
        height={140}
        style={{
          position: "absolute",
          left: 800,
          top: 470,
          borderRadius: 70,
          objectFit: "cover",
          objectPosition: "50% 18%",
        }}
        alt=""
      />
    </div>,
    {
      ...shareImageSize,
      fonts: font ? [{ name: "Grotesk", data: font, weight: 600, style: "normal" }] : [],
    },
  );
}
