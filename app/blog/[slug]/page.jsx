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
    <main id="main" tabIndex={-1} className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className={styles.article}>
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

        {post.cover && <img className={styles.articleCover} src={post.cover} alt="" />}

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
      </article>
    </main>
  );
}
