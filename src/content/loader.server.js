import fs from "fs";
import path from "path";
import fm from "front-matter";

const blogsDir = path.join(process.cwd(), "src/content/blogs");
const podcastsDir = path.join(process.cwd(), "src/content/podcasts");

export function getPosts() {
  const files = fs.readdirSync(blogsDir).filter((f) => f.endsWith(".md"));
  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(blogsDir, file), "utf-8");
      const slug = file.replace(".md", "");
      const { attributes, body } = fm(raw);
      return { slug, ...attributes, body };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPost(slug) {
  const filePath = path.join(blogsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { attributes, body } = fm(raw);
  return { slug, ...attributes, body };
}

export function getPodcasts() {
  const files = fs.readdirSync(podcastsDir).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(podcastsDir, file), "utf-8");
    const { attributes } = fm(raw);
    return { ...attributes };
  });
}
