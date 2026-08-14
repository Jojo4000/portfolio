import {
  useEffect,
  useRef,
  useState,
} from 'react'

import styles from './Reveal.module.css'

function prefersReducedMotion() {
  return window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
}

function Reveal({
  children,
  delay = 0,
}) {
  const elementRef =
    useRef(null)

  const [
    isVisible,
    setIsVisible,
  ] = useState(
    () => prefersReducedMotion(),
  )

  useEffect(() => {
    if (prefersReducedMotion()) {
      return undefined
    }

    const element =
      elementRef.current

    if (!element) {
      return undefined
    }

    const observer =
      new IntersectionObserver(
        (entries) => {
          const [entry] = entries

          if (
            entry.isIntersecting
          ) {
            setIsVisible(true)

            observer.unobserve(
              element,
            )
          }
        },

        {
          threshold: 0.12,

          rootMargin:
            '0px 0px -8% 0px',
        },
      )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={elementRef}
      className={`
        ${styles.reveal}
        ${
          isVisible
            ? styles.visible
            : ''
        }
      `}
      style={{
        '--reveal-delay':
          `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export default Reveal