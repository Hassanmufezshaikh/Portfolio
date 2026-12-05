import styles from "./Learn.module.css";

const DEFAULT_TITLES = {
  info: "Good to know",
  warning: "Watch out",
  success: "Nice!",
  psst: "Psst…",
};

/* Aside box used inside articles: <Callout type="warning" title="…">…</Callout> */
export default function Callout({ type = "info", title, children }) {
  return (
    <aside className={`${styles.callout} ${styles[`callout_${type}`] ?? ""}`}>
      <p className={styles.calloutTitle}>{title ?? DEFAULT_TITLES[type] ?? DEFAULT_TITLES.info}</p>
      <div className={styles.calloutBody}>{children}</div>
    </aside>
  );
}
