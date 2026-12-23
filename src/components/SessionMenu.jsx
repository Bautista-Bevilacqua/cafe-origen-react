import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getErrorMessage } from '../utils/firebaseErrors.js'

function SessionMenu() {
  const { user, authLoading, logout } = useAuth()
  const [error, setError] = useState('')

  if (authLoading) {
    return (
      <p className="navbar__session" role="status">
        Verificando sesión…
      </p>
    )
  }

  if (!user) {
    return (
      <div className="navbar__session">
        <Link to="/login">Ingresar</Link>
      </div>
    )
  }

  const handleLogout = async () => {
    setError('')
    try {
      await logout()
    } catch (logoutError) {
      setError(getErrorMessage(logoutError))
    }
  }

  return (
    <div className="navbar__session navbar__session--active">
      <span className="navbar__email" title={user.email}>
        {user.email}
      </span>
      <button type="button" className="link-button" onClick={handleLogout}>
        Cerrar sesión
      </button>
      {error && <span role="alert">{error}</span>}
    </div>
  )
}

export default SessionMenu
