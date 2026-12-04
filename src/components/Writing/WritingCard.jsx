import styles from './WritingCard.module.css'

function WritingCard({ title, date, readTime, excerpt, tag, link }) {
  return (
    <a href={link} className={styles.card} aria-label={`Read: ${title}`}>
      <div className={styles.top}>
        <span className={styles.tag}>{tag}</span>
        <span className={styles.readTime}>{readTime} read</span>
      </div>

      <h3 className={styles.title}>{title}</h3>

      <p className={styles.excerpt}>{excerpt}</p>

      <div className={styles.bottom}>
        <span className={styles.date}>{date}</span>
        <span className={styles.readMore}>
          Read more <span className={styles.arrow}>→</span>
        </span>
      </div>
    </a>
  )
}

export default WritingCard
