import {
  useEffect,
  useState,
} from 'react'

function getScrollState() {
  const documentElement =
    document.documentElement

  const maxScroll =
    Math.max(
      documentElement.scrollHeight -
        window.innerHeight,
      0,
    )

  const scrollY =
    window.scrollY

  const progress =
    maxScroll > 0
      ? Math.min(
          scrollY / maxScroll,
          1,
        )
      : 0

  return {
    scrollY,
    progress,
  }
}

function useScrollPosition() {
  const [
    scrollState,
    setScrollState,
  ] = useState(getScrollState)

  useEffect(() => {
    let animationFrameId = null

    function updateScrollState() {
      if (
        animationFrameId !== null
      ) {
        return
      }

      animationFrameId =
        window.requestAnimationFrame(
          () => {
            setScrollState(
              getScrollState(),
            )

            animationFrameId = null
          },
        )
    }

    window.addEventListener(
      'scroll',
      updateScrollState,
      {
        passive: true,
      },
    )

    window.addEventListener(
      'resize',
      updateScrollState,
    )

    return () => {
      window.removeEventListener(
        'scroll',
        updateScrollState,
      )

      window.removeEventListener(
        'resize',
        updateScrollState,
      )

      if (
        animationFrameId !== null
      ) {
        window.cancelAnimationFrame(
          animationFrameId,
        )
      }
    }
  }, [])

  return scrollState
}

export default useScrollPosition