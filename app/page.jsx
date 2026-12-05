import fs from "fs";
import path from "path";
import HomeClient from "./HomeClient";
import { getAllPosts } from "../src/lib/posts.server";
import { getArticleSummaries } from "../src/lib/articles.server";

// Re-render at most once a day so new Medium posts reach the home page.
export const revalidate = 86400;

export default async function HomePage() {
  // The résumé button only shows once public/resume.pdf has been added.
  const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));

  const latestPosts = (await getAllPosts())
    .slice(0, 3)
    .map(({ slug, title, date, source, cover }) => ({ slug, title, date, source, cover }));

  const latestArticles = getArticleSummaries()
    .slice(0, 3)
    .map(({ slug, title, category, categoryLabel, readingTime, cover }) => ({
      slug, title, category, categoryLabel, readingTime, cover,
    }));

  return <HomeClient hasResume={hasResume} latestPosts={latestPosts} latestArticles={latestArticles} />;
}
