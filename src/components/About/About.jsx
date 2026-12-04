"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionLabel from "../UI/SectionLabel";
import content from "../../content/about.json";
import styles from "./About.module.css";


function About() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(`.${styles.leftCol}`, {
          x: -40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
        gsap.from(`.${styles.rightCol}`, {
          x: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className={styles.about}
      aria-label="About Me"
    >
      <SectionLabel title={content.sectionTitle} />

      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <div className={styles.smallPhoto}>
            <img
              src={content.photo.src}
              alt={content.photo.alt}
              className={styles.photo}
              width={content.photo.width}
              height={content.photo.height}
            />
          </div>
        </div>

        <div className={styles.rightCol}>
          <blockquote className={styles.pullQuote}>
            "{content.pullQuote}"
          </blockquote>

          <div className={styles.bio}>
            {content.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Skills */}
          <div className={styles.skillsSection}>
            <span className={styles.skillsLabel}>{content.skillsLabel}</span>
            <div className={styles.skillsGrid}>
              {content.skills.map((skill) => (
                <span key={skill} className={styles.skillChip}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
