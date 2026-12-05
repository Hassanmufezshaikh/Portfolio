import Link from "next/link";
import SectionLabel from "../UI/SectionLabel";
import styles from "./Learn.module.css";

/* Home-page section: the three newest /learn articles. */
export default function LearnTeaser({ articles = [] }) {
  if (articles.length === 0) return null;

  return (
    <section id="learn" className={styles.teaser} aria-label="Learn">
      <SectionLabel title="Learn" />
      <p className={styles.teaserIntro}>
        Free, hands-on lessons with live code you can edit and run.{" "}
        <span className={styles.teaserHand}>come learn something ✦</span>
      </p>

      <ul className={styles.cards}>
        {articles.map((a, i) => (
          <li key={a.slug} style={{ "--i": i }}>
            <Link href={`/learn/${a.slug}`} className={styles.card} data-sound="click">
              <img src={a.cover} alt="" width="1280" height="769" loading="lazy" className={styles.cardCover} />
              <span className={styles.cardBody}>
                <span className={styles.cardMeta}>
                  <span className={`${styles.cat} ${styles[`cat_${a.category}`] ?? ""}`}>{a.categoryLabel}</span>
                  <span>{a.readingTime} min</span>
                </span>
                <span className={styles.cardTitle}>{a.title}</span>
                <span className={styles.cardMore}>Read article →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link href="/learn" className={styles.teaserAll} data-sound="click">
        See all lessons →
      </Link>
    </section>
  );
}
