"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "../UI/SectionLabel";
import styles from "./Projects.module.css";

gsap.registerPlugin(ScrollTrigger);

function PodcastRow({ podcast, index }) {
  const rowRef = useRef(null);
  const isEven = index % 2 === 0;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const row = rowRef.current;
        const words = row.querySelectorAll(`.${styles.word}`);
        const video = row.querySelector(`.${styles.videoWrap}`);
        const meta = row.querySelector(`.${styles.meta}`);

        /* Quote mark pop in */
        const quoteMark = row.querySelector(`.${styles.quoteOpen}`);
        gsap.from(quoteMark, {
          scale: 0,
          opacity: 0,
          rotation: -20,
          duration: 0.7,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: row,
            start: "top 80%",
          },
        });

        /* Word-by-word text reveal */
        gsap.set(words, { opacity: 0, y: 14 });
        gsap.to(words, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 78%",
            toggleActions: "play none none none",
          },
        });

        /* Video slide in */
        gsap.from(video, {
          x: isEven ? 60 : -60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 78%",
          },
        });

        /* Meta fade in */
        gsap.from(meta, {
          opacity: 0,
          y: 12,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row,
            start: "top 70%",
          },
        });
      });
    },
    { scope: rowRef },
  );

  const quoteWords = podcast.quote.split(" ").map((word, i) => (
    <span key={i} className={styles.word}>
      {word}
    </span>
  ));

  return (
    <div
      ref={rowRef}
      className={`${styles.row} ${isEven ? "" : styles.rowReverse}`}
    >
      <div className={styles.quoteCol}>
        <span className={styles.quoteOpen}>&ldquo;</span>
        <p className={styles.quoteText}>{quoteWords}</p>
        <div className={styles.meta}>
          <span className={styles.title}>{podcast.title}</span>
          <span className={styles.guest}>{podcast.guest}</span>
        </div>
      </div>

      <div className={styles.videoCol}>
        <div className={styles.videoWrap}>
          <iframe
            src={`https://www.youtube.com/embed/${podcast.id}`}
            title={podcast.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

function Projects({ podcasts = [] }) {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={styles.projects}
      aria-label="Podcasts"
    >
      <SectionLabel title="Podcasts" />

      <p className={styles.intro}>
        <span className={styles.introText}>
          Conversations I've been part of.
        </span>
      </p>

      <div className={styles.list}>
        {podcasts.map((podcast, i) => (
          <PodcastRow key={i} podcast={podcast} index={i} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
