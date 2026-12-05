# Learn articles

Each `.mdx` file here becomes a page at `/learn/<file-name>` and a card on `/learn`.

## Frontmatter

```yaml
---
title: "Debounce vs throttle: see the difference"
summary: "One or two sentences for the card and meta description."
category: javascript   # css | html | javascript | react | python | ai
level: Beginner        # Beginner | Intermediate | Advanced
date: 2026-11-20
updated: 2026-12-01    # optional
tags: [JavaScript, Performance]
---
```

## Writing

- Use `##` and `###` headings; they build the table of contents automatically.
- Code fences are highlighted at build time with Shiki:
  - ` ```js title="file.js" {2,4-6} ` adds a file label and highlights lines 2 and 4–6.
  - Add `showLineNumbers` to the fence meta for line numbers.
- The cover image is generated automatically (`/covers/learn/<slug>`).

## Components you can use

| Component | Example |
|---|---|
| `<Callout type="info|warning|success|psst" title="…">` | Coloured aside box |
| `<Playground template="static|vanilla|react" files={{ "/index.html": \`…\` }} />` | Live editor + preview (Sandpack) |
| `<PythonRunner title="main.py" code={\`print("hi")\`} />` | Runs Python in the browser (Pyodide) |
| `<FlexGridDemo />`, `<EventLoopDemo />`, `<DebounceDemo />` | Custom interactive demos |

Inside `files={{…}}` / `code={…}` template literals, escape backticks as `` \` `` and `${` as `\${`. In Python code, write `\\n` for a newline escape.

New demo components go in `src/components/Learn/demos/` and are registered in `src/lib/mdx.jsx`.
