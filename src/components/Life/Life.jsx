import SectionLabel from "../UI/SectionLabel";
import content from "../../content/life.json";
import styles from "./Life.module.css";

/* Casual photos from Instagram. Add entries to src/content/life.json:
   { "src": "/images/life/goa.jpg", "alt": "Sunset at the beach in Goa", "caption": "Goa" } */
function Life() {
  return (
    <section id="life" className={styles.life} aria-label={content.sectionTitle}>
      <SectionLabel title={content.sectionTitle} />
      <p className={styles.intro}>{content.intro}</p>

      {content.photos.length > 0 && (
        <ul className={styles.grid}>
          {content.photos.map((photo, i) => (
            <li key={photo.src} className={styles.item} style={{ "--tilt": `${i % 2 ? 2 : -2}deg` }}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              {photo.caption && <span className={styles.caption}>{photo.caption}</span>}
            </li>
          ))}
        </ul>
      )}

      <a href={content.instagram.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
        More on Instagram, @{content.instagram.handle}
      </a>
    </section>
  );
}

export default Life;
