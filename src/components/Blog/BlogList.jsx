"use client";

import { useState } from "react";
import Link from "next/link";
import SourceIcon from "./SourceIcon";
import styles from "../../page-styles/Blog.module.css";

const LABELS = { medium: "Medium", linkedin: "LinkedIn", x: "X" };
const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function BlogList({ posts }) {
  const sources = [...new Set(posts.map((p) => p.source))];
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? posts : posts.filter((p) => p.source === filter);

  if (posts.length === 0) {
    return <p className={styles.empty}>No posts yet. New Medium stories appear here within a day.</p>;
  }

  return (
    <>
      {sources.length > 1 && (
        <div className={styles.filters} role="group" aria-label="Filter posts by where they were published">
          {["all", ...sources].map((s) => (
            <button
              key={s}
              type="button"
              className={styles.filter}
              aria-pressed={filter === s}
              onClick={() => setFilter(s)}
            >
              {s !== "all" && <SourceIcon source={s} />}
              {s === "all" ? "All posts" : LABELS[s]}
            </button>
          ))}
        </div>
      )}

      <ol className={styles.list}>
        {shown.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className={styles.card}>
              <div className={styles.cardText}>
                <p className={styles.meta}>
                  <time dateTime={post.date}>{fmt(post.date)}</time>
                  <span className={styles.source}>
                    <SourceIcon source={post.source} />
                    {LABELS[post.source]}
                  </span>
                  {post.readingTime >= 2 && <span>{post.readingTime} min read</span>}
                </p>
                <h2 className={styles.cardTitle}>{post.title}</h2>
                <p className={styles.excerpt}>{post.excerpt}</p>
              </div>
              {post.cover && (
                <img className={styles.cardCover} src={post.cover} alt="" loading="lazy" />
              )}
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}

export default BlogList;
