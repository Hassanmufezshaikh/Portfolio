import { getArticleSummaries, CATEGORIES } from "../../src/lib/articles.server";
import LearnList from "../../src/components/Learn/LearnList";
import styles from "../../src/components/Learn/Learn.module.css";

export const metadata = {
  title: "Learn",
  description:
    "Hands-on tutorials on CSS, HTML, JavaScript, React, Python, FastAPI and AI agents, with live code you can edit and run in the browser.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  const articles = getArticleSummaries();

  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.eyebrow}>learn by building ✦</span>
        <h1 className={styles.heroTitle}>
          Small lessons, <em>real code</em>.
        </h1>
        <p className={styles.heroLede}>
          Short, practical tutorials on the things I use every day: CSS layout and animation, HTML,
          JavaScript, React, Python, FastAPI and AI agents. Every article has live examples you can
          edit, and the Python ones run right in your browser.
        </p>
      </header>

      <LearnList articles={articles} categories={CATEGORIES} />
    </main>
  );
}
