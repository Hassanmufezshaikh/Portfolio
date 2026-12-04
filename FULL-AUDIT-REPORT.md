# Full SEO Audit Report — mohdkhan.com

**Audit Date:** March 9, 2026
**Target URL:** https://www.mohdkhan.com/
**Business Type:** Personal Portfolio / Technical Blog
**Framework:** React 19 SPA (Vite + Vercel)

---

## Executive Summary

### SEO Health Score: 38/100

| Category                 | Score  | Weight | Weighted |
| ------------------------ | ------ | ------ | -------- |
| Technical SEO            | 30/100 | 25%    | 7.5      |
| Content Quality          | 55/100 | 25%    | 13.8     |
| On-Page SEO              | 40/100 | 20%    | 8.0      |
| Schema / Structured Data | 0/100  | 10%    | 0.0      |
| Performance (CWV)        | 50/100 | 10%    | 5.0      |
| Images                   | 60/100 | 5%     | 3.0      |
| AI Search Readiness      | 35/100 | 5%     | 1.8      |
| **Total**                |        |        | **39.1** |

### Top 5 Critical Issues

1. **Domain mismatch everywhere** — canonical, OG URLs, sitemap, and robots.txt all reference `mohammedkhan.dev` but the site is served at `www.mohdkhan.com`
2. **SPA with no SSR/prerendering** — Search engines see an empty `<div id="root"></div>` for all pages; blog posts are invisible to crawlers
3. **Zero structured data** — No JSON-LD, no schema markup of any kind
4. **Blog posts share homepage meta tags** — Single `index.html` means every `/blog/*` URL has the same title, description, and OG tags
5. **Missing OG image** — `twitter:card` is `summary_large_image` but no image URL is specified anywhere

### Top 5 Quick Wins

1. Fix domain references to `www.mohdkhan.com` in canonical, OG, sitemap, robots.txt, and llms.txt
2. Add `<link rel="preconnect">` for font domains (blocks rendering currently)
3. Add JSON-LD Person schema to `index.html`
4. Add security headers via `vercel.json`
5. Add `lastmod` dates to sitemap entries

---

## 1. Technical SEO (Score: 30/100)

### 1.1 Crawlability — CRITICAL

| Check                 | Status          | Details                                                                         |
| --------------------- | --------------- | ------------------------------------------------------------------------------- |
| robots.txt            | ⚠️ Wrong domain | References `mohammedkhan.dev`, not `mohdkhan.com`                               |
| Sitemap               | ⚠️ Wrong domain | All 8 URLs point to `mohammedkhan.dev`                                          |
| Sitemap lastmod       | ❌ Missing      | No `<lastmod>` on any entry                                                     |
| Sitemap changefreq    | ❌ Missing      | No `<changefreq>` on any entry                                                  |
| Client-side rendering | ❌ Critical     | React SPA — crawlers see empty `<div id="root"></div>`                          |
| SPA routing           | ⚠️ Partial      | `vercel.json` rewrites all routes to `index.html` (good for users, bad for SEO) |
| Internal linking      | ✅ Good         | Blog posts linked from Writing section via React Router                         |

**Impact:** Google may not index blog content at all. Googlebot has improved JS rendering, but relies on a two-pass indexing system that delays or sometimes skips SPA content entirely.

### 1.2 Indexability

| Check              | Status           | Details                                       |
| ------------------ | ---------------- | --------------------------------------------- |
| Canonical tag      | ⚠️ Wrong domain  | Points to `https://mohammedkhan.dev/`         |
| Canonical per page | ❌ Missing       | Same canonical for all routes                 |
| Meta robots        | ✅ Default       | No noindex (good)                             |
| HTTP status        | ✅ 200           | Homepage returns 200                          |
| Blog post URLs     | ⚠️ Not indexable | No unique meta tags, same HTML for all routes |

### 1.3 Security Headers

| Header                  | Status     | Value                                       |
| ----------------------- | ---------- | ------------------------------------------- |
| HTTPS                   | ✅         | Enforced                                    |
| HSTS                    | ✅         | `max-age=63072000`                          |
| X-Content-Type-Options  | ❌ Missing | Should be `nosniff`                         |
| X-Frame-Options         | ❌ Missing | Should be `DENY` or `SAMEORIGIN`            |
| Content-Security-Policy | ❌ Missing | Recommended                                 |
| Referrer-Policy         | ❌ Missing | Should be `strict-origin-when-cross-origin` |
| Permissions-Policy      | ❌ Missing | Recommended                                 |
| X-XSS-Protection        | ❌ Missing | `1; mode=block`                             |

### 1.4 URL Structure

| Check               | Status | Details                     |
| ------------------- | ------ | --------------------------- |
| Clean URLs          | ✅     | `/blog/slug-name` format    |
| Lowercase           | ✅     | All lowercase               |
| No trailing slashes | ✅     | Consistent                  |
| Descriptive slugs   | ✅     | Blog slugs are keyword-rich |

---

## 2. Content Quality (Score: 55/100)

### 2.1 E-E-A-T Assessment

