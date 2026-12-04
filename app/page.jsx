import fs from "fs";
import path from "path";
import HomeClient from "./HomeClient";
import { getAllPosts } from "../src/lib/posts.server";

// Re-render at most once a day so new Medium posts reach the home page.
export const revalidate = 86400;

export default async function HomePage() {
  // The résumé button only shows once public/resume.pdf has been added.
  const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));

  const latestPosts = (await getAllPosts())
    .slice(0, 3)
    .map(({ slug, title, date, source, cover }) => ({ slug, title, date, source, cover }));

  return <HomeClient hasResume={hasResume} latestPosts={latestPosts} />;
}
