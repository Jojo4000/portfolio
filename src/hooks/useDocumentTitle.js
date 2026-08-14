import { useEffect } from 'react'

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title

    return () => {
      document.title =
        'João Fernandes Carvalho | Data & Python Portfolio'
    }
  }, [title])
}

export default useDocumentTitle