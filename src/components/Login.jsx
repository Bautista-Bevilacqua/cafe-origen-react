import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { getErrorMessage } from '../utils/firebaseErrors.js'
import { validateLogin } from '../utils/validators.js'
import FormField from './FormField.jsx'
import Loader from './Loader.jsx'

function Login() {
  const { user, authLoading, login } = useAuth()
  const location = useLocation()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useDocumentTitle('Iniciar sesión')

  if (authLoading) return <Loader text="Verificando tu sesión…" />

  // Al ingresar se vuelve a la página de origen (por ejemplo, /checkout).
  if (user) return <Navigate to={location.state?.from ?? '/'} replace />

  const handleChange = ({ target }) => {
    setValues({ ...values, [target.name]: target.value })
    setErrors({ ...errors, [target.name]: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const newErrors = validateLogin(values)
    setErrors(newErrors)
    setSubmitError('')
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    try {
      await login(values.email.trim(), values.password)
    } catch (error) {
      setSubmitError(getErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth">
      <h1>Iniciar sesión</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          label="Contraseña"
          name="password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        {submitError && (
          <p className="notice notice--error" role="alert">
            {submitError}
          </p>
        )}
        <button type="submit" className="button button--block" disabled={submitting}>
          {submitting ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>
      <p>
        ¿Todavía no tenés cuenta?{' '}
        <Link to="/register" state={location.state}>
          Creá una
        </Link>
      </p>
    </section>
  )
}

export default Login
