# Hassan Mufez Shaikh — Portfolio

Personal site of Hassan Mufez Shaikh, Full Stack Developer (React, Next.js, FastAPI, AI agents).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Edit content

Content lives in data files, so most edits don't touch components:

| What | File |
| --- | --- |
| Name, title, email, domain, social profiles (SEO) | `src/content/site.js` |
| Hero text and buttons | `src/content/hero.json` |
| Bio, stats, skills, education | `src/content/about.json` |
| Work history | `src/content/experience.json` |
| Projects | `src/content/projects.json` (images in `public/images/projects/`) |
| Certifications | `src/content/certifications.json` |
| Contact section and footer links | `src/content/contact.json` |

- **Headshot**: add `"photo": { "src": "/images/profile.jpg", "alt": "Hassan Mufez Shaikh" }` to `hero.json` and `about.json`, and put the photo in `public/images/`. Until then an "HM" monogram is shown.
- **Résumé**: drop a PDF at `public/resume.pdf`. The "Résumé" buttons appear automatically on the next build.
- **Theme**: colors and type tokens are in `:root` in `src/styles/global.css`.

## Tech

Next.js 16 (App Router), React 19, GSAP + ScrollTrigger, Framer Motion, Lenis smooth scroll, CSS Modules.
