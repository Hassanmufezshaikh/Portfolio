"use client";

import { useEffect, useState } from "react";
import { useSound } from "../../providers/SoundProvider";
import styles from "./Learn.module.css";

/* A personal "I found this useful" heart. Stored only in this browser
   (no backend, no fake counters) — it's a small moment of delight plus a
   nudge to share the article. */
const PARTICLES = 10;

export default function LikeButton({ slug }) {
  const key = `liked:${slug}`;
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(0);
  const { play } = useSound();

  useEffect(() => {
    try {
      setLiked(localStorage.getItem(key) === "1");
    } catch { /* storage blocked (private mode) */ }
  }, [key]);

  const toggle = () => {
    const next = !liked;
    setLiked(next);
    try { localStorage.setItem(key, next ? "1" : "0"); } catch { /* storage blocked (private mode) */ }
    if (next) {
      play("like");
      setBurst((b) => b + 1);
    } else {
      play("pop");
    }
  };

  return (
    <button
      type="button"
      className={`${styles.like} ${liked ? styles.liked : ""}`}
      onClick={toggle}
      aria-pressed={liked}
    >
      <span className={styles.heartWrap} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28" className={styles.heart}>
          <path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2 0 3.6 1.1 5.4 3.2C13.8 6.1 15.4 5 17.4 5 21 5 23.1 8.6 21.6 11.9 19.5 16.4 12 21 12 21Z" />
        </svg>
        {burst > 0 &&
          Array.from({ length: PARTICLES }, (_, i) => (
            <span key={`${burst}-${i}`} className={styles.particle} style={{ "--a": `${(360 / PARTICLES) * i}deg` }} />
          ))}
      </span>
      <span>{liked ? "Thanks! Glad it helped" : "Found this useful?"}</span>
    </button>
  );
}
