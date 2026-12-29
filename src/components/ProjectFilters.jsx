import styles from './ProjectFilters.module.css'

/** Buttons to show one type of project, or all of them. */
export function ProjectFilters({ filters, selected, onSelect }) {
  return (
    <fieldset className={styles.filters} aria-label="Filter projects by type">
      {filters.map((filter) => (
        <button
          key={filter.label}
          type="button"
          className={styles.filter}
          style={{ '--filter-color': filter.color }}
          aria-pressed={filter === selected}
          onClick={() => onSelect(filter)}
        >
          {filter.label}
        </button>
      ))}
    </fieldset>
  )
}
