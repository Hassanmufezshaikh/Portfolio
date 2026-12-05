import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticles, getArticle } from "../../../src/lib/articles.server";
import { ArticleBody } from "../../../src/lib/mdx";
import TableOfContents from "../../../src/components/Learn/TableOfContents";
import LikeButton from "../../../src/components/Learn/LikeButton";
import { SITE_URL, NAME } from "../../../src/content/site";
import styles from "../../../src/components/Learn/Learn.module.css";

export const dynamicParams = false;

const REPO_URL = "https://github.com/Hassanmufezshaikh/Portfolio";

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Article not found" };
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/learn/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.summary,
      url: `/learn/${a.slug}`,
      publishedTime: a.date,
      images: [{ url: a.cover }],
    },
  };
}

const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const all = getArticles();
  const idx = all.findIndex((a) => a.slug === slug);
  const newer = all[idx - 1];
  const older = all[idx + 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    ...(article.updated ? { dateModified: article.updated } : {}),
    proficiencyLevel: article.level,
    author: { "@type": "Person", name: NAME, url: `${SITE_URL}/` },
    url: `${SITE_URL}/learn/${article.slug}`,
    image: `${SITE_URL}${article.cover}`,
    keywords: article.tags.join(", "),
  };

  return (
    <main id="main" tabIndex={-1} className={styles.articlePage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className={styles.articleHeader}>
        <Link href="/learn" className={styles.back} data-sound="click">
          ← All lessons
        </Link>
        <h1 className={styles.articleTitle}>{article.title}</h1>
        <p className={styles.articleSummary}>{article.summary}</p>
        <p className={styles.articleMeta}>
          <span className={`${styles.cat} ${styles[`cat_${article.category}`] ?? ""}`}>{article.categoryLabel}</span>
          <span>{article.level}</span>
          <span>·</span>
          <time dateTime={article.date}>{fmt(article.date)}</time>
          <span>·</span>
          <span>{article.readingTime} min read</span>
        </p>
      </header>

      {!article.cover.startsWith("/covers/") && (
        <figure className={styles.heroFigure}>
          <img src={article.cover} alt="" width="1280" height="769" className={styles.heroImage} />
          {article.coverCredit && (
            <figcaption className={styles.heroCredit}>
              Photo by{" "}
              <a href={`${article.coverCredit.url}?utm_source=hassan_portfolio&utm_medium=referral`} target="_blank" rel="noopener noreferrer">
                {article.coverCredit.name}
              </a>{" "}
              on{" "}
              <a href="https://unsplash.com/?utm_source=hassan_portfolio&utm_medium=referral" target="_blank" rel="noopener noreferrer">
                Unsplash
              </a>
            </figcaption>
          )}
        </figure>
      )}

      <div className={styles.layout}>
        <article className={styles.prose}>
          <ArticleBody source={article.content} />

          <footer className={styles.articleFooter}>
            <LikeButton slug={article.slug} />
            <a href={`${REPO_URL}/blob/main/src/content/articles/${article.slug}.mdx`} target="_blank" rel="noopener noreferrer">
              Spotted a mistake? Edit on GitHub
            </a>
          </footer>

          {(newer || older) && (
            <nav className={styles.pager} aria-label="More lessons">
              {older && (
                <Link href={`/learn/${older.slug}`} data-sound="click">
                  <span>← Previous</span>
                  <strong>{older.title}</strong>
                </Link>
              )}
              {newer && (
                <Link href={`/learn/${newer.slug}`} className={styles.pagerNext} data-sound="click">
                  <span>Next →</span>
                  <strong>{newer.title}</strong>
                </Link>
              )}
            </nav>
          )}
        </article>

        <aside className={styles.aside}>
          <div className={styles.asideSticky}>
            <TableOfContents headings={article.headings} />
            <div className={styles.asideHideMobile}>
              <LikeButton slug={article.slug} />
            </div>
            <div className={`${styles.asideCard} ${styles.asideHideMobile}`}>
              <p>Need this built for real?</p>
              <p>I build React front ends, FastAPI back ends and AI agents.</p>
              <p><Link href="/#contact" data-sound="click">Get in touch →</Link></p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
