"use client";

import { useEffect, useState } from "react";
import styles from "./Learn.module.css";

/* Sticky table of contents. Highlights the heading that was most recently
   scrolled past the top third of the viewport. */
export default function TableOfContents({ headings }) {
  const [active, setActive] = useState(headings[0]?.id ?? null);

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
    if (!els.length) return;

    const onScroll = () => {
      const line = window.innerHeight * 0.33;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top - line <= 0) current = el.id;
        else break;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  if (!headings.length) return null;

  return (
    <nav className={styles.toc} aria-label="Table of contents">
      <p className={styles.tocTitle}>On this page</p>
      <ol>
        {headings.map((h) => (
          <li key={h.id} className={h.depth === 3 ? styles.tocSub : undefined}>
            <a
              href={`#${h.id}`}
              className={active === h.id ? styles.tocActive : undefined}
              aria-current={active === h.id ? "location" : undefined}
              data-sound="click"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
