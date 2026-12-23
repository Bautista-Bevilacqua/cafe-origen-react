import { useEffect } from 'react'

function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Café Origen` : 'Café Origen'
  }, [title])
}

export default useDocumentTitle
