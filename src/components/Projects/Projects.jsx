"use client";

import SectionLabel from "../UI/SectionLabel";
import styles from "./Projects.module.css";

function Projects() {
  return (
    <section id="projects" className={styles.projects} aria-label="Projects">
      <SectionLabel title="Projects" />
    </section>
  );
}

export default Projects;
