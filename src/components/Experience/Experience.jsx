"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SectionLabel from "../UI/SectionLabel";
import content from "../../content/experience.json";
import styles from "./Experience.module.css";

function Experience() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(`.${styles.rail}`, {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: `.${styles.list}`,
            start: "top 75%",
            end: "bottom 60%",
            scrub: true,
          },
        });

      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={styles.experience}
      aria-label="Experience"
    >
      <SectionLabel title={content.sectionTitle} />
      <p className={styles.intro}>{content.intro}</p>

      <ol className={styles.list}>
        <span className={styles.rail} aria-hidden="true" />
        {content.roles.map((job) => (
          <li key={`${job.company}-${job.start}`} className={styles.item}>
            <div className={styles.when}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.dates}>
                {job.start} — {job.end}
              </span>
              <span className={styles.location}>{job.location}</span>
            </div>

            <div className={styles.body}>
              <div className={styles.header}>
                {job.logo && (
                  <img
                    src={job.logo}
                    alt={`${job.company} logo`}
                    width="56"
                    height="56"
                    loading="lazy"
                    className={styles.logo}
                  />
                )}
                <div>
                  <h3 className={styles.role}>{job.role}</h3>
                  <p className={styles.company}>{job.company}</p>
                  {job.team && <p className={styles.team}>{job.team}</p>}
                </div>
              </div>
              <ul className={styles.points}>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className={styles.stack} aria-label="Tech used">
                {job.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;
