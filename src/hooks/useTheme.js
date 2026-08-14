import {
  useEffect,
  useState,
} from 'react'

const STORAGE_KEY =
  'portfolio-theme'

function getSystemTheme() {
  return window.matchMedia(
    '(prefers-color-scheme: light)',
  ).matches
    ? 'light'
    : 'dark'
}

function getInitialTheme() {
  const documentTheme =
    document.documentElement
      .dataset.theme

  if (
    documentTheme === 'light' ||
    documentTheme === 'dark'
  ) {
    return documentTheme
  }

  try {
    const storedTheme =
      localStorage.getItem(
        STORAGE_KEY,
      )

    if (
      storedTheme === 'light' ||
      storedTheme === 'dark'
    ) {
      return storedTheme
    }
  } catch {
    // Fall back to system preference.
  }

  return getSystemTheme()
}

function useTheme() {
  const [
    theme,
    setTheme,
  ] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement
      .dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => {
      const nextTheme =
        currentTheme === 'dark'
          ? 'light'
          : 'dark'

      try {
        localStorage.setItem(
          STORAGE_KEY,
          nextTheme,
        )
      } catch {
        // Theme switching still works
        // without persistence.
      }

      return nextTheme
    })
  }

  return {
    theme,
    toggleTheme,
  }
}

export default useTheme