import SectionLabel from "../UI/SectionLabel";
import Monogram from "../UI/Monogram";
import content from "../../content/about.json";
import certs from "../../content/certifications.json";
import styles from "./About.module.css";

function About() {
  return (
    <section
      id="about"
      className={styles.about}
      aria-label="About Me"
    >
      <SectionLabel title={content.sectionTitle} />

      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <Monogram initials="HM" size="md" photo={content.photo} label="Hassan Mufez Shaikh" />
          <div className={styles.education}>
            <span className={styles.smallLabel}>Education</span>
            <p className={styles.degree}>{content.education.degree}</p>
            <p className={styles.school}>{content.education.school}</p>
            <p className={styles.years}>{content.education.years}</p>
          </div>
          <div className={styles.certs}>
            <span className={styles.smallLabel}>{certs.label}</span>
            <ul className={styles.certList}>
              {certs.items.map((cert) => (
                <li key={cert.name}>
                  <span className={styles.certName}>{cert.name}</span>
                  <span className={styles.certMeta}>
                    {cert.issuer}, {cert.year}
                    {cert.url && (
                      <>
                        {' · '}
                        <a href={cert.url} target="_blank" rel="noopener noreferrer" className={styles.certLink}>
                          Verify<span className="sr-only"> {cert.name} (opens in a new tab)</span>
                        </a>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.rightCol}>
          <blockquote className={styles.pullQuote}>
            &ldquo;{content.pullQuote}&rdquo;
          </blockquote>

          <div className={styles.bio}>
            {content.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <dl className={styles.stats}>
            {content.highlights.map(({ value, label }) => (
              <div key={label} className={styles.stat}>
                <dt className={styles.statValue}>{value}</dt>
                <dd className={styles.statLabel}>{label}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.skillsSection}>
            <span className={styles.smallLabel}>{content.skillsLabel}</span>
            <div className={styles.skillGroups}>
              {content.skillGroups.map((group) => (
                <div key={group.name} className={styles.skillGroup}>
                  <span className={styles.groupName}>{group.name}</span>
                  <div className={styles.skillsGrid}>
                    {group.items.map((skill) => (
                      <span key={skill} className={styles.skillChip}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
