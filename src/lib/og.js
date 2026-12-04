/* Shared helpers for images drawn with next/og (share cards and covers). */

export const NEON = "linear-gradient(90deg, #6EE7F9, #A78BFA, #F472B6)";

/* Load the site's display font. Google Fonts serves TTF when no browser
   user agent is sent, which is what ImageResponse needs. */
export async function loadFont(weight) {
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

/* Bricolage at the weights the cards use, skipping any that failed to load. */
export async function loadFonts() {
  const [bold, regular] = await Promise.all([loadFont(800), loadFont(400)]);
  return [
    bold && { name: "Bricolage", data: bold, weight: 800, style: "normal" },
    regular && { name: "Bricolage", data: regular, weight: 400, style: "normal" },
  ].filter(Boolean);
}
