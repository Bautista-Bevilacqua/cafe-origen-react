import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { getErrorMessage } from '../utils/firebaseErrors.js'
import { validateRegister } from '../utils/validators.js'
import FormField from './FormField.jsx'
import Loader from './Loader.jsx'

function Register() {
  const { user, authLoading, register } = useAuth()
  const location = useLocation()
  const [values, setValues] = useState({ email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useDocumentTitle('Crear cuenta')

  if (authLoading) return <Loader text="Verificando tu sesión…" />

  // Al ingresar se vuelve a la página de origen (por ejemplo, /checkout).
  if (user) return <Navigate to={location.state?.from ?? '/'} replace />

  const handleChange = ({ target }) => {
    setValues({ ...values, [target.name]: target.value })
    setErrors({ ...errors, [target.name]: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const newErrors = validateRegister(values)
    setErrors(newErrors)
    setSubmitError('')
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    try {
      await register(values.email.trim(), values.password)
    } catch (error) {
      setSubmitError(getErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth">
      <h1>Crear cuenta</h1>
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
          autoComplete="new-password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <FormField
          label="Repetí la contraseña"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        {submitError && (
          <p className="notice notice--error" role="alert">
            {submitError}
          </p>
        )}
        <button type="submit" className="button button--block" disabled={submitting}>
          {submitting ? 'Creando tu cuenta…' : 'Crear cuenta'}
        </button>
      </form>
      <p>
        ¿Ya tenés cuenta?{' '}
        <Link to="/login" state={location.state}>
          Iniciá sesión
        </Link>
      </p>
    </section>
  )
}

export default Register
