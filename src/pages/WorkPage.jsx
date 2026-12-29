import { useSearchParams } from 'react-router'
import { PageTitle } from '../components/PageTitle'
import { ProjectFilters } from '../components/ProjectFilters'
import { ProjectList } from '../components/ProjectList'
import { DISCIPLINES } from '../content/disciplines'
import { PROJECTS } from '../content/projects'
import styles from './WorkPage.module.css'

const COLORS = ['graphic', 'digital', 'branding'] // the filters take turns

const isOfType = (project, id) => project.disciplines.includes(id)

const WITHOUT_TAB = ['illustration'] // still named on the projects themselves

// Only types that have a project.
const TYPES = DISCIPLINES.filter(
  ({ id }) => !WITHOUT_TAB.includes(id) && PROJECTS.some((project) => isOfType(project, id)),
)

const ALL = { id: null, label: 'all' }
const FILTERS = [ALL, ...TYPES].map((filter, index) => ({
  ...filter,
  color: `var(--color-${COLORS[index % COLORS.length]})`,
}))

/** Every project. The chosen filter is in the URL, as in /work?type=infographic. */
export function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = FILTERS.find(({ id }) => id === searchParams.get('type')) ?? FILTERS[0]
  const projects = selected.id ? PROJECTS.filter((project) => isOfType(project, selected.id)) : PROJECTS

  function selectFilter({ id }) {
    setSearchParams(id ? { type: id } : {}, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <PageTitle>Work</PageTitle>
      <div className={styles.heading}>
        <h1 className={styles.title}>Work</h1>
        <ProjectFilters filters={FILTERS} selected={selected} onSelect={selectFilter} />
      </div>
      <ProjectList projects={projects} outlineColor={selected.color} />
    </>
  )
}
