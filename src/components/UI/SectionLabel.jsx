import styles from "./SectionLabel.module.css";

function SectionLabel({ title }) {
  return (
    <div className={styles.label}>
      <span className={styles.text}>/ — {title}</span>
      <div className={styles.rule} />
    </div>
  );
}

export default SectionLabel;
