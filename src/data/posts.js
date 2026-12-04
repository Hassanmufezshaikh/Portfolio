/* Replace with your actual blog posts */
const posts = [
  {
    slug: "structuring-react-projects",
    title: "How I structure React projects for scale",
    tag: "React",
    date: "Jan 2025",
    readTime: "4 min",
    excerpt:
      "A practical guide to folder structure, component patterns, and state management that grows with your codebase.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop",
    content: [
      "Every React project starts small — a few components, a single folder, maybe a utils file. But as the app grows, the codebase becomes harder to navigate, harder to maintain, and harder to onboard new teammates into.",
      "Over the past few years, I've landed on a structure that scales well. It's opinionated enough to keep things organized, but flexible enough to adapt to different project needs.",
      "## The folder structure and how to organize it properly across large teams",
      "I group files by feature, not by type. Instead of a components/ folder with 50 files, each feature gets its own directory with everything it needs — components, hooks, utils, and styles.",
      "```\nsrc/\n  features/\n    auth/\n      components/\n      hooks/\n      utils/\n    dashboard/\n      components/\n      hooks/\n  shared/\n    components/\n    hooks/\n    utils/\n```",
      "## Component patterns",
      "I keep components small and focused. If a component does more than one thing, it gets split. Container components handle data fetching. Presentational components handle rendering. Custom hooks handle shared logic.",
      "## State management strategies for complex React applications at scale",
      "For local state, useState and useReducer. For shared state across nearby components, context. For global state that many parts of the app need, I reach for Zustand — it's lightweight, has great TypeScript support, and avoids the boilerplate of Redux.",
      "The key insight: most state doesn't need to be global. Start local, lift only when you have to.",
    ],
  },
  {
    slug: "css-tricks-i-wish-i-knew",
    title: "CSS tricks I wish I knew earlier",
    tag: "CSS",
    date: "Nov 2024",
    readTime: "5 min",
    excerpt:
      "From custom properties to container queries — the modern CSS features that changed how I write styles.",
    image:
      "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=1200&h=600&fit=crop",
    content: [
      "CSS has changed more in the last three years than in the previous ten. If you're still writing CSS the same way you did in 2020, you're missing out on features that make your code cleaner, more maintainable, and more powerful.",
      "## Custom properties are more than variables",
      "Most developers use custom properties as simple color variables. But they can do so much more. Because they cascade and can be overridden per-element, they're perfect for creating flexible component APIs.",
      "```css\n.card {\n  --card-padding: 24px;\n  --card-radius: 12px;\n  padding: var(--card-padding);\n  border-radius: var(--card-radius);\n}\n\n.card.compact {\n  --card-padding: 12px;\n  --card-radius: 8px;\n}\n```",
      "## Container queries change everything",
      "Media queries respond to the viewport. Container queries respond to the parent. This is a game-changer for building truly reusable components that adapt to where they're placed, not just what screen they're on.",
      "## The :has() selector",
      "The parent selector CSS developers waited 20 years for. Now you can style a parent based on its children, a form based on its validity, or a card based on whether it contains an image.",
      "These aren't future features — they're supported in all modern browsers today.",
    ],
  },
  {
    slug: "making-websites-fast",
    title: "Making websites actually fast",
    tag: "Performance",
    date: "Sep 2024",
    readTime: "6 min",
    excerpt:
      "Core Web Vitals, lazy loading, and code splitting explained for frontend engineers who just want results.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop",
    content: [
      "Performance isn't about getting a perfect Lighthouse score. It's about users not waiting, not getting frustrated, and not bouncing. Here's what actually moves the needle.",
      "## Core Web Vitals — the ones that matter",
      "LCP (Largest Contentful Paint) is the most impactful. If your hero image or main content takes more than 2.5 seconds to appear, you've already lost. Preload critical assets, optimize images, and don't block rendering with JavaScript.",
      "## Lazy loading done right",
      "Don't lazy load everything — lazy load what's below the fold. Your hero image should load immediately. That carousel at the bottom of the page? That can wait.",
      "```jsx\nconst HeavyComponent = lazy(() => import('./HeavyComponent'))\n\nfunction App() {\n  return (\n    <Suspense fallback={<Skeleton />}>\n      <HeavyComponent />\n    </Suspense>\n  )\n}\n```",
      "## Code splitting",
      "Route-based code splitting is the easiest win. Each page only loads the JavaScript it needs. With React.lazy and dynamic imports, this takes minutes to implement.",
      "## The real secret",
      "Ship less JavaScript. Every library you add, every polyfill, every analytics script — they all cost your users time. Audit your bundle regularly and ask: does the user actually need this on first load?",
    ],
  },
  {
    slug: "why-accessibility-matters",
    title: "Why accessibility matters more than you think",
    tag: "A11y",
    date: "Jul 2024",
    readTime: "3 min",
    excerpt:
      "Building inclusive interfaces isn't optional — it's good engineering and good business.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=600&fit=crop",
    content: [
      "Accessibility isn't a feature you add at the end. It's a way of building software that respects all users from the start.",
      "## The numbers",
      "Over 1 billion people worldwide live with some form of disability. That's roughly 15% of the global population. When you build inaccessible interfaces, you're excluding a massive audience.",
      "## It's also good engineering",
      "Accessible code tends to be better code. Semantic HTML is easier to style, easier to test, and easier to maintain. Keyboard navigation catches tab-order bugs you'd otherwise miss. ARIA labels force you to think about what your UI actually communicates.",
      "## Quick wins",
      "Use semantic elements — button for actions, a for links, nav for navigation. Add alt text to images. Ensure sufficient color contrast. Make sure everything works with a keyboard. Test with a screen reader at least once.",
      "## The business case",
      "Accessibility lawsuits are increasing year over year. But beyond legal risk, accessible products reach more customers, rank better in search engines, and build brand trust. It's not charity — it's good product strategy.",
    ],
  },
];

export default posts;
