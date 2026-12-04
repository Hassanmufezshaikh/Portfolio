import styles from "./ProjectRow.module.css";

/* One project. Featured projects (with a screenshot) get a large image row;
   the rest render as compact text rows. */
function ProjectRow({ name, category, year, description, stack = [], image, links = [], priority = false }) {
  const featured = Boolean(image);

  return (
    <article className={`${styles.row} ${featured ? styles.featured : styles.compact}`}>
      <div className={styles.info}>
        <p className={styles.meta}>
          <span>{category}</span>
          <span className={styles.year}>{year}</span>
        </p>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.description}>{description}</p>

        <ul className={styles.stack} aria-label={`${name} tech stack`}>
          {stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {links.length > 0 && (
          <div className={styles.links}>
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {link.label}
                <span className={styles.srOnly}> for {name} (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {featured && (
        <div className={styles.imageWrap}>
          <img
            src={image}
            alt={image.startsWith("/covers/") ? `${name} cover art` : `Screenshot of ${name}`}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            width="1280"
            height="769"
          />
        </div>
      )}
    </article>
  );
}

export default ProjectRow;
