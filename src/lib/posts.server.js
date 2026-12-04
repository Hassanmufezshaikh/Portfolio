import fs from "fs";
import path from "path";
import fm from "front-matter";
import { getMediumPosts, slugify } from "./medium.server";

const notesDir = path.join(process.cwd(), "src/content/notes");

/* Notes are Hassan's LinkedIn / X posts, saved as markdown with frontmatter:
   title, date, source (linkedin | x), sourceUrl, tags, cover (optional). */
export function getNotes() {
  if (!fs.existsSync(notesDir)) return [];
  return fs
    .readdirSync(notesDir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { attributes: a, body } = fm(fs.readFileSync(path.join(notesDir, file), "utf-8"));
      const words = body.split(/\s+/).filter(Boolean).length;
      const plain = body
        .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "") // list markers
        .replace(/[#*_`>[\]()!]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      const slug = a.slug ?? slugify(file.replace(/\.md$/, ""));
      return {
        slug,
        title: a.title,
        date: new Date(a.date).toISOString(),
        source: a.source,
        sourceUrl: a.sourceUrl,
        // A note's own image wins; otherwise use its generated cover (app/covers/notes).
        cover: a.cover ?? `/covers/notes/${slug}`,
        tags: a.tags ?? [],
        excerpt: a.excerpt ?? (plain.length > 180 ? `${plain.slice(0, 180).replace(/\s+\S*$/, "")}…` : plain),
        readingTime: Math.max(1, Math.round(words / 220)),
        format: "markdown",
        content: body,
      };
    });
}

export async function getAllPosts() {
  const [medium, notes] = await Promise.all([getMediumPosts(), getNotes()]);
  return [...medium, ...notes].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export async function getPost(slug) {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export const SOURCE_LABELS = {
  medium: "Medium",
  linkedin: "LinkedIn",
  x: "X",
};
