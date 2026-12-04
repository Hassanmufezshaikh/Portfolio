import { ImageResponse } from "next/og";
import { loadFonts } from "./og";

/* Designed cover art for projects and posts, drawn at build time.
   1280×769 matches the project image frame (.imageWrap aspect-ratio). */
export const COVER_SIZE = { width: 1280, height: 769 };

const ACCENTS = ["#6EE7F9", "#A78BFA", "#F472B6", "#4ADE80", "#FBBF24"];

/* Pick a stable accent per cover so neighbours differ but a cover never changes. */
function accentFor(key) {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return ACCENTS[h % ACCENTS.length];
}

function titleSize(title) {
  if (title.length <= 16) return 124;
  if (title.length <= 32) return 92;
  if (title.length <= 60) return 70;
  return 58;
}

/* Small node-and-wire motif in the top-right corner, echoing the
   architecture diagram on the home page. */
function Motif({ accent }) {
  const box = (label, glow) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 92,
        height: 60,
        borderRadius: 14,
        border: `2px solid ${glow ? accent : "#26315C"}`,
        background: "#121A33",
        color: glow ? accent : "#97A3C4",
        fontSize: 20,
        boxShadow: glow ? `0 0 32px ${accent}66` : "none",
      }}
    >
      {label}
    </div>
  );
  const wire = <div style={{ display: "flex", width: 48, height: 2, background: `${accent}99` }} />;

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {box("UI")}
      {wire}
      {box("API")}
      {wire}
      {box("AI", true)}
    </div>
  );
}

export async function renderCover({ key, eyebrow, title, chips = [] }) {
  const fonts = await loadFonts();
  const accent = accentFor(key);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0B1020",
          backgroundImage: `radial-gradient(circle at 85% 10%, ${accent}33 0%, #0B1020 55%)`,
          color: "#E8ECF8",
          fontFamily: fonts.length ? "Bricolage" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: accent,
              padding: "10px 22px",
              borderRadius: 999,
              border: `2px solid ${accent}88`,
              background: `${accent}14`,
            }}
          >
            {eyebrow}
          </div>
          <Motif accent={accent} />
        </div>

        <div
          style={{
            display: "flex",
            fontSize: titleSize(title),
            fontWeight: 800,
            letterSpacing: -3,
            lineHeight: 1.02,
            maxWidth: 1120,
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {chips.slice(0, 5).map((chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  fontSize: 24,
                  color: "#C9D2EE",
                  padding: "8px 18px",
                  borderRadius: 10,
                  border: "1px solid #26315C",
                  background: "#121A33",
                }}
              >
                {chip}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", height: 8, borderRadius: 4, background: `linear-gradient(90deg, ${accent}, #0B1020)` }} />
        </div>
      </div>
    ),
    { ...COVER_SIZE, fonts },
  );
}
