"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "../UI/SectionLabel";
import styles from "./Writing.module.css";

gsap.registerPlugin(ScrollTrigger);

const POSTS_PER_PAGE = 4;

function Writing({ posts = [] }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(POSTS_PER_PAGE);

  const visiblePosts = posts.slice(0, visible);
  const hasMore = visible < posts.length;

  const handleLoadMore = () => {
    const prevCount = visible;
    const nextVisible = Math.min(visible + POSTS_PER_PAGE, posts.length);
    setVisible(nextVisible);

    // Animate newly revealed cards after render
    requestAnimationFrame(() => {
      const cards = sectionRef.current.querySelectorAll(`.${styles.card}`);
      for (let i = prevCount; i < cards.length; i++) {
        const card = cards[i];
        gsap.fromTo(card,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: (i - prevCount) * 0.1, ease: "power3.out" }
        );
      }
    });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = sectionRef.current.querySelectorAll(`.${styles.card}`);

        /* Staggered entrance — alternating from left/right */
        cards.forEach((card, i) => {
          const fromLeft = i % 2 === 0;
          gsap.from(card, {
            x: fromLeft ? -80 : 80,
            y: 40,
            opacity: 0,
            rotation: fromLeft ? -3 : 3,
            scale: 0.92,
            duration: 1,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
            },
          });
        });

        /* Image parallax on scroll */
        cards.forEach((card) => {
          const img = card.querySelector("img");
          if (img) {
            gsap.to(img, {
              yPercent: -10,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            });
          }
        });

        /* Tag pill pop-in */
        const tags = sectionRef.current.querySelectorAll(`.${styles.tag}`);
        tags.forEach((tag) => {
          gsap.from(tag, {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: tag,
              start: "top 85%",
            },
          });
        });

        /* Title reveal with clip */
        const titles = sectionRef.current.querySelectorAll(`.${styles.title}`);
        titles.forEach((title) => {
          gsap.from(title, {
            clipPath: "inset(0 100% 0 0)",
            opacity: 0,
            duration: 0.8,
            ease: "power4.out",
            scrollTrigger: {
              trigger: title,
              start: "top 85%",
            },
          });
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="writing"
      className={styles.writing}
      aria-label="Writing"
    >
      <SectionLabel title="Writing" />

      <p className={styles.intro}>
        <span className={styles.introText}>
          Thoughts on frontend engineering, performance, and things in between.
        </span>
      </p>

      <div className={styles.grid}>
        {visiblePosts.map((post, i) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className={styles.card}
            aria-label={`Read: ${post.title}`}
          >
            <div className={styles.imageWrap}>
              <img src={post.image} alt="" loading="lazy" width={600} height={300} />
            </div>
            <div className={styles.body}>
              <div className={styles.top}>
                <span className={styles.tag}>{post.tag}</span>
                <span className={styles.readTime}>{post.readTime} read</span>
              </div>
              <h3 className={styles.title}>{post.title}</h3>
              <p className={styles.excerpt}>{post.excerpt}</p>
              <div className={styles.bottom}>
                <span className={styles.date}>{post.date}</span>
                <span className={styles.readMore}>
                  Read more <span className={styles.arrow}>&rarr;</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {hasMore && (
        <div className={styles.loadMoreWrap}>
          <button className={styles.loadMoreBtn} onClick={handleLoadMore}>
            Load More Articles
          </button>
        </div>
      )}
    </section>
  );
}

export default Writing;
