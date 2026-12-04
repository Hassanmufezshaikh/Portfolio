import styles from './ProjectRow.module.css'

function ProjectRow({ number, name, category, year, description, link }) {
  return (
    <a
      href={link}
      className={styles.row}
      aria-label={`View project: ${name}`}
    >
      <span className={styles.number}>{number}</span>

      <div className={styles.info}>
        <span className={styles.meta}>
          {category} — {year}
        </span>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.imageWrap}>
        {/* ✏️ REPLACE: project screenshot — replace placeholder with:
            <img src={imageUrl} alt={name} loading="lazy" /> */}
        <div className={styles.imagePlaceholder}>
          <span>{name}</span>
        </div>
      </div>

      <span className={styles.viewLink}>View →</span>
    </a>
  )
}

export default ProjectRow
