# Plan: light theme + theme toggle + sounds + "Learn" articles with live code

## Context
Hassan wants his portfolio (Next.js 16 App Router, repo `Hassanmufezshaikh/Portfolio`, local working copy `C:\Users\Hassan\Documents\Desktop\hassan-new-portfolio\Hassan-Portfolio`) to feel like **joshwcomeau.com**:
- a **light default theme** with a light/dark toggle
- friendly fonts
- playful but tasteful animation
- **UI click sounds**
- a learning hub of **10+ coding articles** with rich, interactive code snippets (HTML, CSS, JS, React, Python, AI), so visitors come to learn something

He also wants it compact and a PR opened.

**From the reference site (reviewed in Chrome):**
- **Fonts:** Wotfard (text and headings) and Cartograph CF (code) are **paid** fonts. Sriracha (handwritten accents) is free.
- **Header:** sun/moon theme toggle and a speaker sound toggle.
- **Article page:**
  - Sticky table of contents (TOC) that highlights the current section
  - Headings with "link to this heading" anchors
  - Coloured callout boxes (left border plus tint)
  - Code blocks: lavender in light mode and near-black in dark, highlighted lines (darker band plus left bar), copy button
  - A "like" heart with a count, and category chips
- **Layout:** wide reading column (~650px) plus TOC sidebar, cloud/illustrated hero.

**Not copied:** his text, illustrations, mascot, logo or paid fonts. Only the *patterns* are reused. All article content is original.

**The screen recording** (`…Recordings\20261204-1859-35.6892528.mp4`) couldn't be opened: the tools here can't play video. Anything it shows that isn't in this plan needs to be described in text.

**Current state (from exploring the repo):**
- **Theme:** tokens in `src/styles/global.css` `:root` (dark, `--color-bg #0B1020`, animated `--hue` accent at 72% lightness). There are only 5 hardcoded colours in CSS modules; `Navbar.module.css:19` needs a token. `app/layout.jsx` has `colorScheme:"dark"` and `themeColor`. There is no theme logic yet, though `<html suppressHydrationWarning>` is already there.
- **Fonts:** Google `<link>` tags in `app/layout.jsx` (Bricolage Grotesque, Source Serif 4, JetBrains Mono), mapped to `--font-display/body/serif/mono`.
- **Blog:**
  - `src/lib/posts.server.js` reads `src/content/notes/*.md` with `front-matter`.
  - `app/blog/[slug]/page.jsx` renders with `react-markdown` + `rehype-slug`.
  - There's **no syntax highlighting** and no remark-gfm.
  - `Blog.module.css` has a sticky `.sidebar`.
- **Reusable code:**
  - `navigator.clipboard` with fallback in `src/components/Contact/Contact.jsx:25`
  - `slugify` in `src/lib/medium.server.js`
  - `src/lib/cover.jsx` + `app/covers/` to generate cover images
  - `gsap.matchMedia()` reduced-motion pattern in Hero/Navbar/Experience
  - The `useMediaQuery` hook in `Architecture.jsx` (React Flow; set `colorMode` from the theme)
- **Git:** the working copy is on `feat/hero-photo-flow-covers` with **open PR #12** and 8 untracked images. Another Claude session is active in that folder.

## Approach

### 0. Isolation
- Work in a **separate git worktree** (`..\Hassan-Portfolio-learn`), so the other session's checkout and untracked files aren't touched.
- New branch: `feat/light-theme-sound-learn`.
- **Base branch: stack on PR #12.** Branch from `origin/feat/hero-photo-flow-covers`, and the new PR targets that branch. Once #12 merges, retarget it to `main`.
- **Decided with Hassan:** sounds are **on by default** with a mute toggle (auto-muted for reduced motion), and Python snippets are **runnable on click** via Pyodide.

### 1. Light theme by default + toggle
- **Tokens in `global.css`:** `:root` (and `[data-theme="light"]`) holds a light palette.
  - Background: warm off-white `#FBFAF7`, surface white
  - Text: `#14161C`; muted: `#5B6170`
  - Accent: indigo `hsl(245 75% 58%)` plus a pink secondary
  - The code-block background is lavender `hsl(230 60% 96%)`.
