import fs from "fs";
import path from "path";
import fm from "front-matter";
import GithubSlugger from "github-slugger";

/* Long-form "Learn" articles live in src/content/articles/*.mdx.
   Frontmatter: title, summary, category, date, level, tags.
   Unlike notes/Medium posts these are original to this site, so the
   canonical URL is /learn/<slug>. */

const articlesDir = path.join(process.cwd(), "src/content/articles");

export const CATEGORIES = {
  css: "CSS",
  html: "HTML",
  javascript: "JavaScript",
  react: "React",
  python: "Python",
  ai: "AI",
};

/* Pull ## and ### headings (outside code fences) for the table of contents.
   Slugs come from github-slugger, the same library rehype-slug uses, so the
   ids match the rendered headings. */
function extractHeadings(body) {
  const slugger = new GithubSlugger();
  const headings = [];
  let inFence = false;
  for (const line of body.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) {
      const text = m[2].replace(/[`*_]/g, "");
      headings.push({ depth: m[1].length, text, id: slugger.slug(text) });
    }
  }
  return headings;
}

function readArticles() {
  if (!fs.existsSync(articlesDir)) return [];
  return fs
    .readdirSync(articlesDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(articlesDir, file), "utf-8");
      const { attributes: a, body } = fm(raw);
      const slug = a.slug ?? file.replace(/\.mdx$/, "");
      // Count prose words only; code is read slower, so it adds a little time.
      const proseWords = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
      const codeLines = (body.match(/```[\s\S]*?```/g) ?? []).join("\n").split("\n").length;
      return {
        slug,
        title: a.title,
        summary: a.summary,
        category: a.category,
        categoryLabel: CATEGORIES[a.category] ?? a.category,
        level: a.level ?? "Beginner",
        tags: a.tags ?? [],
        date: new Date(a.date).toISOString(),
        updated: a.updated ? new Date(a.updated).toISOString() : null,
        readingTime: Math.max(2, Math.round(proseWords / 220 + codeLines / 60)),
        headings: extractHeadings(body),
        // A real photo from frontmatter wins; the generated card is only a fallback.
        cover: a.cover ?? `/covers/learn/${slug}`,
        coverCredit: a.coverCredit ?? null,
        content: body,
      };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Articles only change at build time, so read the folder once per process.
let cache;
export function getArticles() {
  if (!cache || process.env.NODE_ENV === "development") cache = readArticles();
  return cache;
}

export function getArticle(slug) {
  return getArticles().find((a) => a.slug === slug) ?? null;
}

/* Lightweight list data for cards (no MDX body). */
export function getArticleSummaries() {
  // eslint-disable-next-line no-unused-vars
  return getArticles().map(({ content, headings, ...rest }) => rest);
}
