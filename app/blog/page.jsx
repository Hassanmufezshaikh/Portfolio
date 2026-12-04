import { getAllPosts } from "../../src/lib/posts.server";
import BlogList from "../../src/components/Blog/BlogList";
import styles from "../../src/page-styles/Blog.module.css";

export const revalidate = 86400;

export const metadata = {
  title: "Blog",
  description:
    "Hassan Mufez Shaikh writes about React, TypeScript, FastAPI and building AI agents. Posts from Medium, LinkedIn and X.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = (await getAllPosts()).map(
    ({ slug, title, date, source, excerpt, readingTime, cover }) => ({
      slug, title, date, source, excerpt, readingTime, cover,
    }),
  );

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.heading}>Writing</h1>
        <p className={styles.lede}>
          Notes on React, TypeScript, FastAPI and building with AI, collected from Medium,
          LinkedIn and X.
        </p>
      </header>
      <BlogList posts={posts} />
    </main>
  );
}
