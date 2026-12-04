import { ImageResponse } from "next/og";

export const alt = "Hassan Mufez, Full Stack Developer: React, Next.js, FastAPI and AI agents";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NEON = "linear-gradient(90deg, #6EE7F9, #A78BFA, #F472B6)";

/* Load the site's display font for the card. Google Fonts serves TTF when
   no browser user agent is sent, which is what ImageResponse needs. */
async function loadFont(weight) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@${weight}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null; // fall back to the default font rather than failing the build
  }
}

/* Card shown when the site is shared on LinkedIn, X, WhatsApp, Slack… */
export default async function OpengraphImage() {
  const [bold, regular] = await Promise.all([loadFont(800), loadFont(400)]);
  const fonts = [
    bold && { name: "Bricolage", data: bold, weight: 800, style: "normal" },
    regular && { name: "Bricolage", data: regular, weight: 400, style: "normal" },
  ].filter(Boolean);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 15% 20%, #1B2550 0%, #0B1020 60%)",
          color: "#E8ECF8",
          fontFamily: fonts.length ? "Bricolage" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 48,
              background: NEON,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 42,
                background: "#0B1020",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: -2,
              }}
            >
              HM
            </div>
          </div>
          <div style={{ fontSize: 28, color: "#97A3C4" }}>Bengaluru, India. Open to remote roles</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 128, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>
            Hassan Mufez
          </div>
          <div style={{ fontSize: 36, marginTop: 24, color: "#C9D2EE" }}>
            Full Stack Developer: React, Next.js, FastAPI & AI agents
          </div>
        </div>

        <div style={{ display: "flex", height: 10, borderRadius: 5, background: NEON }} />
      </div>
    ),
    { ...size, fonts },
  );
}
