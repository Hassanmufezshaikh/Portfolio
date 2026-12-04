import Link from "next/link";
import SectionLabel from "../UI/SectionLabel";
import SourceIcon from "../Blog/SourceIcon";
import styles from "./Writing.module.css";

const LABELS = { medium: "Medium", linkedin: "LinkedIn", x: "X" };
const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/* Latest posts on the home page. Receives lightweight post summaries. */
function Writing({ posts = [] }) {
  if (posts.length === 0) return null;

  return (
    <section id="writing" className={styles.writing} aria-label="Writing">
      <SectionLabel title="Writing" />
      <p className={styles.intro}>Notes on React, TypeScript and building with AI.</p>

      <ol className={styles.list}>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className={styles.row}>
              {post.cover ? (
                <img src={post.cover} alt="" width="160" height="96" loading="lazy" className={styles.thumb} />
              ) : (
                <span className={styles.thumb} aria-hidden="true" />
              )}
              <time className={styles.date} dateTime={post.date}>{fmt(post.date)}</time>
              <span className={styles.title}>{post.title}</span>
              <span className={styles.source}>
                <SourceIcon source={post.source} />
                {LABELS[post.source]}
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <Link href="/blog" className={styles.all}>
        Read all posts
      </Link>
    </section>
  );
}

export default Writing;
