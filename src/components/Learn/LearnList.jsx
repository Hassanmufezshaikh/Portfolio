"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import styles from "./Learn.module.css";

/* Article cards with category filter chips. */
export default function LearnList({ articles, categories }) {
  const [filter, setFilter] = useState("all");

  const counts = useMemo(() => {
    const c = {};
    for (const a of articles) c[a.category] = (c[a.category] ?? 0) + 1;
    return c;
  }, [articles]);

  const shown = filter === "all" ? articles : articles.filter((a) => a.category === filter);

  return (
    <>
      <div className={styles.chips} role="group" aria-label="Filter by topic">
        <button type="button" data-sound="click" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          All <span>{articles.length}</span>
        </button>
        {Object.entries(categories)
          .filter(([key]) => counts[key])
          .map(([key, label]) => (
            <button key={key} type="button" data-sound="click" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {label} <span>{counts[key]}</span>
            </button>
          ))}
      </div>

      <ul className={styles.cards}>
        {shown.map((a, i) => (
          <li key={a.slug} style={{ "--i": i }}>
            <Link href={`/learn/${a.slug}`} className={styles.card} data-sound="click">
              <img src={a.cover} alt="" width="1280" height="769" loading={i < 3 ? "eager" : "lazy"} className={styles.cardCover} />
              <span className={styles.cardBody}>
                <span className={styles.cardMeta}>
                  <span className={`${styles.cat} ${styles[`cat_${a.category}`] ?? ""}`}>{a.categoryLabel}</span>
                  <span>{a.level}</span>
                  <span>{a.readingTime} min</span>
                </span>
                <span className={styles.cardTitle}>{a.title}</span>
                <span className={styles.cardSummary}>{a.summary}</span>
                <span className={styles.cardMore}>Read article →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
