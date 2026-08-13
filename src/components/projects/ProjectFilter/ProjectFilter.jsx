import styles from './ProjectFilter.module.css'

function ProjectFilter({
  filters,
  activeFilter,
  onFilterChange,
}) {
  return (
    <div
      className={styles.filters}
      aria-label="Project filters"
    >
      {filters.map((filter) => (
        <button
          key={filter}
          className={
            activeFilter === filter
              ? styles.active
              : styles.filter
          }
          type="button"
          aria-pressed={
            activeFilter === filter
          }
          onClick={() =>
            onFilterChange(filter)
          }
        >
          {filter}
        </button>
      ))}
    </div>
  )
}

export default ProjectFilter