import useTheme from '../../../hooks/useTheme'

import styles from './ThemeToggle.module.css'

function ThemeToggle() {
  const {
    theme,
    toggleTheme,
  } = useTheme()

  const nextTheme =
    theme === 'dark'
      ? 'light'
      : 'dark'

  return (
    <button
      className={styles.toggle}
      type="button"
      aria-label={
        `Switch to ${nextTheme} theme`
      }
      title={
        `Switch to ${nextTheme} theme`
      }
      onClick={toggleTheme}
    >
      <span aria-hidden="true">
        {theme === 'dark'
          ? '☀'
          : '☾'}
      </span>
    </button>
  )
}

export default ThemeToggle