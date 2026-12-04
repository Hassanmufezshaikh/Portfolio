"use client";

import { useRef, useContext } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LenisContext } from '../../providers/LenisProvider'
import content from '../../content/contact.json'
import styles from './Contact.module.css'

const ICONS = new Set(['X / Twitter', 'GitHub', 'LinkedIn'])

function Contact({ hasResume = false }) {
  const sectionRef = useRef(null)
  const lenisRef = useContext(LenisContext)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const chars1 = sectionRef.current.querySelectorAll(`.${styles.headlineStroke} span`)
      const chars2 = sectionRef.current.querySelectorAll(`.${styles.headlineAccent} span`)

      gsap.from([...chars1, ...chars2], {
        y: 80,
        opacity: 0,
        stagger: 0.03,
        duration: 0.8,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })

      gsap.from(`.${styles.emailLink}`, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: 0.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })

      gsap.from(`.${styles.ctaRow}`, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })
    })
  }, { scope: sectionRef })

  const splitChars = (text) =>
    text.split('').map((char, i) => (
      <span key={i} style={{ display: 'inline-block' }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))

  const handleNavClick = (e, href) => {
    e.preventDefault()
    lenisRef.current?.scrollTo(href, { offset: -80 })
  }

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className={styles.contact}
      aria-label="Contact"
    >
      {/* Top section */}
      <div className={styles.top}>
        <div className={styles.headline}>
          <div className={styles.headlineStroke}>
            {splitChars(content.headlineStroke)}
          </div>
          <div className={styles.headlineAccent}>
            {splitChars(content.headlineAccent)}
          </div>
        </div>

        <p className={styles.intro}>{content.intro}</p>

        <a href={`mailto:${content.email}`} className={styles.emailLink}>
          {content.email}
        </a>

        <div className={styles.ctaRow}>
          <a href={`mailto:${content.email}`} className={`btn3d ${styles.ctaBtn}`}>
            <span className="btn3d-shadow" />
            <span className="btn3d-edge" />
            <span className="btn3d-front">{content.ctaLabel}</span>
          </a>
          {hasResume && (
            <a href="/resume.pdf" download className="btn3d btn3d--ghost">
              <span className="btn3d-shadow" />
              <span className="btn3d-edge" />
              <span className="btn3d-front">Download résumé</span>
            </a>
          )}
        </div>
      </div>

      {/* Bottom section */}
      <div className={styles.divider} />

      <div className={styles.bottom}>
        <div className={styles.bottomLeft}>
          <span className={styles.footerName}>{content.footer.name}</span>
          <span className={styles.footerTagline}>{content.footer.tagline}</span>
        </div>

        <nav className={styles.bottomCenter} aria-label="Footer navigation">
          <a href="#about" onClick={(e) => handleNavClick(e, '#about')}>About</a>
          <a href="#experience" onClick={(e) => handleNavClick(e, '#experience')}>Experience</a>
          <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')}>Projects</a>
        </nav>

        <div className={styles.bottomRight}>
          {content.socials.map((social) => (
            <a key={social.label} href={social.url} aria-label={social.label} target="_blank" rel="noopener noreferrer" className={ICONS.has(social.label) ? styles.socialIcon : styles.socialText}>
              {!ICONS.has(social.label) && social.label}
              {social.label === "X / Twitter" && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              )}
              {social.label === "GitHub" && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              )}
              {social.label === "LinkedIn" && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              )}
            </a>
          ))}
        </div>
      </div>

      {/* Very bottom */}
      <div className={styles.copyright}>
        <div className={styles.copyrightDivider} />
        <div className={styles.copyrightRow}>
          <span>© {content.footer.name} {new Date().getFullYear()}</span>
          <span>{content.footer.builtWith}</span>
        </div>
      </div>
    </footer>
  )
}

export default Contact
