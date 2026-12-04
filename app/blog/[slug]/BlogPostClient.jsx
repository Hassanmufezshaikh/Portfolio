"use client";

import { useRef, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import Navbar from "../../../src/components/Navbar/Navbar";
import styles from "../../../src/page-styles/BlogPost.module.css";

gsap.registerPlugin(ScrollTrigger);

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function BlogPostClient({ post, nextPost, relatedPosts }) {
  const pageRef = useRef(null);

  const headings = useMemo(() => {
    if (!post) return [];
    const matches = [...post.body.matchAll(/^## (.+)$/gm)];
    return matches.map((m) => {
      const raw = m[1].replace(/[*_`~\[\]]/g, "").trim();
      return { id: slugify(raw), text: raw };
    });
  }, [post]);

  const scrollToHeading = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [post?.slug]);

  useEffect(() => {
    if (!post || headings.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = headings[0]?.id;

      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.offsetTop <= scrollY) {
          current = h.id;
        }
      }

      setActiveId(current);
    };

    const timer = setTimeout(() => {
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
    }, 300);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [post?.slug, headings]);

  useGSAP(
    () => {
      if (!post) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(`.${styles.heroImage}`, {
          scale: 1.1,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        });

        gsap.from(`.${styles.title}`, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
        });

        gsap.from(`.${styles.meta}`, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          delay: 0.4,
          ease: "power3.out",
        });

        const blocks = pageRef.current.querySelectorAll(
          `.${styles.contentBlock}`,
        );
        blocks.forEach((block) => {
          gsap.from(block, {
            y: 30,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: block,
              start: "top 88%",
            },
          });
        });

        gsap.to(`.${styles.progressFill}`, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: pageRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        });
      });
    },
    { scope: pageRef },
  );

  return (
    <>
      <Navbar />
      <article ref={pageRef} className={styles.page}>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} />
        </div>

        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <ol className={styles.breadcrumbList}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-hidden="true" className={styles.breadcrumbSep}>
              /
            </li>
            <li>
              <Link href="/#writing">Blog</Link>
            </li>
            <li aria-hidden="true" className={styles.breadcrumbSep}>
              /
            </li>
            <li aria-current="page">{post.title}</li>
          </ol>
        </nav>

        <header className={styles.header}>
          <div className={styles.tagRow}>
            <span className={styles.tag}>{post.tag}</span>
          </div>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <span>{post.date}</span>
            <span className={styles.metaDot}>&middot;</span>
            <span>{post.readTime} read</span>
            <span className={styles.metaDot}>&middot;</span>
            <span>Mohammed Khan</span>
          </div>
        </header>

        <div className={styles.bodyLayout}>
          <div className={styles.mainCol}>
            <div className={styles.heroImageWrap}>
              <img
                src={post.image}
                alt={post.title}
                className={styles.heroImage}
                loading="eager"
                width={1200}
                height={600}
              />
            </div>

            <div className={styles.content}>
              <ReactMarkdown
                rehypePlugins={[rehypeSlug]}
                components={{
                  h2: ({ children, ...props }) => (
                    <h2 {...props} className={styles.contentBlock}>
                      {children}
                    </h2>
                  ),
                  p: ({ children }) => (
                    <p className={styles.contentBlock}>{children}</p>
                  ),
                  pre: ({ children }) => (
                    <pre
                      className={`${styles.codeBlock} ${styles.contentBlock}`}
                    >
                      {children}
                    </pre>
                  ),
                }}
              >
                {post.body}
              </ReactMarkdown>
            </div>
          </div>

          {headings.length > 0 && (
            <aside className={styles.toc}>
              <span className={styles.tocTitle}>In this article</span>
              <ul className={styles.tocList}>
                {headings.map((h) => (
                  <li key={h.id}>
                    <button
                      className={`${styles.tocLink} ${activeId === h.id ? styles.tocLinkActive : ""}`}
                      onClick={() => scrollToHeading(h.id)}
                    >
                      {activeId === h.id && (
                        <span className={styles.tocArrow}>&rarr;</span>
                      )}
                      {h.text}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        {relatedPosts.length > 0 && (
          <section className={styles.relatedSection}>
            <h2 className={styles.relatedHeading}>Related Articles</h2>
            <div className={styles.relatedGrid}>
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className={styles.relatedCard}
                >
                  <img
                    src={rp.image}
                    alt=""
                    className={styles.relatedImage}
                    loading="lazy"
                    width={400}
                    height={200}
                  />
                  <span className={styles.relatedTag}>{rp.tag}</span>
                  <span className={styles.relatedTitle}>{rp.title}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className={styles.nextPost}>
          <span className={styles.nextLabel}>Next article</span>
          <Link
            href={`/blog/${nextPost.slug}`}
            className={styles.nextLink}
          >
            <span className={styles.nextTitle}>{nextPost.title}</span>
            <span className={styles.nextArrow}>&rarr;</span>
          </Link>
        </div>
      </article>
    </>
  );
}
