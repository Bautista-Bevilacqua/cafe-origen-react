import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import Message from './Message.jsx'

function NotFound() {
  useDocumentTitle('Página no encontrada')

  return (
    <Message
      title="Esta página no existe"
      actions={
        <Link to="/" className="button">
          Ir al catálogo
        </Link>
      }
    >
      Error 404. Puede que la dirección esté mal escrita o que la página se haya movido.
    </Message>
  )
}

export default NotFound
