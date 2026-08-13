import styles from './SectionHeader.module.css'

function SectionHeader({
  eyebrow,
  title,
  description,
}) {
  return (
    <header className={styles.header}>
      {eyebrow && (
        <p className={styles.eyebrow}>
          {eyebrow}
        </p>
      )}

      <h2>{title}</h2>

      {description && (
        <p className={styles.description}>
          {description}
        </p>
      )}
    </header>
  )
}

export default SectionHeader