- **`[data-theme="dark"]`** holds the current dark palette. Accent lightness is per theme (about 50% light, 72% dark). Keep the hue drift only in dark mode or slow it down.
- **No flash on load:** a small inline script in `<head>` reads `localStorage.theme`, falls back to `prefers-color-scheme`, defaults to **light**, and sets `data-theme` before paint.
- **`ThemeToggle` component** (`src/components/UI/ThemeToggle.jsx`): sun/moon morph animation, `aria-pressed`, label "Switch to dark theme". It goes in the Navbar right side.
- **Fixes:**
  - Tokenise `Navbar.module.css:19`.
  - Update `layout.jsx` `viewport` (`colorScheme: "light dark"`, `themeColor` per media query).
  - React Flow `colorMode` follows the theme.
  - OG and cover images stay as they are.

### 2. Fonts (free lookalikes, loaded via `next/font/google` for speed and no layout shift)
- **Body and headings:** **Outfit**, a geometric friendly sans close to Wotfard.
- **Code:** **JetBrains Mono**, already in use.
- **Accent handwriting:** **Sriracha**, for small notes and "psst" asides.
- Drop Bricolage, and keep Source Serif 4 only if it's still used. Map to the existing `--font-*` variables so components don't change.

### 3. Sounds
- **Library:** `use-sound` (MIT, tiny).
- **Sounds** in `public/sounds/` (`click.mp3`, `toggle-on.mp3`, `toggle-off.mp3`, `pop.mp3`):
  - Generated in-house with Web Audio offline rendering, or taken from a CC0 pack.
  - Each under 10 KB, volume about 0.25.
- **`SoundProvider`** (context, persisted in `localStorage.sound`) and a `SoundToggle` (speaker icon) in the Navbar.
- **Played on:** theme toggle, sound toggle, nav links, CTA buttons, filter chips, copy-code, like/heart.
- **Muted when:** the user has muted, or `prefers-reduced-motion` is set. Default: see questions.

