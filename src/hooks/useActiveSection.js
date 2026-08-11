import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

const sectionIds = [
  'home',
  'about',
  'skills',
  'featured-projects',
  'education',
  'contact',
]

function useActiveSection() {
  const location = useLocation()

  const [activeSection, setActiveSection] =
    useState('home')

  useEffect(() => {
    if (location.pathname !== '/') {
      return undefined
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              second.intersectionRatio -
              first.intersectionRatio,
          )

        if (visibleEntries.length > 0) {
          setActiveSection(
            visibleEntries[0].target.id,
          )
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5],
      },
    )

    sections.forEach((section) => {
      observer.observe(section)
    })

    return () => {
      observer.disconnect()
    }
  }, [location.pathname])

  return activeSection
}

export default useActiveSection