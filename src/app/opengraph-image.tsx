import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_URL, bio, person } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${person.name} — ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The link-preview card, generated at build time from the same content module
 * the pages read, so it cannot drift from the copy. It follows the site: white,
 * one weight of grey, the portrait, the headline.
 *
 * Satori, the renderer behind ImageResponse, needs an explicit `display` on
 * any element with more than one child, so every node declares one and
 * interpolated text is a single template string.
 */
export default function OpenGraphImage() {
  const portrait = `data:image/jpeg;base64,${readFileSync(
    join(process.cwd(), "public", "portrait-400.jpg"),
  ).toString("base64")}`;
  const domain = SITE_URL.replace(/^https?:\/\//, "");

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        color: "#171717",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <img src={portrait} alt="" width={88} height={88} style={{ borderRadius: 44 }} />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 28 }}>
          <div style={{ display: "flex", fontSize: 34, letterSpacing: -0.5 }}>
            {person.name}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#737373", marginTop: 4 }}>
            {`${person.position} at ${person.company}`}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 64,
          lineHeight: 1.12,
          letterSpacing: -1.5,
          maxWidth: 960,
        }}
      >
        {bio.headline}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #ebebeb",
          paddingTop: 28,
          fontSize: 24,
          color: "#737373",
        }}
      >
        <div style={{ display: "flex" }}>{`${person.locality}, ${person.country}`}</div>
        <div style={{ display: "flex" }}>{domain}</div>
      </div>
    </div>,
    { ...size },
  );
}