| Signal            | Status  | Details                                                               |
| ----------------- | ------- | --------------------------------------------------------------------- |
| Experience        | ✅ Good | Blog posts demonstrate hands-on technical experience                  |
| Expertise         | ✅ Good | Deep technical content (React, Next.js, Web Workers, etc.)            |
| Authoritativeness | ⚠️ Weak | No author bio on blog posts, no credentials displayed                 |
| Trustworthiness   | ⚠️ Weak | No social proof, testimonials, or publication dates visible in schema |

### 2.2 Content Inventory

| Page           | Word Count (est.) | Status          |
| -------------- | ----------------- | --------------- |
| Homepage       | ~200              | ⚠️ Thin for SEO |
| About section  | ~150              | ⚠️ Thin         |
| Blog posts (7) | ~800-1500 each    | ✅ Good length  |

### 2.3 Blog Content Strengths

- Technical depth with code examples
- Practical how-to format
- Good topic relevance for frontend engineering
- Table of contents on blog posts

### 2.4 Blog Content Gaps

- No publication dates in meta tags or schema
- No author byline schema
- No reading time in structured data
- No related posts / content clustering
- No categories or tag pages

---

## 3. On-Page SEO (Score: 40/100)

### 3.1 Title Tags

| Page      | Title                               | Length   | Status                        |
| --------- | ----------------------------------- | -------- | ----------------------------- |
| All pages | "Mohammed Khan — Frontend Engineer" | 35 chars | ⚠️ Same title for every route |

**Issue:** Blog posts at `/blog/*` display the homepage title in search results.

### 3.2 Meta Descriptions

| Page      | Description                                                | Length    | Status                  |
| --------- | ---------------------------------------------------------- | --------- | ----------------------- |
| All pages | "Mohammed Khan — Frontend Engineer building performant..." | 107 chars | ⚠️ Same for every route |

### 3.3 Heading Structure (Homepage)

| Level | Count | Content                                                         |
| ----- | ----- | --------------------------------------------------------------- |
| H1    | 0     | ❌ No H1 tag detected in rendered HTML (text is animated spans) |
| H2    | ~4    | Section labels (About, Podcasts, Writing, Contact)              |
| H3    | 4-8   | Blog post titles in Writing grid                                |

**Issue:** Missing H1 on homepage. The hero text "Mohammed Khan" appears to be styled `<span>` elements animated by GSAP, not a proper `<h1>`.

### 3.4 Internal Linking

| Check              | Status     | Details                                |
| ------------------ | ---------- | -------------------------------------- |
| Navigation links   | ✅         | Navbar links to all sections           |
| Blog post links    | ✅         | Writing grid links to individual posts |
| Blog cross-linking | ❌ Missing | No internal links between blog posts   |
| Breadcrumbs        | ❌ Missing | No breadcrumb navigation               |
| Footer links       | ✅         | Social links + section navigation      |

---

## 4. Schema / Structured Data (Score: 0/100)

### Current Implementation: NONE

No JSON-LD, Microdata, or RDFa detected anywhere in the codebase.

### Missing Schema Opportunities

| Schema Type      | Priority | Benefit                                           |
| ---------------- | -------- | ------------------------------------------------- |
| `Person`         | Critical | Knowledge panel, author attribution               |
| `WebSite`        | Critical | Site name in search results                       |
| `BlogPosting`    | Critical | Rich results for blog posts (date, author, image) |
| `BreadcrumbList` | High     | Breadcrumb display in SERPs                       |
| `ProfilePage`    | Medium   | Portfolio-specific schema                         |
| `ItemList`       | Low      | Blog listing page                                 |

---

## 5. Performance / Core Web Vitals (Score: 50/100)

### 5.1 Resource Loading

| Resource                    | Status             | Details                                       |
| --------------------------- | ------------------ | --------------------------------------------- |
| External fonts (2 services) | ⚠️ Render-blocking | Fontshare + Google Fonts loaded synchronously |
| Font preconnect             | ❌ Missing         | No `<link rel="preconnect">` for font domains |
| Font display                | ✅ `swap`          | Fonts use `display=swap` parameter            |
| JS bundle                   | ✅ Single chunk    | Vite bundles into one JS file                 |
| CSS                         | ✅ Extracted       | CSS Modules extracted to single file          |
| Images                      | ✅ Lazy loaded     | Non-hero images use `loading="lazy"`          |
| YouTube iframes             | ✅ Lazy loaded     | `loading="lazy"` on embeds                    |

### 5.2 Estimated Core Web Vitals Impact

| Metric | Estimate | Status                                                 |
| ------ | -------- | ------------------------------------------------------ |
| LCP    | ~2.5-4s  | ⚠️ Render-blocking fonts + GSAP animations delay paint |
| INP    | Good     | Minimal interactive elements                           |
| CLS    | ⚠️ Risk  | Font swap + GSAP animations may cause layout shifts    |

### 5.3 Font Loading Issues

- **2 external font services** (Fontshare API + Google Fonts) = 2 DNS lookups + 2 CSS fetches + font file downloads
- **13 font weights loaded** from Fontshare (Cabinet Grotesk: 9 weights, Satoshi: 4 weights) — most are unused
- No `preconnect` or `preload` hints

