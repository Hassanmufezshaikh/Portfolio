"use client";

import { useRef, useContext } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { LenisContext } from "../../providers/LenisProvider";
import Pipeline from "../Pipeline/Pipeline";
import content from "../../content/hero.json";
import styles from "./Hero.module.css";

function Hero({ hasResume = false }) {
  const containerRef = useRef(null);
  const lenisRef = useContext(LenisContext);

  /* The page's one orchestrated entrance: name, line, pipeline, buttons. */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(`.${styles.nameChar}`, { yPercent: 110, stagger: 0.035, duration: 0.9, delay: 0.15 })
          .from(`.${styles.subtitle}`, { y: 24, opacity: 0, duration: 0.7 }, "-=0.5")
          .from(`.${styles.status}`, { opacity: 0, duration: 0.6 }, "-=0.4")
          .from(`.${styles.pipelineWrap}`, { y: 30, opacity: 0, duration: 0.8 }, "-=0.3")
          .from(`.${styles.ctas}`, { y: 20, opacity: 0, duration: 0.6 }, "-=0.5");
      });
    },
    { scope: containerRef },
  );

  const scrollTo = (target) => (e) => {
    if (!target.startsWith("#")) return;
    e.preventDefault();
    if (lenisRef?.current) lenisRef.current.scrollTo(target, { offset: -80 });
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={containerRef} className={styles.hero} aria-label="Introduction">
      <div className={styles.glow} aria-hidden="true" />

      <h1 className={styles.name} aria-label={content.name}>
        {content.name.split(" ").map((word) => (
          <span key={word} className={styles.word} aria-hidden="true">
            {word.split("").map((char, i) => (
              <span key={i} className={styles.nameChar}>
                {char}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <p className={styles.subtitle}>{content.subtitle}</p>
      <p className={styles.status}>
        <span className={styles.statusDot} aria-hidden="true" />
        {content.status}
      </p>

      <div className={styles.pipelineWrap}>
        <Pipeline steps={content.pipeline} hint={content.pipelineHint} />
      </div>

      <div className={styles.ctas}>
        <a href={content.cta.primary.target} onClick={scrollTo(content.cta.primary.target)} className="btn3d">
          <span className="btn3d-shadow" />
          <span className="btn3d-edge" />
          <span className="btn3d-front">{content.cta.primary.label}</span>
        </a>
        <a href={content.cta.secondary.target} onClick={scrollTo(content.cta.secondary.target)} className="btn3d btn3d--ghost">
          <span className="btn3d-shadow" />
          <span className="btn3d-edge" />
          <span className="btn3d-front">{content.cta.secondary.label}</span>
        </a>
        {hasResume && (
          <a href="/resume.pdf" download className={styles.resumeLink}>
            Download résumé (PDF)
          </a>
        )}
      </div>
    </section>
  );
}

export default Hero;