### 4. Animations (compact, tasteful)
- Spring hover lift on cards and buttons, and the morphing sun/moon.
- An underline that "draws" on links.
- Code-block highlighted lines fade in.
- A confetti burst on like.
- Smooth theme cross-fade (`transition` on `background-color`/`color` for about 200ms; turned off while toggling to avoid janky borders).
- Everything goes through the existing `gsap.matchMedia()` reduced-motion guard or CSS `@media (prefers-reduced-motion)`.
- **"Compact":** tighten section spacing tokens (`--space-section`) by about 30%, cap the hero height, and remove large empty gaps (review issue #19).

### 5. "Learn" hub: `/learn` and `/learn/[slug]`
- **Content:** `src/content/articles/*.mdx` with frontmatter `title, summary, category (css|javascript|html|react|python|ai), date, level, tags`.
- **Pipeline:** `next-mdx-remote/rsc` + `remark-gfm` + `rehype-slug` + `rehype-autolink-headings` + **`rehype-pretty-code` (Shiki)** for syntax highlighting with highlighted lines, `title="file.js"` and line numbers. Light and dark Shiki themes switch on `data-theme`.
- **MDX components** (`src/components/Learn/`):
  - `CodeBlock`: file label, language badge, copy button with sound and "Copied!", highlighted lines
  - `Callout`: info, warning or success, with Sriracha "psst" heading
  - `Playground`: live HTML/CSS/JS editor and preview via `@codesandbox/sandpack-react` (MIT), lazy-loaded, themed
  - `PythonRunner`: runs Python in the browser with **Pyodide**, lazy-loaded only when the user clicks "Run ▶" (about 10 MB, loaded on demand)
  - `Demo` widgets per article, e.g. a flexbox/grid toggler, an event-loop step-through, debounce vs throttle visualiser
  - `TableOfContents`: sticky, IntersectionObserver highlights the active heading
  - `LikeButton`: heart and count in `localStorage` only, no backend
- **Pages:**
  - `/learn`: a hero ("Learn by building"), category chips filter (with sound), and article cards (cover via `src/lib/cover.jsx`).
  - `/learn/[slug]`: about 680px column, TOC sidebar, prev/next links, "Edit on GitHub" link, JSON-LD `TechArticle`.
- **Integration:**
  - Navbar link "Learn".
  - The home Writing section gains a "Learn" tab or a teaser of the 3 latest articles.
  - `sitemap.xml` and `robots` include the `/learn` routes.
  - The `/blog` pipeline is unchanged.

### 6. Ten original articles (each about 900–1,400 words, at least 3 code snippets, at least 1 interactive element)
| # | Category | Title | Interactive piece |
|---|---|---|---|
| 1 | CSS | Flexbox vs Grid: picking the right layout tool | Toggle-able layout demo |
| 2 | CSS | Smooth UI animations with transform & transition (and reduced motion) | Sandpack playground |
| 3 | CSS | Building a light/dark theme with CSS variables, no flash | Live theme demo |
| 4 | HTML | Semantic HTML that screen readers actually understand | Before/after outline view |
| 5 | JavaScript | The event loop, explained with tiny examples | Step-through visualiser |
| 6 | JavaScript | Debounce vs throttle, see the difference | Live event-rate visualiser |
| 7 | React | useEffect pitfalls and what to use instead | Sandpack React example |
| 8 | Next.js | Server vs Client Components in the App Router | Annotated code with highlighted lines |
| 9 | Python | Build a typed REST API with FastAPI and Pydantic | PythonRunner (Pydantic-style validation) |
| 10 | Python + AI | Async Python for slow LLM calls (asyncio.gather, timeouts) | PythonRunner with simulated latency |
| 11 | AI | Build a tool-calling AI agent in ~80 lines of Python | Stepped walkthrough + runner with a mocked LLM |

- Articles are drafted by Claude under Hassan's name and **need his review before merging**. The PR body will list them as drafts for him to check.
- No real API keys anywhere: the AI examples use a mocked client.

### 7. Docs and PR
- `docs/learn-and-theme-plan.md`: this plan, kept in the repo for reference, plus a `src/content/articles/README.md` on how to add an article.
- Commit in logical steps (theme, fonts, sounds, learn pipeline, articles). Push the branch and open the PR "Light theme, sounds and Learn hub with 11 interactive articles". The PR body lists:
  - Screenshots in light and dark
  - Bundle-size notes: Sandpack and Pyodide are lazy-loaded
  - The article checklist for Hassan

## Critical files
- **Modify:**
  - `src/styles/global.css`
  - `app/layout.jsx`
  - `src/components/Navbar/Navbar.jsx` + `.module.css`
  - `src/components/Architecture/Architecture.jsx` (colorMode)
  - `app/HomeClient.jsx` / `src/components/Writing/*` (Learn teaser)
  - `app/sitemap.*`
  - `package.json`
- **New:**
  - `src/components/UI/{ThemeToggle,SoundToggle}.jsx`
  - `src/providers/{Theme,Sound}Provider.jsx`
  - `src/components/Learn/*`
  - `src/lib/articles.server.js` (reuse `slugify`, reading-time logic from `posts.server.js`)
  - `app/learn/page.jsx`, `app/learn/[slug]/page.jsx`
  - `src/content/articles/*.mdx`
  - `public/sounds/*`
- **New dependencies:** `next-mdx-remote`, `remark-gfm`, `rehype-pretty-code`, `shiki`, `rehype-autolink-headings`, `use-sound`, `@codesandbox/sandpack-react`. Pyodide comes from its CDN at runtime.

## Verification
1. `npm run lint` and `npm run build`, with 0 errors and all `/learn/*` pages statically generated.
2. `npm run dev`, then check in Chrome (Claude extension):
   - The first load is light, with no dark flash on hard reload.
   - The toggle persists across reload, and system dark preference is respected when nothing is saved.
   - Sounds play on toggle, nav and copy, are silent when muted, and the mute persists.
   - `/learn` chips filter the cards. Each article has a working TOC highlight, copy button, Sandpack preview, and Python "Run" output.
   - Lighthouse: accessibility ≥ 95 in both themes, CLS ≈ 0.
   - Reduced-motion emulation turns off the animations and sounds.
3. Check the light theme visually on `/`, `/#about`, `/blog`, a blog post, `/learn` and an article, plus a mobile width (390px) via DevTools device mode.
4. Push the branch, open the PR, and check that CI/Vercel preview (if set up) passes. I won't merge it.
