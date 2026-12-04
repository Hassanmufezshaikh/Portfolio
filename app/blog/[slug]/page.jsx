import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import { getAllPosts, getPost, SOURCE_LABELS } from "../../../src/lib/posts.server";
import SourceIcon from "../../../src/components/Blog/SourceIcon";
import { SITE_URL, NAME } from "../../../src/content/site";
import styles from "../../../src/page-styles/Blog.module.css";

export const revalidate = 86400;
// New Medium posts get a page on first visit, without a redeploy.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.excerpt,
    // The original (Medium / LinkedIn / X) stays the canonical copy.
    alternates: { canonical: post.sourceUrl },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      ...(post.cover ? { images: [{ url: post.cover }] } : {}),
    },
  };
}

const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const more = (await getAllPosts()).filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    author: { "@type": "Person", name: NAME, url: `${SITE_URL}/` },
    url: `${SITE_URL}/blog/${post.slug}`,
    mainEntityOfPage: post.sourceUrl,
    ...(post.cover ? { image: post.cover } : {}),
  };

  return (
    <main id="main" tabIndex={-1} className={`${styles.page} ${styles.pageWide}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <div className={styles.articleIntro}>
            <Link href="/blog" className={styles.back}>
              All posts
            </Link>

            <h1 className={styles.articleTitle}>{post.title}</h1>
            <p className={styles.meta}>
              <time dateTime={post.date}>{fmt(post.date)}</time>
              {post.readingTime >= 2 && <span>{post.readingTime} min read</span>}
              <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.source}>
                <SourceIcon source={post.source} />
                First published on {SOURCE_LABELS[post.source]}
              </a>
            </p>
          </div>

          {post.cover && <img className={styles.articleCover} src={post.cover} alt="" />}
        </header>

        <div className={styles.articleBody}>
          <div className={styles.articleMain}>
            {post.format === "html" ? (
              // Sanitised in src/lib/medium.server.js before it reaches this page.
              <div className={styles.prose} dangerouslySetInnerHTML={{ __html: post.content }} />
            ) : (
              <div className={styles.prose}>
                <ReactMarkdown rehypePlugins={[rehypeSlug]}>{post.content}</ReactMarkdown>
              </div>
            )}

            <footer className={styles.articleFooter}>
              <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer">
                Comment on {SOURCE_LABELS[post.source]}
              </a>
              <Link href="/#contact">Get in touch</Link>
            </footer>
          </div>

          {/* Fills the right-hand column on wide screens; stacks under the post on small ones. */}
          <aside className={styles.sidebar} aria-label="About this post">
            {post.tags?.length > 0 && (
              <section className={styles.sideCard}>
                <h2 className={styles.sideHeading}>Topics</h2>
                <ul className={styles.tags}>
                  {post.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </section>
            )}

            {more.length > 0 && (
              <section className={styles.sideCard}>
                <h2 className={styles.sideHeading}>More writing</h2>
                <ul className={styles.moreList}>
                  {more.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className={styles.moreItem}>
                        {p.cover && <img src={p.cover} alt="" loading="lazy" width="96" height="58" />}
                        <span>
                          <span className={styles.moreTitle}>{p.title}</span>
                          <span className={styles.moreMeta}>
                            {fmt(p.date)} · {SOURCE_LABELS[p.source]}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className={`${styles.sideCard} ${styles.sideCta}`}>
              <h2 className={styles.sideHeading}>Working on something similar?</h2>
              <p>I build React front ends, FastAPI back ends and AI agents.</p>
              <Link href="/#contact" className={styles.sideLink}>
                Get in touch
              </Link>
            </section>
          </aside>
        </div>
      </article>
    </main>
  );
}
