import { XMLParser } from "fast-xml-parser";
import sanitizeHtml from "sanitize-html";

export const MEDIUM_USER = "hassanmufezshaikhhh";
const FEED_URL = `https://medium.com/feed/@${MEDIUM_USER}`;

/* Medium posts are re-fetched at most once a day (ISR), so a new Medium
   story shows up on the site without a redeploy. */
export const MEDIUM_REVALIDATE = 86400;

const ALLOWED = {
  allowedTags: [
    "h2", "h3", "h4", "p", "a", "ul", "ol", "li", "blockquote", "pre", "code",
    "strong", "em", "b", "i", "br", "hr", "figure", "figcaption", "img",
  ],
  allowedAttributes: {
    a: ["href", "title"],
    img: ["src", "alt", "width", "height"],
  },
  allowedSchemes: ["https", "mailto"],
  transformTags: {
    // Medium uses <h3>/<h4> for in-article headings; shift so the page keeps one <h1>.
    h3: "h2",
    h4: "h3",
    a: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, target: "_blank", rel: "noopener noreferrer" },
    }),
    img: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, loading: "lazy", alt: attribs.alt ?? "" },
    }),
  },
  // Drop Medium's tracking pixel.
  exclusiveFilter: (frame) =>
    frame.tag === "img" && /medium\.com\/_\/stat/.test(frame.attribs.src ?? ""),
};

export function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* Medium headings often start with a keycap or emoji ("1️⃣ Controlled Components").
   Drop it so headings read cleanly and their slugs stay plain. */
const LEADING_EMOJI = /(<h[2-4][^>]*>(?:\s*<(?:strong|b|em)>)?)\s*(?:[0-9#*]\uFE0F?\u20E3|\p{Extended_Pictographic}\uFE0F?)\s*/gu;

function stripHeadingEmoji(html) {
  return html.replace(LEADING_EMOJI, "$1");
}

function stripTracking(url) {
  return url.split("?")[0];
}

function excerptFrom(html, max = 180) {
  const text = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text;
}

function readingTime(html) {
  const words = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export async function getMediumPosts() {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: MEDIUM_REVALIDATE } });
    if (!res.ok) throw new Error(`Medium feed returned ${res.status}`);
    const xml = await res.text();

    const parser = new XMLParser({ ignoreAttributes: false, cdataPropName: false });
    const items = [].concat(parser.parse(xml)?.rss?.channel?.item ?? []);

    return items.map((item) => {
      const title = String(item.title).trim();
      const raw = String(item["content:encoded"] ?? "");
      const cover = raw.match(/<img[^>]+src="([^"]+)"/)?.[1] ?? null;
      // The cover image is shown above the article, so drop it from the body.
      const body = stripHeadingEmoji(raw.replace(/^<figure>.*?<\/figure>/, ""));
      const tags = [].concat(item.category ?? []).map(String);

      return {
        slug: slugify(title),
        title,
        date: new Date(item.pubDate).toISOString(),
        source: "medium",
        sourceUrl: stripTracking(String(item.link)),
        cover,
        tags,
        excerpt: excerptFrom(body),
        readingTime: readingTime(body),
        format: "html",
        content: sanitizeHtml(body, ALLOWED),
      };
    });
  } catch (err) {
    // Never fail the build because Medium is down; the blog just shows local notes.
    console.error("[blog] Could not load Medium feed:", err.message);
    return [];
  }
}
