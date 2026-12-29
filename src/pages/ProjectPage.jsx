import { Link, useParams } from 'react-router'
import Arrow from '../assets/icons/arrow.svg?react'
import buttonStyles from '../components/CaseStudy/Button.module.css'
import { ProjectSection } from '../components/CaseStudy/ProjectSection'
import { ToolList } from '../components/CaseStudy/ToolList'
import { PageTitle } from '../components/PageTitle'
import { getDisciplineLabel } from '../content/disciplines'
import { getProjectBySlug, getProjectColor } from '../content/projects'
import { NotFoundPage } from './NotFoundPage'
import styles from './ProjectPage.module.css'

/** A case study. Its content comes from the project whose slug is in the URL. */
export function ProjectPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) return <NotFoundPage />

  const { title, summary, disciplines, tools, links, cover, sections } = project

  return (
    // With the key, the line draws itself again for the next project.
    <article key={slug} className={styles.page} style={{ '--project-color': getProjectColor(slug) }}>
      <PageTitle>{title}</PageTitle>
      <div className={styles.progress} aria-hidden="true" />

      <Link to="/work" className={styles.back}>
        <Arrow className={styles.arrow} aria-hidden="true" /> all work
      </Link>

      <header className={styles.header}>
        {/* From the die in the corner to the title. */}
        <svg className={styles.line} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0C0 30 -3 50 4 72C12 96 40 100 62 100L100 100" />
        </svg>
        <div className={styles.text}>
          <h1>{title}</h1>
          <p>{summary}</p>
          <ul className={styles.disciplines} aria-label="Disciplines">
            {disciplines.map((id) => (
              <li key={id}>{getDisciplineLabel(id)}</li>
            ))}
          </ul>
          <ToolList tools={tools} />
          {links.map(({ label, href }) => (
            <a key={href} className={buttonStyles.button} href={href} target="_blank" rel="noreferrer">
              {label} <Arrow className={buttonStyles.arrow} aria-hidden="true" />
            </a>
          ))}
        </div>
        <div
          className={styles.cover}
          data-small={cover.isSmall}
          data-upright={cover.height > cover.width}
          style={cover.background && { background: cover.background }}
        >
          <img src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} />
        </div>
      </header>

      {sections.map((section, index) => (
        <ProjectSection key={section.heading ?? index} section={section} />
      ))}
    </article>
  )
}
