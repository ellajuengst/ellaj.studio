import { Link } from 'react-router'
import { getDisciplineLabel } from '../content/disciplines'
import styles from './ProjectCard.module.css'

/** A project's picture and title. On hover, a panel with its description slides up. */
export function ProjectCard({ project }) {
  const { slug, listTitle, summary, disciplines, preview } = project

  return (
    <Link to={`/work/${slug}`} className={styles.card} aria-label={listTitle}>
      <img src={preview} alt="" width="1400" height="890" decoding="async" className={styles.picture} />
      <ul className={styles.tags}>
        {disciplines.map((id) => (
          <li key={id} className={styles.tag}>
            {getDisciplineLabel(id)}
          </li>
        ))}
      </ul>
      <div className={styles.panel}>
        <h2 className={styles.title}>{listTitle}</h2>
        <p className={styles.description}>{summary}</p>
      </div>
    </Link>
  )
}
