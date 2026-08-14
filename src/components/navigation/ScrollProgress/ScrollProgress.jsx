import useScrollPosition from '../../../hooks/useScrollPosition'

import styles from './ScrollProgress.module.css'

function ScrollProgress() {
  const {
    progress,
  } = useScrollPosition()

  return (
    <div
      className={styles.track}
      aria-hidden="true"
    >
      <div
        className={styles.progress}
        style={{
          transform:
            `scaleX(${progress})`,
        }}
      />
    </div>
  )
}

export default ScrollProgress