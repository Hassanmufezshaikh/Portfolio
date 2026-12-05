"use client";

import { useState, useEffect, useContext, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LenisContext } from '../../providers/LenisProvider'
import { useSound } from '../../providers/SoundProvider'
import { ThemeToggle, SoundToggle } from '../UI/Toggles'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Learn', href: '/learn' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
]

// Anchor sections (in order) the pill tracks while scrolling the home page.
const sectionLinks = navLinks.filter((l) => l.href.startsWith('#'))

function Navbar() {
  const lenisRef = useContext(LenisContext)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(null)
  const navRef = useRef(null)
  const pillRef = useRef(null)
  const linkEls = useRef({})
  const placed = useRef(false)
  const pathname = usePathname()
  const router = useRouter()
  const { play } = useSound()

  // Route links (e.g. /learn) are active when we're on that route.
  const routeActive = navLinks.find((l) => l.href.startsWith('/') && pathname?.startsWith(l.href))?.href ?? null

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        start: 80,
        onUpdate: (self) => {
          setScrolled(self.scroll() > 80)
        },
      })
    })
  }, [])

  /* Drive the active link: the section currently scrolled into view on the home page. */
  useGSAP(() => {
    if (pathname !== '/') { setActive(routeActive); return }

    setActive(null)
    // Pass the section elements themselves: useGSAP's scope would otherwise
    // look for "#about" etc. inside the header, find nothing, and leave every
    // trigger permanently active (so the last link, Contact, always won).
    const triggers = sectionLinks
      .map(({ href }) => [href, document.querySelector(href)])
      .filter(([, el]) => el)
      .map(([href, el]) =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 60%',
          end: 'bottom 60%',
          onToggle: (self) => {
            if (self.isActive) setActive(href)
            // Scrolling back up past About into the hero clears the pill.
            else if (href === sectionLinks[0].href && self.direction < 0) setActive(null)
          },
        }),
      )
    return () => triggers.forEach((t) => t.kill())
  }, { dependencies: [pathname], scope: navRef })

  /* Slide the pill to a given link (or fade it out when there's no match). */
  const movePill = (href, instant = false) => {
    const pill = pillRef.current
    if (!pill) return
    const el = href ? linkEls.current[href] : null
    if (!el) {
      gsap.to(pill, { autoAlpha: 0, duration: 0.2 })
      return
    }
    gsap.to(pill, {
      autoAlpha: 1,
      x: el.offsetLeft,
      y: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      duration: instant ? 0 : 0.45,
      ease: 'power3.out',
    })
  }

  // Reposition the pill whenever the active link changes (instant on first run).
  useEffect(() => {
    movePill(active, !placed.current)
    placed.current = true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  // Keep the pill aligned if the viewport resizes.
  useEffect(() => {
    const onResize = () => movePill(active, true)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    play('click')
    setMenuOpen(false)

    // Route links navigate normally
    if (href.startsWith('/')) {
      router.push(href)
      return
    }

    if (pathname !== '/') {
      router.push('/' + href)
      return
    }

    // Restart Lenis before scrolling so it isn't still stopped from the mobile menu
    lenisRef.current?.start()

    // Small delay to let Lenis reinitialize after menu close
    requestAnimationFrame(() => {
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(href, { offset: -80 })
      } else {
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }
    })
  }

  /* Lock scroll when mobile menu is open.
     Use lenis.stop()/start() instead of overflow:hidden —
     overflow:hidden fights Lenis and causes scroll-position
     glitches when the menu closes. */
  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop()
    } else {
      lenisRef.current?.start()
    }
    return () => { lenisRef.current?.start() }
  }, [menuOpen, lenisRef])

  return (
    <header
      ref={navRef}
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${menuOpen ? styles.menuOpen : ''}`}
      role="banner"
    >
      <div className={styles.inner}>
        {/* Logo */}
        <a
          href="#"
          className={styles.logo}
          onClick={(e) => {
            e.preventDefault()
            if (pathname !== '/') {
              router.push('/')
            } else if (lenisRef?.current) {
              lenisRef.current.scrollTo(0)
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          aria-label="Back to top"
        >
          <span className={styles.mark}>HM</span>
          <span className={styles.logoName}>
            <span className={styles.logoFirstName}>Hassan </span>Mufez
          </span>
        </a>

        {/* Desktop nav */}
        <nav
          className={styles.desktopNav}
          aria-label="Main navigation"
          onMouseLeave={() => movePill(active)}
        >
          <span ref={pillRef} className={styles.pill} aria-hidden="true" />
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              ref={(el) => { if (el) linkEls.current[href] = el }}
              className={`${styles.navLink} ${active === href ? styles.navLinkActive : ''}`}
              onClick={(e) => handleNavClick(e, href)}
              onMouseEnter={() => movePill(href)}
            >
              {label}
            </a>
          ))}
          <span className={styles.tools}>
            <SoundToggle />
            <ThemeToggle />
          </span>
        </nav>

        {/* Mobile: toggles + hamburger */}
        <div className={styles.mobileRight}>
          <span className={styles.tools}>
            <SoundToggle />
            <ThemeToggle />
          </span>
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
            onClick={() => { play('pop'); setMenuOpen(!menuOpen) }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        <nav aria-label="Mobile navigation">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={styles.mobileLink}
              onClick={(e) => handleNavClick(e, href)}
            >
              {label}
            </a>
          ))}

        </nav>
      </div>
    </header>
  )
}

export default Navbar
