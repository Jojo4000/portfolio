import useScrollPosition from '../../../hooks/useScrollPosition'

import styles from './BackToTop.module.css'

const VISIBILITY_THRESHOLD = 650

function BackToTop() {
  const {
    scrollY,
  } = useScrollPosition()

  const isVisible =
    scrollY >
    VISIBILITY_THRESHOLD

  function handleClick() {
    const prefersReducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

    window.scrollTo({
      top: 0,

      behavior:
        prefersReducedMotion
          ? 'auto'
          : 'smooth',
    })
  }

  return (
    <button
      className={`
        ${styles.button}
        ${
          isVisible
            ? styles.visible
            : ''
        }
      `}
      type="button"
      aria-label="Back to top"
      title="Back to top"
      tabIndex={
        isVisible
          ? 0
          : -1
      }
      onClick={handleClick}
    >
      <span aria-hidden="true">
        ↑
      </span>
    </button>
  )
}

export default BackToTop