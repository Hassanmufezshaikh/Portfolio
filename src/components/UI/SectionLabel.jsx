import styles from "./SectionLabel.module.css";

/* Section heading. Renders a real <h2> so the page outline makes sense. */
function SectionLabel({ title }) {
  return <h2 className={styles.heading}>{title}</h2>;
}

export default SectionLabel;
