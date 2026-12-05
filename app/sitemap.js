import { SITE_URL } from "../src/content/site";
import { getAllPosts } from "../src/lib/posts.server";
import { getArticles } from "../src/lib/articles.server";

export const revalidate = 86400;

export default async function sitemap() {
  const posts = await getAllPosts();
  const articles = getArticles();
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/learn`, lastModified: articles[0]?.date ?? new Date(), changeFrequency: "weekly", priority: 0.9 },
    ...articles.map((a) => ({
      url: `${SITE_URL}/learn/${a.slug}`,
      lastModified: a.updated ?? a.date,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    { url: `${SITE_URL}/blog`, lastModified: posts[0]?.date ?? new Date(), changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.date,
      changeFrequency: "yearly",
      priority: 0.6,
    })),
  ];
}
