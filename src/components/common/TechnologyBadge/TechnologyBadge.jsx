import styles from './TechnologyBadge.module.css'

function TechnologyBadge({ technology }) {
  return (
    <span className={styles.badge}>
      {technology}
    </span>
  )
}

export default TechnologyBadge