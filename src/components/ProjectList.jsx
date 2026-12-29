import { ProjectCard } from './ProjectCard'
import styles from './ProjectList.module.css'

/** The projects, two per row, with thin lines along the rows and columns, and `outlineColor` along the top and sides. */
export function ProjectList({ projects, outlineColor }) {
  return (
    <div className={styles.outlined} style={{ '--outline-color': outlineColor }}>
      <ul className={styles.list}>
        {projects.map((project) => (
          <li key={project.slug} className={styles.item}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  )
}
