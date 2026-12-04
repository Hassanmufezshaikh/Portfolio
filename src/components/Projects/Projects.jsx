import SectionLabel from "../UI/SectionLabel";
import ProjectRow from "./ProjectRow";
import content from "../../content/projects.json";
import styles from "./Projects.module.css";

function Projects() {
  return (
    <section id="projects" className={styles.projects} aria-label="Projects">
      <SectionLabel title={content.sectionTitle} />
      <p className={styles.intro}>{content.intro}</p>

      <div className={styles.list}>
        {content.items.map((project, i) => (
          <ProjectRow key={project.name} {...project} priority={i === 0} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
