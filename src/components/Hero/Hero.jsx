"use client";

import { useRef, useContext } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { LenisContext } from "../../providers/LenisProvider";
import Monogram from "../UI/Monogram";
import content from "../../content/hero.json";
import styles from "./Hero.module.css";

function Hero({ hasResume = false }) {
  const containerRef = useRef(null);
  const lenisRef = useContext(LenisContext);

  const nameChars = content.name.split("");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from(`.${styles.eyebrow}`, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          delay: 0.2,
        })
          .from(
            `.${styles.line1}`,
            { y: 30, opacity: 0, duration: 0.7 },
            "-=0.3",
          )
          .from(
            `.${styles.nameChar}`,
            {
              y: "100%",
              opacity: 0,
              stagger: 0.04,
              duration: 0.8,
            },
            "-=0.4",
          )
          .from(
            `.${styles.line3}`,
            { y: 30, opacity: 0, duration: 0.6 },
            "-=0.4",
          )
          .from(
            `.${styles.body}`,
            { y: 20, opacity: 0, duration: 0.6 },
            "-=0.3",
          )
          .from(
            `.${styles.ctas}`,
            { y: 20, opacity: 0, duration: 0.5 },
            "-=0.3",
          )
          .from(
            `.${styles.photoWrap}`,
            {
              scale: 0.96,
              opacity: 0,
              duration: 1.4,
              ease: "power2.out",
            },
            0.3,
          );

        /* Floating badge animation */
        gsap.to(`.${styles.badge}`, {
          y: -6,
          repeat: -1,
          yoyo: true,
          duration: 2.5,
          ease: "sine.inOut",
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className={styles.hero}
      aria-label="Introduction"
    >
      {/* Eyebrow tag */}
      <div className={styles.eyebrow}>
        <span className={styles.tag}>
          {content.eyebrow} <span className={styles.dot}>·</span>
        </span>
      </div>

      {/* Headline */}
      <h1 className={styles.headline}>
        <span className={styles.line1}>{content.greeting}</span>
        <div className={styles.nameWrap}>
          {nameChars.map((char, i) => (
            <span key={i} className={styles.nameChar}>
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
        <span className={styles.line3}>{content.subtitle}</span>
      </h1>

      {/* Profile card: monogram + quick facts */}
      <div className={styles.right}>
        <div className={styles.photoWrap}>
          <Monogram initials="HM" photo={content.photo} label="Hassan Mufez Shaikh" />
          <dl className={styles.facts}>
            <div><dt>now</dt><dd>Senior System Engineer, AI Excellence · Infosys BPM</dd></div>
            <div><dt>stack</dt><dd>React · Next.js · FastAPI · Google ADK</dd></div>
            <div><dt>based</dt><dd>Bengaluru, India · open to remote</dd></div>
          </dl>
          <div className={styles.badge}>
            <span className={styles.badgeMark} aria-hidden="true" /> {content.badge}
          </div>
        </div>
      </div>

      {/* Body */}
      <p className={styles.body}>{content.body}</p>

      {/* CTA buttons */}
      <div className={styles.ctas}>
        <button
          className={styles.ctaPrimary}
          onClick={() => lenisRef.current?.scrollTo(content.cta.primary.target, { offset: -80 })}
        >
          {content.cta.primary.label}
        </button>
        <button
          className={styles.ctaSecondary}
          onClick={() => lenisRef.current?.scrollTo(content.cta.secondary.target, { offset: -80 })}
        >
          {content.cta.secondary.label}
        </button>
        {hasResume && (
          <a className={styles.ctaGhost} href="/resume.pdf" download>
            Résumé ↓
          </a>
        )}
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}

export default Hero;
