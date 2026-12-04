import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/* Home-screen icon: the HM avatar on a neon ring. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #6EE7F9, #A78BFA, #F472B6)",
        }}
      >
        <div
          style={{
            width: 160,
            height: 160,
            borderRadius: 80,
            background: "#0B1020",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#E8ECF8",
            fontSize: 72,
            fontWeight: 900,
            letterSpacing: -4,
          }}
        >
          HM
        </div>
      </div>
    ),
    size,
  );
}
