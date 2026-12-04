# SEO Action Plan — mohdkhan.com

**Generated:** March 9, 2026
**Current Score:** 38/100
**Target Score:** 75+ /100

---

## Phase 1: Critical Fixes (Do Now)

### 1. Fix Domain References
**Files to update:** `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`

Replace all instances of `mohammedkhan.dev` with `www.mohdkhan.com`:
- Canonical URL
- OG URL
- Sitemap URLs (all 8)
- Robots.txt sitemap reference
- llms.txt links

### 2. Add Prerendering / SSG for Blog Posts
**Options (pick one):**

**Option A — vite-plugin-ssr / prerender (Recommended for current stack)**
- Install `vite-plugin-ssr` or `vite-ssg`
- Prerender homepage + all blog routes at build time
- Produces static HTML that crawlers can read

**Option B — React Helmet for dynamic meta tags (Quick fix)**
- Install `react-helmet-async`
- Add per-page `<title>`, `<meta description>`, `<link canonical>`, OG tags
- Won't fix empty-HTML problem but improves meta tag accuracy
- Combine with a prerender service (prerender.io) or Vercel's ISR

**Option C — Migrate to Next.js or Astro (Best long-term)**
- Full SSG/SSR support out of the box
- Best for SEO-critical sites with blog content

### 3. Add JSON-LD Structured Data
Add to `index.html` (or dynamically per page):

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "name": "Mohammed Khan",
      "url": "https://www.mohdkhan.com/",
      "description": "Frontend Engineer building performant, accessible web experiences"
    },
    {
      "@type": "Person",
      "name": "Mohammed Khan",
      "url": "https://www.mohdkhan.com/",
      "jobTitle": "Frontend Engineer",
      "email": "hello@mohammedkhan.dev",
      "sameAs": [
        "https://github.com/mohd-khan09",
        "https://www.linkedin.com/in/mohammed-khan-627402203/",
        "https://x.com/MohammedKh35842"
      ],
      "knowsAbout": ["React", "JavaScript", "TypeScript", "Next.js", "TailwindCSS", "Web Performance"]
    }
  ]
}
</script>
```

For each blog post (dynamically):
```json
{
  "@type": "BlogPosting",
  "headline": "Post Title",
  "author": { "@type": "Person", "name": "Mohammed Khan" },
  "datePublished": "2025-01-15",
  "image": "https://www.mohdkhan.com/blog-image.jpg",
  "url": "https://www.mohdkhan.com/blog/slug"
}
```

### 4. Add OG Image
- Create a 1200x630px social preview image
- Add to `index.html`: `<meta property="og:image" content="https://www.mohdkhan.com/og-image.jpg" />`
- Add `<meta name="twitter:image" content="..." />`

### 5. Fix Homepage H1
Wrap the hero name in a proper `<h1>` tag (can still be animated with GSAP).

---

## Phase 2: High Priority (This Week)

### 6. Add Security Headers
Update `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" }
      ]
    }
  ]
}
```

### 7. Optimize Font Loading
Add preconnect hints to `index.html` (before font CSS links):
```html
<link rel="preconnect" href="https://api.fontshare.com" crossorigin />
<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
```

Reduce Fontshare weights — you likely only need 3-4:
```
f[]=cabinet-grotesk@400,500,700,800&f[]=satoshi@400,500,700
```

### 8. Add Sitemap lastmod
```xml
<url>
  <loc>https://www.mohdkhan.com/</loc>
  <lastmod>2026-03-09</lastmod>
  <priority>1.0</priority>
</url>
```

### 9. Install react-helmet-async
Even without full prerendering, this ensures correct meta tags when Google's JS renderer processes the page:
```bash
npm install react-helmet-async
```

---

## Phase 3: Medium Priority (This Month)

### 10. Add Responsive Images
Use `<picture>` with WebP + PNG fallback, or at minimum add `srcset` and `width`/`height`.

### 11. Add Breadcrumbs
- Visual breadcrumbs on blog posts: Home > Blog > Post Title
- BreadcrumbList JSON-LD schema

### 12. Internal Cross-linking
Add "Related Posts" section at the bottom of each blog post.

### 13. Custom 404 Page
Add a styled 404 route in React Router with links back to homepage/blog.

### 14. Image Optimization
- Convert PNG to WebP
- Add explicit `width` and `height` attributes to prevent CLS

---

## Phase 4: Nice to Have (Backlog)

### 15. Add Web App Manifest
```json
{
  "name": "Mohammed Khan",
  "short_name": "MK",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#1F1FFF"
}
```

### 16. Add Analytics
Install Plausible, Fathom, or Google Analytics to measure SEO traffic.

### 17. Auto-generate Sitemap
Use a Vite plugin or build script to generate sitemap from blog content directory.

### 18. Blog Categories/Tags
Add filterable category pages to create topical clusters.

---

## Expected Impact

| Phase | Estimated Score After |
|-------|----------------------|
| Phase 1 complete | 55-60/100 |
| Phase 2 complete | 65-70/100 |
| Phase 3 complete | 75-80/100 |
| Phase 4 complete | 85+/100 |

## Priority Matrix

```
                    HIGH IMPACT
                        │
   Phase 1 (Critical)   │   Phase 2 (High)
   • Domain fix          │   • Security headers
   • Prerendering        │   • Font optimization
   • JSON-LD             │   • Sitemap lastmod
   • OG image            │   • react-helmet
   • H1 fix              │
  ───────────────────────┼───────────────────────
                         │
   Phase 4 (Backlog)     │   Phase 3 (Medium)
   • Manifest            │   • Responsive images
   • Analytics           │   • Breadcrumbs
   • Auto sitemap        │   • Cross-linking
   • Tags/categories     │   • 404 page
                         │
                    LOW IMPACT
```
