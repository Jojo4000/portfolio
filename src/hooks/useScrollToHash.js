import { useEffect } from 'react'
import { useLocation } from 'react-router'

function useScrollToHash() {
  const location = useLocation()

  useEffect(() => {
    if (
      location.pathname !== '/' ||
      !location.hash
    ) {
      return
    }

    const sectionId =
      location.hash.replace('#', '')

    const section =
      document.getElementById(sectionId)

    if (!section) {
      return
    }

    requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)',).matches

      section.scrollIntoView({
        behavior:
        prefersReducedMotion
        ? 'auto'
        : 'smooth',

        block: 'start',
      })
    })
  }, [location.pathname, location.hash])
}

export default useScrollToHash