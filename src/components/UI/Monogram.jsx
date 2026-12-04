import styles from "./Monogram.module.css";

/* Initials mark used until a headshot is added.
   Pass `photo` ({ src, alt }) to render a picture instead. */
function Monogram({ initials = "HM", photo, size = "lg", label }) {
  const cls = `${styles.monogram} ${styles[size] ?? ""}`;

  if (photo?.src) {
    return (
      <div className={cls}>
        <img src={photo.src} alt={photo.alt ?? label ?? ""} className={styles.photo} />
      </div>
    );
  }

  return (
    <div className={cls} role="img" aria-label={label ?? initials}>
      <span className={styles.ring} aria-hidden="true" />
      <span className={styles.initials} aria-hidden="true">{initials}</span>
    </div>
  );
}

export default Monogram;