---

## 6. Images (Score: 60/100)

| Check                 | Status     | Details                                            |
| --------------------- | ---------- | -------------------------------------------------- |
| Alt text (hero)       | ✅         | "Mohammed Khan — Frontend Engineer"                |
| Alt text (about)      | ✅         | Has descriptive alt                                |
| Alt text (blog cards) | ⚠️         | `alt=""` (decorative) — acceptable but not ideal   |
| Alt text (blog hero)  | ✅         | Uses post title                                    |
| Image formats         | ⚠️         | PNG format — WebP/AVIF would be smaller            |
| Responsive images     | ❌ Missing | No `srcset` or `<picture>` elements                |
| Image dimensions      | ❌ Missing | No explicit `width`/`height` attributes (CLS risk) |
| OG image              | ❌ Missing | No `og:image` specified                            |

---

## 7. AI Search Readiness (Score: 35/100)

### 7.1 llms.txt

| Check       | Status          | Details                              |
| ----------- | --------------- | ------------------------------------ |
| File exists | ✅              | `/llms.txt` present                  |
| Format      | ✅              | Well-structured with markdown        |
| Links       | ⚠️ Wrong domain | All URLs point to `mohammedkhan.dev` |
| Content     | ✅              | Includes about, blog posts, skills   |

### 7.2 AI Crawler Accessibility

| Check                    | Status      | Details                                                 |
| ------------------------ | ----------- | ------------------------------------------------------- |
| robots.txt AI bots       | ✅          | No blocks on GPTBot, ClaudeBot, etc.                    |
| Content in HTML          | ❌ Critical | SPA renders empty div — AI crawlers cannot read content |
| Semantic HTML            | ✅          | Good use of section, article, nav, footer               |
| Passage-level citability | ⚠️ Weak     | No schema markup to help AI cite content                |

### 7.3 Brand Mention Signals

- GitHub profile linked
- LinkedIn profile linked
- X/Twitter linked
- No mentions of publications, speaking, or external authority signals

---

## 8. Additional Issues

### 8.1 Missing Files

- No `manifest.json` / `site.webmanifest`
- No `apple-touch-icon.png`
- No custom 404 page
- No `security.txt` (`.well-known/security.txt`)

### 8.2 Accessibility (Strengths)

- ARIA labels on interactive elements
- Semantic HTML structure
- Focus visible styles
- Reduced motion support
- Touch device detection
- WCAG AA color contrast compliance

### 8.3 Code Issues

- Unused components: `Loader.jsx`, `ProjectRow.jsx`, `WritingCard.jsx`
- Loader still contains placeholder text "YOUR NAME"

---

## Issue Summary by Priority

### Critical (Fix Immediately) — 5 Issues

| #   | Issue                                                                                                                     | Impact                                       |
| --- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 1   | Domain mismatch (canonical, OG, sitemap, robots.txt, llms.txt all reference `mohammedkhan.dev` instead of `mohdkhan.com`) | Indexing confusion, canonical signals broken |
| 2   | SPA with no prerendering — crawlers see empty HTML                                                                        | Blog posts not indexable                     |
| 3   | Zero structured data (JSON-LD)                                                                                            | No rich results, no knowledge panel          |
| 4   | Same meta tags on all pages (title, description, OG)                                                                      | Blog posts display wrong info in SERPs       |
| 5   | Missing OG image                                                                                                          | Poor social sharing appearance               |

### High (Fix Within 1 Week) — 6 Issues

| #   | Issue                                          | Impact                         |
| --- | ---------------------------------------------- | ------------------------------ |
| 6   | No H1 tag on homepage                          | Primary heading signal missing |
| 7   | Missing security headers (5 headers)           | Security + trust signals       |
| 8   | Render-blocking fonts (2 services, 13 weights) | Slow LCP, poor CWV             |
| 9   | No `preconnect` for font domains               | Additional latency             |
| 10  | No `lastmod` in sitemap                        | Crawl freshness signals        |
| 11  | No author schema on blog posts                 | E-E-A-T signals                |

### Medium (Fix Within 1 Month) — 7 Issues

| #   | Issue                               | Impact               |
| --- | ----------------------------------- | -------------------- |
| 12  | No breadcrumb navigation/schema     | SERP appearance, UX  |
| 13  | No responsive images (`srcset`)     | Mobile performance   |
| 14  | No image width/height attributes    | CLS risk             |
| 15  | Blog images in PNG (not WebP/AVIF)  | File size            |
| 16  | No cross-linking between blog posts | Internal link equity |
| 17  | Thin homepage content (~200 words)  | Ranking signal       |
| 18  | No 404 page                         | User experience      |

### Low (Backlog) — 5 Issues

| #   | Issue                                  | Impact                   |
| --- | -------------------------------------- | ------------------------ |
| 19  | No manifest.json / apple-touch-icon    | PWA, bookmarking         |
| 20  | No analytics installed                 | Can't measure SEO impact |
| 21  | Unused components in codebase          | Code hygiene             |
| 22  | No categories/tag pages for blog       | Content organization     |
| 23  | Hardcoded sitemap (not auto-generated) | Maintenance burden       |
